"use strict";
// Arc Testnet official configuration: https://docs.arc.io/arc/references/connect-to-arc
const ARC = Object.freeze({chainId:"0x4cef52", chainName:"Arc Testnet", nativeCurrency:{name:"USDC",symbol:"USDC",decimals:18},rpcUrls:["https://rpc.testnet.arc.io"],blockExplorerUrls:["https://testnet.arcscan.app"]});
const $ = id => document.getElementById(id);
const provider = () => window.ethereum;
let invoice=null,account=null,hash=null,sent=null,busy=false;
function amountUnits(s) {
  if(!/^\d{1,7}(\.\d{1,6})?$/.test(s)) throw Error("Enter a positive amount with up to six decimals.");
  const [a,b=""]=s.split(".");
  const n=BigInt(a)*10n**18n+BigInt(b.padEnd(18,"0"));
  if(n<=0n||n>1000n*10n**18n) throw Error("Test amount must be above zero and at most 1000.");
  return n;
}
function requireProvider(){if(!provider())throw Error("Install an EVM browser wallet first.");return provider();}
async function requireArc(p){if(String(await p.request({method:"eth_chainId"})).toLowerCase()!==ARC.chainId)throw Error("Wrong network. Switch to Arc Testnet.");}
function render(){ $("send").disabled=!invoice||!account||busy||!!hash; $("verify").disabled=!hash||busy; $("copy").disabled=!invoice||busy; $("create").disabled=busy; $("connect").disabled=busy; $("network").disabled=busy; }
function fail(e){$("result").textContent=e?.message||String(e);}
async function run(fn){if(busy)return;busy=true;render();try{await fn();}catch(e){fail(e);}finally{busy=false;render();}}
$("invoice").onsubmit=e=>{e.preventDefault();if(busy)return;try{
  const recipient=$("recipient").value.trim(),service=$("service").value.trim();
  if(!/^0x[a-fA-F0-9]{40}$/.test(recipient)||/^0x0{40}$/.test(recipient))throw Error("Invalid recipient.");
  if(!service)throw Error("Enter a service description.");
  const amount=$("amount").value.trim(),value=amountUnits(amount);
  invoice={id:crypto.randomUUID(),service,recipient,amount,value:"0x"+value.toString(16)};
  hash=null;sent=null;$("explorer").hidden=true;
  $("summary").textContent=["Invoice "+invoice.id,service+" · "+amount+" test USDC","To: "+recipient].join("\n");
  $("result").textContent="Awaiting testnet payment.";render();
}catch(e){fail(e);}};
$("copy").onclick=()=>run(async()=>{await navigator.clipboard.writeText($("summary").textContent);$("result").textContent="Invoice details copied.";});
$("connect").onclick=()=>run(async()=>{account=(await requireProvider().request({method:"eth_requestAccounts"}))[0]||null;$("wallet").textContent=account||"No account selected.";});
$("network").onclick=()=>run(async()=>{const p=requireProvider();try{await p.request({method:"wallet_switchEthereumChain",params:[{chainId:ARC.chainId}]});}catch(e){if(e.code!==4902)throw e;await p.request({method:"wallet_addEthereumChain",params:[ARC]});await p.request({method:"wallet_switchEthereumChain",params:[{chainId:ARC.chainId}]});}await requireArc(p);$("wallet").textContent=(account||"No account")+" · Arc Testnet selected.";});
$("send").onclick=()=>run(async()=>{
  if(!invoice||!account||hash)return;
  const p=requireProvider();await requireArc(p);
  const accounts=await p.request({method:"eth_accounts"});
  if(accounts[0]?.toLowerCase()!==account.toLowerCase())throw Error("Wallet account changed. Reconnect.");
  sent={...invoice,from:account};
  await requireArc(p);
  // Wallet prompts the user to confirm the explicit chain, recipient and amount. No keys handled by FlowBridge.
  const txHash=await p.request({method:"eth_sendTransaction",params:[{chainId:ARC.chainId,from:sent.from,to:sent.recipient,value:sent.value}]});
  if(!/^0x[a-fA-F0-9]{64}$/.test(txHash))throw Error("Unexpected transaction hash.");
  hash=txHash;
  $("result").textContent="Submitted, not verified: "+hash;
  $("explorer").href=ARC.blockExplorerUrls[0]+"/tx/"+hash;$("explorer").hidden=false;
});
$("verify").onclick=()=>run(async()=>{
  if(!hash||!sent)return;
  const p=requireProvider();await requireArc(p);
  const receipt=await p.request({method:"eth_getTransactionReceipt",params:[hash]});
  if(!receipt){$("result").textContent="Receipt pending: "+hash;return;}
  const tx=await p.request({method:"eth_getTransactionByHash",params:[hash]});await requireArc(p);
  const match=tx&&receipt.transactionHash?.toLowerCase()===hash.toLowerCase()&&tx.hash?.toLowerCase()===hash.toLowerCase()&&tx.to?.toLowerCase()===sent.recipient.toLowerCase()&&tx.from?.toLowerCase()===sent.from.toLowerCase()&&BigInt(tx.value)===BigInt(sent.value)&&receipt.status==="0x1";
  $("result").textContent=(match?"Successful matching testnet receipt (wallet RPC).":"Receipt failed or mismatched.")+"\n"+hash+"\nBlock "+receipt.blockNumber;
});
if(provider()?.on){provider().on("accountsChanged",()=>{account=null;$("wallet").textContent="Wallet account changed; reconnect.";render();});provider().on("chainChanged",()=>{$("wallet").textContent="Network changed; verify Arc Testnet before sending.";});}
render();

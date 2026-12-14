# Testnet validation checklist

No live testnet transactions have been verified by the authoring session. Do not fabricate hashes or traction.

1. Open the deployment in a private browser window; check that the site is public and the JavaScript loads.
2. Use a dedicated testnet-only EVM wallet; select Arc Testnet (chain 5042002). Obtain test USDC from the official Circle faucet. Verify network and token display using Arc docs.
3. Create an invoice for a small amount with a recipient wallet address that you control. Confirm the displayed recipient and amount.
4. Connect the payer wallet; verify that the network is Arc Testnet. Request a testnet transfer, inspect the wallet confirmation and approve only if all details are correct.
5. Check the receipt; compare transaction hash, recipient, amount, status and sender with ArcScan. Save the actual explorer URL, date, commit, screenshots and screen recording.
6. Exercise rejection paths: wrong network, invalid address, zero amount, no wallet, insufficient testnet funds, rejected signature, pending receipt and changed wallet account.
7. Record pass/fail outcomes and unresolved bugs; repeat with another invoice.

The receipt checks in this browser prototype rely on the wallet RPC; no server-side canonical verification, durable invoice mapping, duplicate-payment prevention across page reloads, settlement finality policy, or fraud controls exist yet.

Circle Wallets SDK and CCTP are not included. Do not mark them as integrated.

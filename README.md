# FlowBridge | Arc Testnet Invoice Lab

**Global work. Clearer payments.**

An independent, early-stage prototype for stablecoin invoicing and payment reconciliation for freelancers, agencies and small businesses. Founder and product lead: Samer Tallauze.

## Status

Experimental testnet-only software. No production payment service, customer traction, completed transactions or independent security review is claimed. The initial Vercel deployment is at https://flowbridge-arc-samertalls-projects.vercel.app (access may require verification). This repository includes a revised version of the prototype.

## Features
- Responsive accessible browser interface and local invoice creation.
- External EIP-1193 wallet connection and explicit Arc Testnet selection.
- Native test USDC amount validation, wallet-authorized transfer, receipt checks and ArcScan transaction link.
- No private keys, seed phrases, custody, approvals, backend or persistent database.

## Circle alignment
- Arc Testnet: chain 5042002 (0x4cef52).
- Native USDC: 18 decimal units for value transfers, not ERC-20 six-decimal units.
- RPC: https://rpc.testnet.arc.io
- Explorer: https://testnet.arcscan.app
- Circle Wallets and CCTP are planned, not implemented. No claim of verified end-to-end integration until a real testnet receipt exists.

Official reference: https://docs.arc.io/arc/references/connect-to-arc

## Run locally
Serve the directory with a local static HTTP server (for example, python -m http.server 8000), then open http://localhost:8000. No dependencies or API keys are required. Use an EVM browser wallet configured for Arc Testnet.

## Testing
Use only a dedicated testnet wallet with no real funds. Get test USDC via https://faucet.circle.com/ where eligible. Use a recipient you control. Never share a private key or recovery phrase. See docs/TESTNET-VALIDATION.md. This is untested end-to-end, not audited, not ready for mainnet.

## Proposed development roadmap
1. Persistent invoices, secure authentication, shareable payment links.
2. Circle Wallets integration, secure payment reconciliation, reliability and security assessment.
3. User pilot and production readiness subject to compliance review.

Proposed grant: 15,000 USDC across three milestones. These are targets, not commitments or existing results.

PhotoAlbum — Fully Homomorphic Photo Album DApp (Hardhat + React + FHEVM)

This repository contains a complete example DApp that demonstrates:
- An ERC‑721 photo album smart contract with encrypted user counters, built with Zama FHEVM primitives
- A React frontend that can upload photos, mint album NFTs, and decrypt the private upload counter via the FHEVM Relayer SDK (or a local mock)

The project is split into two workspaces:
- backend: Hardhat project for compiling, testing, and deploying the `PhotoAlbum` contract, plus exporting ABI/addresses to the frontend
- frontend: React + Vite app that integrates with a wallet and the FHEVM Relayer SDK to interact with the contract


1) Prerequisites

- Node.js 18+ recommended
- A wallet in your browser (e.g., MetaMask)
- For testnet deployments: an Infura API key (or another RPC URL) and a funded Sepolia account
- Windows users: run commands in PowerShell; paths below assume this repository root


2) Install Dependencies

Run once per workspace:

PowerShell (from repository root):
```bash
cd backend
npm install
cd ../frontend
npm install
```


3) Smart Contract Overview

Contract: `backend/contracts/PhotoAlbum.sol`
- Upload photo: `uploadPhoto(bytes32 contentHash, string metadataURI, externalEuint32 deltaEncrypted, bytes inputProof)`
  - Frontend encrypts a delta (=1) and sends encrypted input + proof; contract homomorphically adds it to the caller’s encrypted counter.
  - Also stores a simple on‑chain `PhotoMeta` record (owner, timestamp, content hash, metadata URI).
- Mint album (ERC‑721 NFT): `mintAlbum(string name, string description, uint256[] photoIds, bool isPublic)`
- Read encrypted counter: `getEncryptedUploadCount(address user) -> euint32`
- Read photo/album metadata: `getPhoto(photoId)`, `getAlbum(tokenId)`


4) Local Development (Hardhat + Mock FHEVM)

The frontend can work in two local modes:
1. Hardhat node with FHEVM mock: when connecting to chainId 31337, the frontend attempts to detect a local relayer mock exposed by the Hardhat node.
2. Pure frontend mock mode: `npm run dev:mock` still builds the app normally; the FHEVM layer will try to create a local Mock instance when it detects 31337.

Recommended flow:
```bash
# 1) Start a local Hardhat node
cd backend
npm run node

# 2) In a new terminal: deploy the contract to the local network
cd backend
npm run deploy:local

# 3) Export ABI and addresses for the frontend
cd backend
npm run export-abi

# 4) Start the frontend dev server
cd ../frontend
npm run dev
```

Notes:
- Export step creates `frontend/src/abi/PhotoAlbumABI.ts` and `frontend/src/abi/PhotoAlbumAddresses.ts`. The frontend reads these to know the ABI and which contract address to use per chain.
- If you restart the node and re‑deploy, run `npm run export-abi` again to refresh addresses.


5) Testnet (Sepolia) Deployment

Configure environment variables in your shell before running Hardhat commands:
```bash
$env:MNEMONIC = "word word word ..."   # 12-word seed phrase
$env:INFURA_API_KEY = "YOUR_INFURA_KEY"
```

Then deploy and export ABI/addresses:
```bash
cd backend
npm run deploy:sepolia
npm run export-abi
```

Finally, run the frontend pointing your wallet to Sepolia:
```bash
cd ../frontend
npm run dev
```

The frontend loads the official Relayer SDK from the CDN and will use the SDK’s Sepolia config to create an FHEVM instance when you are on Sepolia.


6) Frontend Usage Guide

When the app loads (`frontend/src/pages/App.tsx`):
- It connects to your browser wallet and detects `chainId`.
- It initializes the FHEVM layer:
  - On Sepolia: downloads and initializes Relayer SDK from `https://cdn.zama.ai/relayer-sdk-js/0.2.0/relayer-sdk-js.umd.cjs`.
  - On 31337: tries to create a MockFHEVM instance by probing the local Hardhat node for relayer metadata, otherwise falls back to SDK if available.

Key pages/actions:
- Upload page:
  - Choose a photo file (or type a text seed). The UI computes `keccak256(file)` as `contentHash`.
  - Optionally fill `metadataURI` (e.g., an IPFS URL to a JSON metadata file).
  - Click Upload to call `uploadPhoto(...)`:
    - The frontend generates `externalEuint32(1)` via `instance.createEncryptedInput(...)` and submits with the input proof.
- My Photos page:
  - Shows the encrypted counter handle for your address and lets you decrypt it via `userDecrypt(...)`.
  - The decryption uses a signed EIP‑712 permit (cached in LocalStorage) to authorize decryption.
- Album page:
  - Enter album name/description and a comma‑separated list of photo IDs, then mint an album NFT.
- Browse page:
  - Basic read‑only helpers to query photos/albums by ID.


7) Common Commands

Backend:
```bash
npm run build         # compile contracts
npm run test          # run tests (if present)
npm run node          # start local Hardhat node
npm run deploy:local  # deploy to local Hardhat
npm run deploy:anvil  # deploy to anvil at http://localhost:8545
npm run deploy:sepolia# deploy to Sepolia via Infura
npm run export-abi    # write ABI/addresses to frontend/src/abi
npm run clean         # remove artifacts/cache/deployments
```

Frontend:
```bash
npm run dev       # start Vite dev server at http://localhost:5173
npm run dev:mock  # same dev server; detection logic still uses chainId to drive Mock/Sepolia
npm run build     # type‑check and build
npm run preview   # preview built app
```


8) Troubleshooting

- Contract address shows “Not Deployed” in the UI:
  - Make sure you have deployed to the same network your wallet is on.
  - Re‑run `npm run export-abi` after each deployment.
- FHEVM status stuck on Loading:
  - On Sepolia, ensure the Relayer SDK CDN is reachable and your browser allows loading third‑party scripts.
  - On 31337, keep the Hardhat node running so the frontend can fetch relayer metadata for the mock instance.
- Transactions fail with -32603 / gas estimation errors:
  - The frontend already applies fixed gas limits for FHEVM calls. If failures persist, confirm your RPC and account balance.
- Decryption fails:
  - Clear the cached decryption signature in LocalStorage (key includes your address and contract list) and try again.


9) Project Structure

- backend/
  - contracts/PhotoAlbum.sol — main contract (ERC‑721 + FHEVM counter)
  - deploy/00_deploy.ts — deployment script (Hardhat Deploy)
  - scripts/export-abi.mjs — exports ABI and discovered addresses into frontend/src/abi
- frontend/
  - src/fhevm/ — FHEVM hooks and SDK loader
  - src/hooks/usePhotoAlbum.ts — main contract interaction hook (upload/mint/decrypt)
  - src/pages/*.tsx — pages: Upload, Album, MyPhotos, Browse
  - src/abi/ — generated ABI and address maps


10) Security & Production Notes

- This is a demo app. Review and harden before production use.
- Do not commit private keys or real mnemonics. Use environment variables.
- Validate and sanitize user‑provided metadata URIs.
- Consider indexing events or using an off‑chain indexer for scalable browsing.
- Always re‑export ABI/addresses after deploying to ensure the frontend targets the correct contract.


License

MIT



# Somnia Miner v2 (On-chain)

Click-to-mine mini game on Somnia Testnet, fully connected with Somnia wallet.

## Frontend
```bash
cd frontend
npm install
npm run dev
```

## Deploy Contract
```bash
cd contracts
npx hardhat run scripts/deploy.js --network somnia
```

After deploy, replace CONTRACT_ADDRESS in `frontend/src/App.jsx` with your contract address.

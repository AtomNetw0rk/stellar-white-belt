# Stellar Pay 🚀

A simple decentralized application (dApp) built on the Stellar blockchain (Testnet).
Connect your Freighter wallet, view your XLM balance, and send XLM payments — all with a clean, modern UI.

Built for the **Stellar Journey to Mastery — Level 1 (White Belt)** challenge.

## ✨ Features
- Connect and disconnect a Freighter wallet
- Fetch and display the connected wallet's XLM balance
- Send an XLM payment on the Stellar Testnet
- Clear transaction feedback: success state with a link to the explorer, plus friendly error messages

## 🛠️ Tech Stack
- React + Vite
- @stellar/stellar-sdk
- @stellar/freighter-api
- Stellar Testnet + Horizon

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or newer)
- Freighter wallet browser extension, set to **Testnet**

### Installation
    git clone https://github.com/<your-username>/stellar-white-belt.git
    cd stellar-white-belt
    npm install
    npm run dev

Then open http://localhost:5173 in your browser.

## 📖 How to Use
1. Click **Connect Wallet** and approve in Freighter.
2. Your address and XLM balance appear.
3. Enter a destination address and an amount, then click **Send Payment**.
4. Approve the transaction in Freighter and see the success message with a link to the explorer.

## 📸 Screenshots
### Wallet connected + balance
![Wallet connected](screenshots/connected.png)

### Successful transaction
![Transaction success](screenshots/transaction.png)

### transaction on explorer
### https://stellar.expert/explorer/testnet/tx/98910c6623c56f5b7bebada9d6de25425e95fb5bbe0aa0033620df53fea26f66

## 📄 License
MIT
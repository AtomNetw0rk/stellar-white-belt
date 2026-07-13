import { useState } from "react";
import {
  isConnected,
  requestAccess,
  signTransaction,
} from "@stellar/freighter-api";
import {
  Horizon,
  TransactionBuilder,
  Operation,
  Asset,
  Networks,
  BASE_FEE,
} from "@stellar/stellar-sdk";
import "./App.css";

const HORIZON = "https://horizon-testnet.stellar.org";
const EXPLORER = "https://stellar.expert/explorer/testnet/tx/";
const server = new Horizon.Server(HORIZON);

function shorten(addr) {
  if (!addr) return "";
  return addr.slice(0, 6) + "..." + addr.slice(-6);
}

function App() {
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState("");
  const [destination, setDestination] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [txHash, setTxHash] = useState("");
  const [error, setError] = useState("");

  const fetchBalance = async (pubKey) => {
    const res = await fetch(HORIZON + "/accounts/" + pubKey);
    if (!res.ok) {
      setBalance("0");
      return;
    }
    const data = await res.json();
    const native = data.balances.find((b) => b.asset_type === "native");
    setBalance(native ? native.balance : "0");
  };

  const connectWallet = async () => {
    setError("");
    setTxHash("");
    try {
      const connected = await isConnected();
      if (!connected.isConnected) {
        setError("Freighter was not found. Please install and enable the extension.");
        return;
      }
      const access = await requestAccess();
      if (access.error) {
        setError(access.error);
        return;
      }
      setAddress(access.address);
      await fetchBalance(access.address);
    } catch (e) {
      setError(e && e.message ? e.message : String(e));
    }
  };

  const disconnectWallet = () => {
    setAddress("");
    setBalance("");
    setDestination("");
    setAmount("");
    setTxHash("");
    setError("");
  };

  const sendPayment = async () => {
    setError("");
    setTxHash("");
    if (!destination || !amount) {
      setError("Please enter both a destination address and an amount.");
      return;
    }
    setLoading(true);
    try {
      const account = await server.loadAccount(address);
      const tx = new TransactionBuilder(account, {
        fee: BASE_FEE,
        networkPassphrase: Networks.TESTNET,
      })
        .addOperation(
          Operation.payment({
            destination: destination,
            asset: Asset.native(),
            amount: String(amount),
          })
        )
        .setTimeout(60)
        .build();

      const signed = await signTransaction(tx.toXDR(), {
        networkPassphrase: Networks.TESTNET,
      });
      const signedXdr = typeof signed === "string" ? signed : signed.signedTxXdr;
      const signedTx = TransactionBuilder.fromXDR(signedXdr, Networks.TESTNET);
      const result = await server.submitTransaction(signedTx);
      setTxHash(result.hash);
      await fetchBalance(address);
    } catch (e) {
      setError(e && e.message ? e.message : "Transaction failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>

      <div className="card">
        <div className="logo">🚀</div>
        <h1 className="title">Stellar Pay</h1>
        <p className="subtitle">Send XLM on the Stellar Testnet</p>

        {!address && (
          <button className="btn btn-primary" onClick={connectWallet}>
            Connect Wallet
          </button>
        )}

        {address && (
          <div className="wallet-box">
            <div className="row">
              <span className="badge">● Connected</span>
              <button className="btn-link" onClick={disconnectWallet}>
                Disconnect
              </button>
            </div>
            <div className="address" title={address}>{shorten(address)}</div>
            <div className="balance">
              <span className="balance-num">{balance}</span>
              <span className="balance-unit">XLM</span>
            </div>
          </div>
        )}

        {address && (
          <div className="form">
            <label className="label">Destination address</label>
            <input
              className="input"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="G..."
            />
            <label className="label">Amount (XLM)</label>
            <input
              className="input"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="10"
            />
            <button
              className="btn btn-primary btn-block"
              onClick={sendPayment}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>Sending...
                </>
              ) : (
                "Send Payment"
              )}
            </button>
          </div>
        )}

        {txHash && (
          <div className="alert alert-success">
            <b>✅ Transaction successful!</b>
            <a className="tx-link" href={EXPLORER + txHash} target="_blank" rel="noreferrer">
              View on Explorer ↗
            </a>
          </div>
        )}

        {error && <div className="alert alert-error">❌ {error}</div>}

        <div className="footer">Powered by Stellar · Testnet</div>
      </div>
    </div>
  );
}

export default App;
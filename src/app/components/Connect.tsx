"use client";
import { useEffect, useState } from "react";

export function Connect() {
  const [account, setAccount] = useState<string | null>(null);
  async function connect() {
    const { connect } = await import("near-api-js");
    const keyStore = new (await import("near-api-js").then(m => m.keyStores.BrowserLocalStorageKeyStore))();
    const near = await connect({ networkId: "testnet", nodeUrl: "https://rpc.testnet.near.org", walletUrl: "https://wallet.testnet.near.org", keyStore });
    const wallet = new (await import("near-api-js").then(m => m.WalletConnection))(near, "payrosa-near-remit-dapp");
    wallet.requestSignIn({ contractId: process.env.NEXT_PUBLIC_CONTRACT_ID ?? "test.testnet", methodNames: ["increment"] });
    setAccount(wallet.getAccountId());
  }
  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-2">Wallet</h2>
      <button className="btn" onClick={connect}>Login with NEAR Wallet</button>
      {account && <p className="text-emerald-400 text-xs font-mono mt-2 break-all">{account}</p>}
    </div>
  );
}
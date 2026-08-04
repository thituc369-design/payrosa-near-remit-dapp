"use client";
import { useState } from "react";
export function Action({ action }: { action: string }) {
  const [status, setStatus] = useState<"idle" | "signing" | "submitted" | "error">("idle");
  const [txHash, setTxHash] = useState<string | null>(null);
  async function run() {
    setStatus("signing");
    try {
      const { connect, WalletConnection, keyStores } = await import("near-api-js");
      const keyStore = new keyStores.BrowserLocalStorageKeyStore();
      const near = await connect({ networkId: "testnet", nodeUrl: "https://rpc.testnet.near.org", walletUrl: "https://wallet.testnet.near.org", keyStore });
      const wallet = new WalletConnection(near, "payrosa-near-remit-dapp");
      const account = wallet.account();
      const result = await account.functionCall({
        contractId: process.env.NEXT_PUBLIC_CONTRACT_ID ?? "test.testnet",
        methodName: action === "increment" ? "increment" : "get_num",
        args: {},
      });
      setTxHash(result.transaction.hash); setStatus("submitted");
    } catch (e) { setStatus("error"); }
  }
  return (
    <div className="card"><button className="btn" onClick={run} disabled={status === "signing"}>{action}</button>
      {txHash && <a className="text-emerald-400 text-xs font-mono break-all" href={`https://testnet.nearblocks.io/txns/${txHash}`} target="_blank" rel="noreferrer">{txHash} ↗</a>}
    </div>
  );
}
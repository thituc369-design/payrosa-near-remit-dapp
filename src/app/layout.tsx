import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Payrosa Near Remit Dapp", description: "payrosa-near-remit-dapp — NEAR dApp" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body className="min-h-screen"><main className="max-w-2xl mx-auto p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold">Payrosa Near Remit Dapp</h1>
        <p className="text-slate-400 mt-1">NEAR dApp · testnet</p>
        <p className="text-slate-500 text-sm mt-1">Built by Thuc Thi Nguyen</p>
      </header>{children}</main></body></html>
  );
}
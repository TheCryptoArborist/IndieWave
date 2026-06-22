"use client";

import { DAppKitProvider, useCurrentAccount, useCurrentNetwork, useCurrentWallet } from "@mysten/dapp-kit-react";
import { ConnectButton } from "@mysten/dapp-kit-react/ui";
import { Wallet } from "lucide-react";
import { dAppKit } from "@/lib/sui/dapp-kit";
import { shortenAddress } from "@/lib/format";

function WalletStatus() {
  const account = useCurrentAccount();
  const wallet = useCurrentWallet();
  const network = useCurrentNetwork();

  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-white">
          <Wallet className="h-4 w-4 text-vibe-cyan" />
          Sui wallet
        </div>
        <ConnectButton />
      </div>
      <div className="mt-4 grid gap-2 text-xs text-slate-400">
        <p>Wallet: <span className="text-slate-200">{wallet?.name || "Not connected"}</span></p>
        <p>Address: <span className="text-slate-200">{account ? shortenAddress(account.address, 10) : "Demo fallback active"}</span></p>
        <p>Network: <span className="text-slate-200">{network || process.env.NEXT_PUBLIC_SUI_NETWORK || "testnet"}</span></p>
      </div>
    </div>
  );
}

export function SuiWalletPanel() {
  return (
    <DAppKitProvider dAppKit={dAppKit}>
      <WalletStatus />
    </DAppKitProvider>
  );
}

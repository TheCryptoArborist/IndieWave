"use client";

import dynamic from "next/dynamic";

export const DynamicWalletPanel = dynamic(
  () => import("./sui-wallet").then((module) => module.SuiWalletPanel),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4 text-sm text-slate-400">
        Loading Sui wallet connector...
      </div>
    )
  }
);

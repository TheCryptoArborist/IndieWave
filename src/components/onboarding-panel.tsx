"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { DynamicWalletPanel } from "@/components/dynamic-wallet";

export function OnboardingPanel({ role }: { role: "artist" | "dj" }) {
  const [saved, setSaved] = useState(false);
  const isArtist = role === "artist";

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <form
        className="rounded-lg border border-white/10 bg-graphite-900/80 p-5"
        onSubmit={(event) => {
          event.preventDefault();
          setSaved(true);
        }}
      >
        <h2 className="text-xl font-semibold text-white">{isArtist ? "Artist profile" : "DJ profile"}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          This MVP stores profile details locally through the API/database layer. Sui wallet identity can be linked when you move from demo mode to localnet or testnet.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm text-slate-300">
            {isArtist ? "Artist name" : "DJ name"}
            <input required className="rounded-md border border-white/10 bg-black/30 px-3 py-3 text-white outline-none focus:border-vibe-blue" placeholder={isArtist ? "Nova Lane" : "DJ Solace"} />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            Sui wallet address
            <input required className="rounded-md border border-white/10 bg-black/30 px-3 py-3 text-white outline-none focus:border-vibe-blue" placeholder="0x..." />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            {isArtist ? "Primary genre" : "Genres"}
            <input className="rounded-md border border-white/10 bg-black/30 px-3 py-3 text-white outline-none focus:border-vibe-blue" placeholder={isArtist ? "Alternative R&B" : "Hip-Hop, R&B, Club"} />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            {isArtist ? "Track metadata" : "Location"}
            <input className="rounded-md border border-white/10 bg-black/30 px-3 py-3 text-white outline-none focus:border-vibe-blue" placeholder={isArtist ? "Track title or hash" : "Atlanta, GA"} />
          </label>
          {!isArtist ? (
            <label className="grid gap-2 text-sm text-slate-300">
              Price per campaign
              <input type="number" className="rounded-md border border-white/10 bg-black/30 px-3 py-3 text-white outline-none focus:border-vibe-blue" placeholder="280" />
            </label>
          ) : null}
          <label className="grid gap-2 text-sm text-slate-300 md:col-span-2">
            Social links / notes
            <textarea className="min-h-28 rounded-md border border-white/10 bg-black/30 px-3 py-3 text-white outline-none focus:border-vibe-blue" placeholder="Links, show history, proof preferences, or campaign notes" />
          </label>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button className="inline-flex items-center justify-center gap-2 rounded-full bg-vibe-blue px-5 py-3 text-sm font-semibold text-black shadow-glow" type="submit">
            Save demo profile <ArrowRight className="h-4 w-4" />
          </button>
          <Link href={isArtist ? "/artist" : "/dj"} className="inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-slate-200">
            Open dashboard
          </Link>
        </div>
        {saved ? (
          <div className="mt-5 flex items-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-400/10 p-3 text-sm text-emerald-200">
            <CheckCircle2 className="h-4 w-4" /> Demo profile saved locally in component state. API persistence is scaffolded.
          </div>
        ) : null}
      </form>
      <aside className="space-y-4">
        <DynamicWalletPanel />
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5 text-sm leading-6 text-slate-400">
          <h3 className="font-semibold text-white">Safe MVP mode</h3>
          <p className="mt-2">No mainnet contracts, no private keys, and no real treasury custody are used. Wallet connection is for localnet/testnet readiness only.</p>
        </div>
      </aside>
    </div>
  );
}

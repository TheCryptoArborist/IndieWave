"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { djs } from "@/lib/demo-data";
import { formatCurrency, formatVibe } from "@/lib/format";

export function CreateCampaignForm() {
  const [selectedDjId, setSelectedDjId] = useState(djs[0].id);
  const [budget, setBudget] = useState(450);
  const [created, setCreated] = useState(false);
  const selectedDj = useMemo(() => djs.find((dj) => dj.id === selectedDjId) || djs[0], [selectedDjId]);
  const vibeEstimate = Math.round(budget * 266.67);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <form
        className="rounded-lg border border-white/10 bg-graphite-900/80 p-5"
        onSubmit={(event) => {
          event.preventDefault();
          setCreated(true);
        }}
      >
        <h2 className="text-xl font-semibold text-white">Campaign metadata</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm text-slate-300">
            Track title
            <input required className="rounded-md border border-white/10 bg-black/30 px-3 py-3 text-white outline-none focus:border-vibe-blue" placeholder="Signal Bloom" />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            Track hash or URL
            <input className="rounded-md border border-white/10 bg-black/30 px-3 py-3 text-white outline-none focus:border-vibe-blue" placeholder="ipfs:// or mock-track-hash" />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            Genre
            <input className="rounded-md border border-white/10 bg-black/30 px-3 py-3 text-white outline-none focus:border-vibe-blue" placeholder="Hip-Hop" />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            Target location
            <input className="rounded-md border border-white/10 bg-black/30 px-3 py-3 text-white outline-none focus:border-vibe-blue" placeholder="Atlanta, GA" />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            Select DJ
            <select value={selectedDjId} onChange={(event) => setSelectedDjId(event.target.value)} className="rounded-md border border-white/10 bg-black/30 px-3 py-3 text-white outline-none focus:border-vibe-blue">
              {djs.map((dj) => (
                <option key={dj.id} value={dj.id}>{dj.name} · {dj.location}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            Budget USD
            <input value={budget} min={50} type="number" onChange={(event) => setBudget(Number(event.target.value))} className="rounded-md border border-white/10 bg-black/30 px-3 py-3 text-white outline-none focus:border-vibe-blue" />
          </label>
          <label className="grid gap-2 text-sm text-slate-300 md:col-span-2">
            Proof requirements
            <textarea className="min-h-28 rounded-md border border-white/10 bg-black/30 px-3 py-3 text-white outline-none focus:border-vibe-blue" defaultValue="Venue or station name, timestamp, show/set context, proof URI. Do not upload actual audio on-chain." />
          </label>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button className="rounded-full bg-vibe-blue px-5 py-3 text-sm font-semibold text-black shadow-glow" type="submit">
            Create demo campaign
          </button>
          <Link href="/wallet" className="inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-slate-200">
            Wallet/payment
          </Link>
        </div>
        {created ? (
          <div className="mt-5 flex items-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-400/10 p-3 text-sm text-emerald-200">
            <CheckCircle2 className="h-4 w-4" /> Campaign created in demo state. Next step: fund escrow in VIBE on localnet/testnet.
          </div>
        ) : null}
      </form>
      <aside className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
        <h3 className="text-lg font-semibold text-white">Escrow preview</h3>
        <div className="mt-5 space-y-4 text-sm">
          <div className="flex justify-between gap-3"><span className="text-slate-400">Selected DJ</span><span className="text-white">{selectedDj.name}</span></div>
          <div className="flex justify-between gap-3"><span className="text-slate-400">DJ base price</span><span className="text-white">{formatCurrency(selectedDj.pricePerCampaign)}</span></div>
          <div className="flex justify-between gap-3"><span className="text-slate-400">Artist budget</span><span className="text-white">{formatCurrency(budget)}</span></div>
          <div className="flex justify-between gap-3"><span className="text-slate-400">VIBE estimate</span><span className="text-vibe-cyan">{formatVibe(vibeEstimate)}</span></div>
          <div className="flex justify-between gap-3"><span className="text-slate-400">Platform fee cap</span><span className="text-white">5% max</span></div>
        </div>
      </aside>
    </div>
  );
}

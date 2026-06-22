"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { Campaign } from "@/lib/types";

export function ProofSubmissionForm({ campaign }: { campaign: Campaign }) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="rounded-lg border border-white/10 bg-graphite-900/80 p-5"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <h2 className="text-xl font-semibold text-white">Proof of Spin™ metadata</h2>
      <p className="mt-2 text-sm leading-6 text-slate-400">
        Store only a URI or hash that points to off-chain evidence. The MVP never stores actual audio files on-chain.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-slate-300">
          Campaign ID
          <input readOnly value={campaign.id} className="rounded-md border border-white/10 bg-black/30 px-3 py-3 text-slate-300 outline-none" />
        </label>
        <label className="grid gap-2 text-sm text-slate-300">
          Track title
          <input readOnly value={campaign.trackTitle} className="rounded-md border border-white/10 bg-black/30 px-3 py-3 text-slate-300 outline-none" />
        </label>
        <label className="grid gap-2 text-sm text-slate-300">
          Venue or station
          <input required className="rounded-md border border-white/10 bg-black/30 px-3 py-3 text-white outline-none focus:border-vibe-blue" placeholder="Club Neon / WAVE FM" />
        </label>
        <label className="grid gap-2 text-sm text-slate-300">
          Spin timestamp
          <input required type="datetime-local" className="rounded-md border border-white/10 bg-black/30 px-3 py-3 text-white outline-none focus:border-vibe-blue" />
        </label>
        <label className="grid gap-2 text-sm text-slate-300 md:col-span-2">
          Proof URI / IPFS hash / mock URL
          <input required className="rounded-md border border-white/10 bg-black/30 px-3 py-3 text-white outline-none focus:border-vibe-blue" placeholder="ipfs://... or https://proof.example.local/..." />
        </label>
        <label className="grid gap-2 text-sm text-slate-300 md:col-span-2">
          Context notes
          <textarea className="min-h-28 rounded-md border border-white/10 bg-black/30 px-3 py-3 text-white outline-none focus:border-vibe-blue" placeholder="Show segment, set context, audience notes, campaign references" />
        </label>
      </div>
      <button className="mt-6 rounded-full bg-vibe-blue px-5 py-3 text-sm font-semibold text-black shadow-glow" type="submit">
        Submit demo proof
      </button>
      {submitted ? (
        <div className="mt-5 flex items-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-400/10 p-3 text-sm text-emerald-200">
          <CheckCircle2 className="h-4 w-4" /> Proof metadata submitted in demo state. On-chain version should emit ProofSubmitted.
        </div>
      ) : null}
    </form>
  );
}

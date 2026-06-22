import Link from "next/link";
import { ArrowRight, CircleDollarSign, Radio, ShieldCheck, WalletCards } from "lucide-react";
import { campaigns, djs, platformStats } from "@/lib/demo-data";
import { formatVibe } from "@/lib/format";
import { StatusBadge } from "@/components/ui/status-badge";
import { Waveform } from "@/components/waveform";

export function LandingPreview() {
  const spotlight = campaigns[3];
  const topDj = djs[1];

  return (
    <div className="relative overflow-hidden rounded-lg border border-white/10 bg-graphite-900/75 p-5 shadow-purpleGlow backdrop-blur-xl">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-vibe-blue to-transparent" />
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-vibe-cyan">Investor demo</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Campaign escrow live view</h2>
        </div>
        <div className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">Powered by Sui</div>
      </div>
      <Waveform className="my-6" />
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-white/10 bg-black/20 p-4">
          <Radio className="h-5 w-5 text-vibe-cyan" />
          <p className="mt-3 text-xs text-slate-400">Track</p>
          <p className="mt-1 font-semibold text-white">{spotlight.trackTitle}</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/20 p-4">
          <WalletCards className="h-5 w-5 text-vibe-purple" />
          <p className="mt-3 text-xs text-slate-400">Escrow</p>
          <p className="mt-1 font-semibold text-white">{formatVibe(spotlight.vibeAmount)}</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/20 p-4">
          <ShieldCheck className="h-5 w-5 text-emerald-300" />
          <p className="mt-3 text-xs text-slate-400">Proof</p>
          <div className="mt-1"><StatusBadge status={spotlight.status} /></div>
        </div>
      </div>
      <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.04] p-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-white">{topDj.name}</p>
            <p className="mt-1 text-xs text-slate-400">{topDj.location} · {topDj.genres.join(", ")} · Reputation {topDj.reputationScore}</p>
          </div>
          <Link href="/marketplace" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black">
            View Demo <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
      <div className="mt-5 grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
        <div className="flex items-center gap-2"><CircleDollarSign className="h-4 w-4 text-vibe-cyan" /> {formatVibe(platformStats.mockArtistBalance)} artist balance</div>
        <div className="flex items-center gap-2"><CircleDollarSign className="h-4 w-4 text-vibe-purple" /> {formatVibe(platformStats.mockDjBalance)} DJ balance</div>
        <div className="flex items-center gap-2"><CircleDollarSign className="h-4 w-4 text-emerald-300" /> {formatVibe(platformStats.treasuryBalance)} treasury</div>
      </div>
    </div>
  );
}

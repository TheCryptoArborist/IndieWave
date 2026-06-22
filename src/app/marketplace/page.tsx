import Link from "next/link";
import { MapPin, Music2, ShieldCheck, Star } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { SectionHeader } from "@/components/ui/section-header";
import { djs } from "@/lib/demo-data";
import { formatCurrency, shortenAddress } from "@/lib/format";

export default function MarketplacePage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <SectionHeader
          title="DJ marketplace"
          description="Browse verified and pending DJs, compare genre/location fit, and start a Sui escrow-backed promotion campaign."
          action={<Link href="/campaigns/create" className="rounded-full bg-vibe-blue px-5 py-2.5 text-sm font-semibold text-black shadow-glow">Create campaign</Link>}
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {djs.map((dj) => (
            <article key={dj.id} className="rounded-lg border border-white/10 bg-graphite-900/80 p-5 transition hover:border-vibe-blue/40 hover:shadow-glow">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-white">{dj.name}</h2>
                  <p className="mt-1 flex items-center gap-1 text-sm text-slate-400"><MapPin className="h-4 w-4" /> {dj.location}</p>
                </div>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                  {dj.verificationStatus}
                </span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {dj.genres.map((genre) => (
                  <span key={genre} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{genre}</span>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3 text-sm">
                <div><p className="text-slate-500">Price</p><p className="mt-1 font-semibold text-white">{formatCurrency(dj.pricePerCampaign)}</p></div>
                <div><p className="text-slate-500">Rating</p><p className="mt-1 flex items-center gap-1 font-semibold text-white"><Star className="h-4 w-4 text-vibe-cyan" /> {dj.rating.toFixed(1)}</p></div>
                <div><p className="text-slate-500">Reputation</p><p className="mt-1 font-semibold text-white">{dj.reputationScore}</p></div>
              </div>
              <div className="mt-5 rounded-md border border-white/10 bg-black/20 p-3 text-xs text-slate-400">
                <p className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-vibe-cyan" /> {dj.completedCampaigns} completed campaigns</p>
                <p className="mt-2 font-mono">{shortenAddress(dj.walletAddress, 12)}</p>
              </div>
              <Link href={`/campaigns/create?dj=${dj.id}`} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-black">
                <Music2 className="h-4 w-4" /> Select DJ
              </Link>
            </article>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

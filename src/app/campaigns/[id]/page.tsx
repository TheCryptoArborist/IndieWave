import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ExternalLink, ShieldCheck, WalletCards } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { CampaignTimeline } from "@/components/campaign-timeline";
import { MetricCard } from "@/components/ui/metric-card";
import { SectionHeader } from "@/components/ui/section-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { campaigns } from "@/lib/demo-data";
import { formatCurrency, formatDate, formatVibe, shortenAddress } from "@/lib/format";

export function generateStaticParams() {
  return campaigns.map((campaign) => ({ id: campaign.id }));
}

export default async function CampaignDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const campaign = campaigns.find((item) => item.id === id);
  if (!campaign) notFound();

  return (
    <AppShell>
      <div className="space-y-6">
        <SectionHeader
          title={campaign.trackTitle}
          description={`${campaign.artistName} promotion campaign with ${campaign.djName || "unassigned DJ"} in ${campaign.targetLocation}.`}
          action={<StatusBadge status={campaign.status} />}
        />
        <div className="grid gap-4 md:grid-cols-4">
          <MetricCard label="Budget" value={formatCurrency(campaign.budgetUsd)} detail="Artist campaign budget" />
          <MetricCard label="Escrowed VIBE" value={formatVibe(campaign.vibeAmount)} detail="Mock Sui object balance" icon={<WalletCards className="h-5 w-5" />} />
          <MetricCard label="Proof URI" value={campaign.proofUri ? "Submitted" : "Pending"} detail={campaign.proofUri || "No proof metadata yet"} icon={<ShieldCheck className="h-5 w-5" />} />
          <MetricCard label="Expires" value={formatDate(campaign.expirationDate)} detail="Refund path after expiry if unresolved" />
        </div>
        <CampaignTimeline status={campaign.status} />
        <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="rounded-lg border border-white/10 bg-graphite-900/80 p-5">
            <h2 className="text-lg font-semibold text-white">Campaign metadata</h2>
            <div className="mt-5 grid gap-4 text-sm md:grid-cols-2">
              {[
                ["Artist wallet", shortenAddress(campaign.artistWallet, 12)],
                ["DJ wallet", campaign.djWallet ? shortenAddress(campaign.djWallet, 12) : "Unassigned"],
                ["Campaign object", shortenAddress(campaign.onChainObjectId, 12)],
                ["Sui digest", shortenAddress(campaign.suiTransactionDigest, 12)],
                ["Track hash", campaign.trackHash],
                ["Genre", campaign.genre]
              ].map(([label, value]) => (
                <div key={label} className="rounded-md border border-white/10 bg-black/20 p-3">
                  <p className="text-slate-500">{label}</p>
                  <p className="mt-1 break-all font-mono text-xs text-slate-200">{value}</p>
                </div>
              ))}
            </div>
            <h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Proof requirements</h3>
            <ul className="mt-3 grid gap-2 text-sm text-slate-300">
              {campaign.proofRequirements.map((requirement) => (
                <li key={requirement} className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-vibe-cyan" /> {requirement}</li>
              ))}
            </ul>
          </div>
          <aside className="space-y-4">
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
              <h2 className="text-lg font-semibold text-white">Actions</h2>
              <div className="mt-5 grid gap-3">
                <Link href={`/campaigns/${campaign.id}/proof`} className="rounded-full bg-vibe-blue px-5 py-3 text-center text-sm font-semibold text-black shadow-glow">Submit Proof of Spin</Link>
                <button className="rounded-full border border-emerald-400/40 px-5 py-3 text-sm font-semibold text-emerald-200">Approve payout</button>
                <button className="rounded-full border border-rose-400/40 px-5 py-3 text-sm font-semibold text-rose-200">Open dispute</button>
              </div>
            </div>
            <div className="rounded-lg border border-amber-400/20 bg-amber-400/10 p-4 text-sm leading-6 text-amber-100">
              <div className="flex gap-3">
                <AlertTriangle className="mt-1 h-4 w-4 shrink-0" />
                <p>These actions are demo controls. Testnet transactions should call the Move entry functions only after package IDs and shared object IDs are configured.</p>
              </div>
            </div>
            {campaign.proofUri ? (
              <a href={campaign.proofUri} className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] p-4 text-sm text-vibe-cyan">
                <ExternalLink className="h-4 w-4" /> Open proof metadata reference
              </a>
            ) : null}
          </aside>
        </section>
      </div>
    </AppShell>
  );
}

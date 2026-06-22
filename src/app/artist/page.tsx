import Link from "next/link";
import { PlusCircle, ShieldCheck, WalletCards } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { DemoModeBanner } from "@/components/demo-mode-banner";
import { MetricCard } from "@/components/ui/metric-card";
import { SectionHeader } from "@/components/ui/section-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { campaigns, platformStats } from "@/lib/demo-data";
import { formatCurrency, formatDate, formatVibe, shortenAddress } from "@/lib/format";

export default function ArtistDashboardPage() {
  const artistCampaigns = campaigns.filter((campaign) => campaign.artistId === "artist-1");

  return (
    <AppShell>
      <div className="space-y-6">
        <SectionHeader
          title="Artist dashboard"
          description="Create campaigns, fund Sui escrow in VIBE, review Proof of Spin metadata, and approve or dispute completion."
          action={
            <Link href="/campaigns/create" className="inline-flex items-center gap-2 rounded-full bg-vibe-blue px-5 py-2.5 text-sm font-semibold text-black shadow-glow">
              <PlusCircle className="h-4 w-4" /> Create campaign
            </Link>
          }
        />
        <DemoModeBanner />
        <div className="grid gap-4 md:grid-cols-3">
          <MetricCard label="Mock VIBE balance" value={formatVibe(platformStats.mockArtistBalance)} detail="Demo balance only. No real token transfer." icon={<WalletCards className="h-5 w-5" />} />
          <MetricCard label="Active campaigns" value={String(artistCampaigns.length)} detail="Created, funded, proof, and paid statuses represented." icon={<ShieldCheck className="h-5 w-5" />} />
          <MetricCard label="Open review" value="1 proof" detail="Artist can approve, dispute, or request admin review." />
        </div>
        <section className="rounded-lg border border-white/10 bg-graphite-900/80 p-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-white">Campaign pipeline</h2>
            <Link href="/marketplace" className="text-sm font-medium text-vibe-cyan">Find DJs</Link>
          </div>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="text-xs uppercase tracking-[0.16em] text-slate-500">
                <tr>
                  <th className="py-3">Track</th>
                  <th>DJ</th>
                  <th>Budget</th>
                  <th>VIBE</th>
                  <th>Status</th>
                  <th>Expires</th>
                  <th>Digest</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {artistCampaigns.map((campaign) => (
                  <tr key={campaign.id} className="text-slate-300">
                    <td className="py-4">
                      <Link href={`/campaigns/${campaign.id}`} className="font-medium text-white hover:text-vibe-cyan">{campaign.trackTitle}</Link>
                      <p className="mt-1 text-xs text-slate-500">{campaign.genre} · {campaign.targetLocation}</p>
                    </td>
                    <td>{campaign.djName}</td>
                    <td>{formatCurrency(campaign.budgetUsd)}</td>
                    <td>{formatVibe(campaign.vibeAmount)}</td>
                    <td><StatusBadge status={campaign.status} /></td>
                    <td>{formatDate(campaign.expirationDate)}</td>
                    <td className="font-mono text-xs text-slate-500">{shortenAddress(campaign.suiTransactionDigest, 10)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AppShell>
  );
}

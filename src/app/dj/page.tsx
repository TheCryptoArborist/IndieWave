import Link from "next/link";
import { CircleDollarSign, RadioTower, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { DemoModeBanner } from "@/components/demo-mode-banner";
import { MetricCard } from "@/components/ui/metric-card";
import { SectionHeader } from "@/components/ui/section-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { campaigns, djs, platformStats } from "@/lib/demo-data";
import { formatCurrency, formatVibe } from "@/lib/format";

export default function DJDashboardPage() {
  const dj = djs[1];
  const assignedCampaigns = campaigns.filter((campaign) => campaign.djId === dj.id || campaign.status === "Funded").slice(0, 5);

  return (
    <AppShell>
      <div className="space-y-6">
        <SectionHeader
          title="DJ dashboard"
          description="Accept funded campaigns, submit Proof of Spin metadata, and track simulated payouts after artist or admin approval."
          action={<Link href="/campaigns/campaign-4/proof" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black">Submit Proof</Link>}
        />
        <DemoModeBanner />
        <div className="grid gap-4 md:grid-cols-4">
          <MetricCard label="Profile" value={dj.name} detail={`${dj.location} · ${dj.genres.join(", ")}`} icon={<RadioTower className="h-5 w-5" />} />
          <MetricCard label="Base price" value={formatCurrency(dj.pricePerCampaign)} detail="Per campaign placeholder" icon={<CircleDollarSign className="h-5 w-5" />} />
          <MetricCard label="Reputation" value={`${dj.reputationScore}/100`} detail={`${dj.completedCampaigns} completed campaigns`} icon={<ShieldCheck className="h-5 w-5" />} />
          <MetricCard label="Mock VIBE balance" value={formatVibe(platformStats.mockDjBalance)} detail="Demo payout balance" />
        </div>
        <section className="rounded-lg border border-white/10 bg-graphite-900/80 p-5">
          <h2 className="text-lg font-semibold text-white">Accepted and available campaigns</h2>
          <div className="mt-5 grid gap-4">
            {assignedCampaigns.map((campaign) => (
              <Link
                href={`/campaigns/${campaign.id}`}
                key={campaign.id}
                className="grid gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-4 transition hover:border-vibe-blue/40 md:grid-cols-[1.2fr_0.8fr_0.7fr_0.5fr]"
              >
                <div>
                  <p className="font-semibold text-white">{campaign.trackTitle}</p>
                  <p className="mt-1 text-sm text-slate-400">{campaign.artistName} · {campaign.genre} · {campaign.targetLocation}</p>
                </div>
                <div className="text-sm text-slate-300">
                  <p className="text-slate-500">VIBE escrow</p>
                  <p className="mt-1 font-medium text-white">{formatVibe(campaign.vibeAmount)}</p>
                </div>
                <div><StatusBadge status={campaign.status} /></div>
                <div className="text-sm font-semibold text-vibe-cyan">Review</div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}

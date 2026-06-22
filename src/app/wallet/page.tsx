import Link from "next/link";
import { ArrowRight, Coins, Landmark, WalletCards } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { DemoModeBanner } from "@/components/demo-mode-banner";
import { DynamicWalletPanel } from "@/components/dynamic-wallet";
import { MetricCard } from "@/components/ui/metric-card";
import { SectionHeader } from "@/components/ui/section-header";
import { campaigns, platformStats, transactions } from "@/lib/demo-data";
import { formatVibe, shortenAddress } from "@/lib/format";

export default function WalletPage() {
  const nextCampaign = campaigns[1];

  return (
    <AppShell>
      <div className="space-y-6">
        <SectionHeader title="Wallet and payment" description="Connect a Sui wallet, review mock VIBE balances, and prepare localnet/testnet transaction flows for campaign escrow funding." />
        <DemoModeBanner />
        <div className="grid gap-4 md:grid-cols-3">
          <MetricCard label="Artist VIBE" value={formatVibe(platformStats.mockArtistBalance)} detail="Simulated balance" icon={<Coins className="h-5 w-5" />} />
          <MetricCard label="DJ VIBE" value={formatVibe(platformStats.mockDjBalance)} detail="Simulated payout balance" icon={<WalletCards className="h-5 w-5" />} />
          <MetricCard label="Treasury VIBE" value={formatVibe(platformStats.treasuryBalance)} detail={`${platformStats.platformFeeBps / 100}% demo fee`} icon={<Landmark className="h-5 w-5" />} />
        </div>
        <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
          <DynamicWalletPanel />
          <section className="rounded-lg border border-white/10 bg-graphite-900/80 p-5">
            <h2 className="text-lg font-semibold text-white">Prepared escrow transaction</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-md border border-white/10 bg-black/20 p-4">
                <p className="text-sm text-slate-500">Campaign</p>
                <p className="mt-1 font-semibold text-white">{nextCampaign.trackTitle}</p>
              </div>
              <div className="rounded-md border border-white/10 bg-black/20 p-4">
                <p className="text-sm text-slate-500">Funding amount</p>
                <p className="mt-1 font-semibold text-vibe-cyan">{formatVibe(nextCampaign.vibeAmount)}</p>
              </div>
              <div className="rounded-md border border-white/10 bg-black/20 p-4">
                <p className="text-sm text-slate-500">Target function</p>
                <p className="mt-1 break-all font-mono text-xs text-slate-300">campaign_escrow::fund_campaign</p>
              </div>
              <div className="rounded-md border border-white/10 bg-black/20 p-4">
                <p className="text-sm text-slate-500">Network</p>
                <p className="mt-1 font-semibold text-white">localnet/testnet only</p>
              </div>
            </div>
            <Link href={`/campaigns/${nextCampaign.id}`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-vibe-blue px-5 py-3 text-sm font-semibold text-black shadow-glow">
              Review campaign <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        </div>
        <section className="rounded-lg border border-white/10 bg-graphite-900/80 p-5">
          <h2 className="text-lg font-semibold text-white">Simulated transaction history</h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-xs uppercase tracking-[0.16em] text-slate-500">
                <tr><th className="py-3">Type</th><th>Campaign</th><th>Amount</th><th>Fee</th><th>Status</th><th>Digest</th></tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {transactions.slice(0, 6).map((tx) => (
                  <tr key={tx.id} className="text-slate-300">
                    <td className="py-4">{tx.type}</td>
                    <td>{tx.campaignId}</td>
                    <td>{formatVibe(tx.amountVibe)}</td>
                    <td>{formatVibe(tx.feeVibe)}</td>
                    <td>{tx.status}</td>
                    <td className="font-mono text-xs text-slate-500">{shortenAddress(tx.digest, 12)}</td>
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

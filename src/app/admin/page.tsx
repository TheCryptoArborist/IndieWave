import Link from "next/link";
import { AlertTriangle, CheckCircle2, Shield, ShieldAlert } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { MetricCard } from "@/components/ui/metric-card";
import { SectionHeader } from "@/components/ui/section-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { campaigns, djs, proofSubmissions } from "@/lib/demo-data";
import { shortenAddress } from "@/lib/format";

export default function AdminPage() {
  const disputed = campaigns.filter((campaign) => campaign.status === "Disputed");
  const pendingDjs = djs.filter((dj) => dj.verificationStatus === "pending");
  const pendingProofs = proofSubmissions.filter((proof) => proof.verificationStatus === "Pending" || proof.verificationStatus === "Disputed");

  return (
    <AppShell>
      <div className="space-y-6">
        <SectionHeader title="Admin review dashboard" description="Review DJ verification, disputed campaigns, proof metadata, and guarded platform settings. Admin actions must be capability-protected in Move." />
        <div className="grid gap-4 md:grid-cols-4">
          <MetricCard label="Pending DJs" value={String(pendingDjs.length)} detail="Verification placeholder" icon={<Shield className="h-5 w-5" />} />
          <MetricCard label="Disputed campaigns" value={String(disputed.length)} detail="Requires review path" icon={<ShieldAlert className="h-5 w-5" />} />
          <MetricCard label="Pending proofs" value={String(pendingProofs.length)} detail="Artist/admin review queue" icon={<CheckCircle2 className="h-5 w-5" />} />
          <MetricCard label="Fee cap" value="5%" detail="Move module enforces max basis points" />
        </div>
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-white/10 bg-graphite-900/80 p-5">
            <h2 className="text-lg font-semibold text-white">Proof review queue</h2>
            <div className="mt-5 grid gap-3">
              {pendingProofs.map((proof) => (
                <div key={proof.id} className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-white">{proof.trackTitle}</p>
                      <p className="mt-1 text-xs text-slate-500">{shortenAddress(proof.djWallet, 12)} submitted {proof.proofUri}</p>
                    </div>
                    <span className="rounded-full border border-vibe-purple/40 bg-vibe-purple/10 px-3 py-1 text-xs text-purple-100">{proof.verificationStatus}</span>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button className="rounded-full bg-emerald-400 px-4 py-2 text-xs font-semibold text-black">Approve</button>
                    <button className="rounded-full border border-rose-400/40 px-4 py-2 text-xs font-semibold text-rose-200">Reject</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-graphite-900/80 p-5">
            <h2 className="text-lg font-semibold text-white">Disputes and safety controls</h2>
            <div className="mt-5 grid gap-3">
              {disputed.map((campaign) => (
                <Link href={`/campaigns/${campaign.id}`} key={campaign.id} className="rounded-lg border border-rose-400/20 bg-rose-400/10 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-white">{campaign.trackTitle}</p>
                      <p className="mt-1 text-sm text-rose-100">{campaign.artistName} vs {campaign.djName}</p>
                    </div>
                    <StatusBadge status={campaign.status} />
                  </div>
                </Link>
              ))}
              <div className="rounded-lg border border-amber-400/20 bg-amber-400/10 p-4 text-sm leading-6 text-amber-100">
                <div className="flex gap-3">
                  <AlertTriangle className="mt-1 h-4 w-4 shrink-0" />
                  <p>Emergency pause is documented as a guarded admin pattern. It should only be activated through an AdminCap-controlled Move entry function after local/testnet review.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}

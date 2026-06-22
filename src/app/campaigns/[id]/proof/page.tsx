import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { ProofSubmissionForm } from "@/components/proof-submission-form";
import { SectionHeader } from "@/components/ui/section-header";
import { campaigns } from "@/lib/demo-data";

export function generateStaticParams() {
  return campaigns.map((campaign) => ({ id: campaign.id }));
}

export default async function ProofSubmissionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const campaign = campaigns.find((item) => item.id === id);
  if (!campaign) notFound();

  return (
    <AppShell>
      <div className="space-y-6">
        <SectionHeader title="Submit Proof of Spin" description="Attach off-chain evidence metadata for artist or admin verification before the escrow can release payout." />
        <ProofSubmissionForm campaign={campaign} />
      </div>
    </AppShell>
  );
}

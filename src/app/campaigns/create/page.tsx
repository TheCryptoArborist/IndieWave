import { AppShell } from "@/components/app-shell";
import { CreateCampaignForm } from "@/components/create-campaign-form";
import { SectionHeader } from "@/components/ui/section-header";

export default function CreateCampaignPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <SectionHeader title="Create campaign" description="Define track metadata, choose a DJ, set proof requirements, and prepare a VIBE escrow funding transaction." />
        <CreateCampaignForm />
      </div>
    </AppShell>
  );
}

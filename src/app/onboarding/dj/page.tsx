import { AppShell } from "@/components/app-shell";
import { OnboardingPanel } from "@/components/onboarding-panel";
import { SectionHeader } from "@/components/ui/section-header";

export default function DJOnboardingPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <SectionHeader title="Join as DJ" description="Create a DJ profile, set genres and pricing, then accept promotion campaigns with transparent Proof of Spin requirements." />
        <OnboardingPanel role="dj" />
      </div>
    </AppShell>
  );
}

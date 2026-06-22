import { AppShell } from "@/components/app-shell";
import { OnboardingPanel } from "@/components/onboarding-panel";
import { SectionHeader } from "@/components/ui/section-header";

export default function ArtistOnboardingPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <SectionHeader title="Join as Artist" description="Create an artist profile, link a Sui wallet, and prepare tracks for VIBE-funded promotion campaigns." />
        <OnboardingPanel role="artist" />
      </div>
    </AppShell>
  );
}

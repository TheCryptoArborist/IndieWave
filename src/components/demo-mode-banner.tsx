import { RadioTower } from "lucide-react";

export function DemoModeBanner() {
  return (
    <div className="rounded-lg border border-vibe-blue/20 bg-vibe-blue/10 px-4 py-3 text-sm text-vibe-cyan">
      <div className="flex items-start gap-3">
        <RadioTower className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Demo mode is active. Wallet buttons are wired for Sui localnet/testnet, while the investor walkthrough uses simulated VIBE balances and mock Sui transaction digests.
        </p>
      </div>
    </div>
  );
}

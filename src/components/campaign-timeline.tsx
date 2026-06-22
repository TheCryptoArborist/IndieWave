import { CheckCircle2, CircleDot, LockKeyhole, PauseCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import type { CampaignStatus } from "@/lib/types";

const orderedStates: CampaignStatus[] = ["Created", "Funded", "Accepted", "ProofSubmitted", "Approved", "Paid"];

export function CampaignTimeline({ status }: { status: CampaignStatus }) {
  const currentIndex = orderedStates.indexOf(status);
  const isFinalException = status === "Refunded" || status === "Disputed" || status === "Cancelled";

  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">Escrow state</h2>
        {isFinalException ? (
          <span className="inline-flex items-center gap-2 text-xs text-amber-200">
            <PauseCircle className="h-4 w-4" />
            Exception path
          </span>
        ) : null}
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-6">
        {orderedStates.map((state, index) => {
          const complete = currentIndex >= index || status === "Paid";
          const active = status === state;
          return (
            <div
              key={state}
              className={cn(
                "rounded-md border p-3",
                complete ? "border-vibe-blue/30 bg-vibe-blue/10" : "border-white/10 bg-black/20",
                active && "border-vibe-purple/60 bg-vibe-purple/15 shadow-purpleGlow"
              )}
            >
              <div className="flex items-center gap-2 text-sm font-medium text-white">
                {complete ? <CheckCircle2 className="h-4 w-4 text-vibe-cyan" /> : <CircleDot className="h-4 w-4 text-slate-500" />}
                {state}
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                {state === "Funded" ? "VIBE locked in campaign object." : state === "Paid" ? "DJ payout and treasury fee routed." : "State transition emits an event."}
              </p>
            </div>
          );
        })}
      </div>
      {isFinalException ? (
        <div className="mt-4 flex items-start gap-3 rounded-md border border-amber-400/20 bg-amber-400/10 p-3 text-sm leading-6 text-amber-100">
          <LockKeyhole className="mt-1 h-4 w-4 shrink-0" />
          This campaign is on a guarded path. MVP logic prevents payout after refund, cancellation, or dispute finalization.
        </div>
      ) : null}
    </div>
  );
}

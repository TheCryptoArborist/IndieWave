import { cn } from "@/lib/cn";
import type { CampaignStatus } from "@/lib/types";

const toneByStatus: Record<CampaignStatus, string> = {
  Created: "border-slate-500/40 bg-slate-500/10 text-slate-200",
  Funded: "border-vibe-blue/40 bg-vibe-blue/10 text-vibe-cyan",
  Accepted: "border-indigo-400/40 bg-indigo-500/10 text-indigo-200",
  ProofSubmitted: "border-vibe-purple/40 bg-vibe-purple/10 text-purple-100",
  Approved: "border-emerald-400/40 bg-emerald-400/10 text-emerald-200",
  Paid: "border-teal-400/40 bg-teal-400/10 text-teal-200",
  Refunded: "border-amber-400/40 bg-amber-400/10 text-amber-200",
  Disputed: "border-rose-400/40 bg-rose-400/10 text-rose-200",
  Cancelled: "border-zinc-400/40 bg-zinc-400/10 text-zinc-200"
};

export function StatusBadge({ status, className }: { status: CampaignStatus; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium", toneByStatus[status], className)}>
      {status}
    </span>
  );
}

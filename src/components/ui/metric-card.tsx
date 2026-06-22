import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function MetricCard({
  label,
  value,
  detail,
  icon,
  className
}: {
  label: string;
  value: string;
  detail?: string;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-lg border border-white/10 bg-white/[0.045] p-5 shadow-glow", className)}>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-slate-400">{label}</p>
        {icon ? <div className="text-vibe-cyan">{icon}</div> : null}
      </div>
      <p className="mt-3 text-2xl font-semibold tracking-normal text-white">{value}</p>
      {detail ? <p className="mt-2 text-xs leading-5 text-slate-500">{detail}</p> : null}
    </div>
  );
}

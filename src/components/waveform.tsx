import { cn } from "@/lib/cn";

const bars = [30, 54, 38, 72, 44, 90, 64, 42, 76, 50, 84, 46, 66, 36, 58, 40, 80, 52, 68, 34];

export function Waveform({ className }: { className?: string }) {
  return (
    <div className={cn("flex h-16 items-center gap-1", className)} aria-hidden="true">
      {bars.map((height, index) => (
        <span
          key={`${height}-${index}`}
          className="w-1 rounded-full bg-gradient-to-t from-vibe-purple via-vibe-blue to-vibe-cyan opacity-80 shadow-glow"
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  );
}

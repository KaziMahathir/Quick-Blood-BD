import { cn } from "@/lib/cn";

interface ProgressBarProps {
  /** 0–1 */
  value: number;
  label: string;
  tone?: "brand" | "night" | "muted";
  className?: string;
}

const tracks = { brand: "bg-subtle", night: "bg-night-line", muted: "bg-night-line" };
const fills = { brand: "bg-brand", night: "bg-night-accent", muted: "bg-night-muted" };

export function ProgressBar({ value, label, tone = "brand", className }: ProgressBarProps) {
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 1000) / 10;
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      className={cn("h-2 overflow-hidden rounded-full", tracks[tone], className)}
    >
      <div className={cn("h-full rounded-full transition-[width] duration-500", fills[tone])} style={{ width: `${pct}%` }} />
    </div>
  );
}

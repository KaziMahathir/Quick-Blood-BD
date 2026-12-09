import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ChipTone = "urgent" | "ok" | "pending" | "neutral" | "night";

const tones: Record<ChipTone, string> = {
  urgent: "bg-brand-soft text-brand-strong",
  ok: "bg-success-soft text-success",
  pending: "bg-pending-soft text-pending",
  neutral: "bg-subtle text-ink",
  night: "bg-night-tint text-night-accent",
};

export const chipBase =
  "inline-flex items-center gap-1.5 rounded-full px-3 text-xs leading-4 font-semibold whitespace-nowrap";

export function chipClasses(tone: ChipTone): string {
  return cn(chipBase, "h-7", tones[tone]);
}

interface ChipProps {
  tone?: ChipTone;
  /** Leading status dot. */
  dot?: boolean;
  className?: string;
  children: ReactNode;
}

export function Chip({ tone = "neutral", dot = false, className, children }: ChipProps) {
  return (
    <span className={cn(chipClasses(tone), className)}>
      {dot && <span aria-hidden="true" className="size-2 rounded-full bg-current" />}
      {children}
    </span>
  );
}

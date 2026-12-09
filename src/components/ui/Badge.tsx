import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** QBBD v3 "Badge": pill with a 16px icon. Green = eligible, Neutral = verified, Blood = blood group. */
export type BadgeTone = "green" | "neutral" | "blood";

const tones: Record<BadgeTone, { box: string; text: string; icon: string }> = {
  green: { box: "bg-forest-soft", text: "text-forest", icon: "/ui/check.svg" },
  neutral: { box: "border border-line bg-white", text: "text-ink-2", icon: "/ui/shield.svg" },
  blood: { box: "bg-blush", text: "text-brand", icon: "/ui/drop.svg" },
};

interface BadgeProps {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}

export function Badge({ tone = "green", className, children }: BadgeProps) {
  const t = tones[tone];
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1 rounded-full py-1 pr-3 pl-2", t.box, className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={t.icon} alt="" width={16} height={16} className="shrink-0" />
      <span className={cn("text-sm leading-5 font-medium whitespace-nowrap", t.text)}>{children}</span>
    </span>
  );
}

/** "B-" → "B−" (true minus sign, as in the design). */
export const displayGroup = (group: string) => group.replace("-", "−");

export function GroupBadge({ group, className }: { group: string; className?: string }) {
  return (
    <Badge tone="blood" className={className}>
      <span className="sr-only">Blood group </span>
      {displayGroup(group)}
    </Badge>
  );
}

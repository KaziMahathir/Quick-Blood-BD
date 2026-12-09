import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface CalloutProps {
  /** `tip` is the rose safety reminder; `notice` the amber warning. */
  tone?: "tip" | "notice";
  className?: string;
  children: ReactNode;
}

export function Callout({ tone = "tip", className, children }: CalloutProps) {
  return (
    <div
      className={cn(
        "flex gap-3 rounded-2xl px-4 py-3.5 text-sm leading-5 font-medium",
        tone === "tip" ? "bg-brand-soft text-ink" : "bg-pending-soft text-pending-ink",
        className,
      )}
    >
      {children}
    </div>
  );
}

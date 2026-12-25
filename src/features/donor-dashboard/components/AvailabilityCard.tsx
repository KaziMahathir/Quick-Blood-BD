"use client";

import { useOptimistic, useState, useTransition } from "react";

import { Switch } from "@/components/ui/Switch";
import { setAvailabilityAction } from "../actions/set-availability.action";

interface AvailabilityCardProps {
  available: boolean;
  summary: string;
}

/** Donor-controlled on/off switch. Optimistic, then confirmed by the server. */
export function AvailabilityCard({ available, summary }: AvailabilityCardProps) {
  const [optimistic, setOptimistic] = useOptimistic(available);
  const [failed, setFailed] = useState(false);
  const [pending, startTransition] = useTransition();

  const toggle = (next: boolean) =>
    startTransition(async () => {
      setOptimistic(next);
      setFailed(false);
      try {
        setFailed(!(await setAvailabilityAction(next)).ok);
      } catch {
        setFailed(true);
      }
    });

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-[#f8f6f8] p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold" aria-live="polite">
          {optimistic ? "Available for donation" : "Availability paused"}
        </span>
        <Switch checked={optimistic} disabled={pending} onChange={toggle} label="Available for donation" />
      </div>
      <p className="mt-1 text-xs text-slate-600">{pending ? "Saving…" : summary}</p>
      {failed && <p role="alert" className="mt-2 text-xs text-red-700">Couldn’t save availability. Try again.</p>}
    </div>
  );
}

"use client";

import { useOptimistic, useTransition } from "react";
import { Card } from "@/components/ui/Card";
import { Switch } from "@/components/ui/Switch";
import { setAvailabilityAction } from "../actions/set-availability.action";

interface AvailabilityCardProps {
  available: boolean;
  summary: string;
}

/** Donor-controlled on/off switch. Optimistic, then confirmed by the server. */
export function AvailabilityCard({ available, summary }: AvailabilityCardProps) {
  const [optimistic, setOptimistic] = useOptimistic(available);
  const [, startTransition] = useTransition();

  const toggle = (next: boolean) =>
    startTransition(async () => {
      setOptimistic(next);
      await setAvailabilityAction(next);
    });

  return (
    <Card className="flex flex-col gap-3">
      <span className="type-eyebrow">Availability</span>
      <div className="flex items-center justify-between gap-3">
        <span className="type-h3" aria-live="polite">
          {optimistic ? "Available" : "Paused by you"}
        </span>
        <Switch checked={optimistic} onChange={toggle} label="Available for requests" />
      </div>
      <span className="type-cap">{summary}</span>
    </Card>
  );
}

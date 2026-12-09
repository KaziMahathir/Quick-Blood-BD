"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { closeRequestAction } from "../actions/close-request.action";

/** "Mark as fulfilled" / "Cancel request" — shown only to the person who posted. */
export function OwnerRequestActions({ code }: { code: string }) {
  const [pending, startTransition] = useTransition();
  const [confirmingCancel, setConfirmingCancel] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const close = (outcome: "fulfilled" | "cancelled") =>
    startTransition(async () => {
      const result = await closeRequestAction(code, outcome);
      if (!result.ok) setError(result.message ?? "Something went wrong. Try again.");
    });

  if (confirmingCancel) {
    return (
      <div className="mt-2 flex flex-col gap-2 rounded-2xl border border-line bg-raised p-4">
        <p className="type-small">Cancel this request? Donors will stop getting alerts.</p>
        <div className="flex gap-2">
          <Button variant="primary" disabled={pending} onClick={() => close("cancelled")}>
            {pending ? "Cancelling…" : "Yes, cancel"}
          </Button>
          <Button variant="secondary" disabled={pending} onClick={() => setConfirmingCancel(false)}>
            Keep it open
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-2 flex flex-col gap-2">
      <div className="flex gap-2">
        <Button variant="secondary" disabled={pending} onClick={() => close("fulfilled")}>
          {pending ? "Saving…" : "Mark as fulfilled"}
        </Button>
        <Button variant="ghost" disabled={pending} onClick={() => setConfirmingCancel(true)}>
          Cancel request
        </Button>
      </div>
      {error && (
        <p role="alert" className="type-small text-brand-strong">
          {error}
        </p>
      )}
    </div>
  );
}

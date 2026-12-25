"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { confirmDonationAction } from "../actions/confirm-donation.action";

export function ConfirmDonationButton({ code }: { code: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  function confirm() {
    startTransition(async () => {
      try {
        const result = await confirmDonationAction(code);
        setMessage(result.message);
        if (result.ok) router.refresh();
      } catch {
        setMessage("Could not save your response. Please try again.");
      }
    });
  }

  return (
    <div>
      <button type="button" disabled={pending || message.startsWith("You confirmed")}
        onClick={confirm}
        className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#A61B23] px-5 text-sm font-semibold text-white hover:bg-[#8A141B] disabled:opacity-60">
        {pending ? "Confirming…" : message.startsWith("You confirmed") ? "Confirmed" : "I can donate"}
      </button>
      {message && <p role="status" className="mt-2 text-sm text-slate-700">{message}</p>}
    </div>
  );
}

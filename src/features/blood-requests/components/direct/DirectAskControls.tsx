"use client";

import { useState, useTransition } from "react";
import { cn } from "@/lib/cn";
import { askMoreDonorsAction, simulateDonorReplyAction } from "../../actions/donor-ask.actions";
import { closeRequestAction } from "../../actions/close-request.action";

/** Shared look; size, padding and colour come from `small` / `tones` so no utility is set twice. */
const btn = "inline-flex items-center justify-center gap-2 rounded-sm font-semibold whitespace-nowrap transition-colors disabled:opacity-60";
/** Small buttons for inline confirm rows. */
const small = {
  ink: "h-10 px-4 text-sm leading-5 bg-ink text-white hover:bg-black",
  line: "h-10 px-4 text-sm leading-5 border border-ink-4 bg-white text-ink hover:border-ink",
};
const tones = {
  ink: "h-12 w-full px-6 text-base leading-6 bg-ink text-white hover:bg-black",
  line: "h-12 w-full px-6 text-base leading-6 border border-ink-4 bg-white text-ink hover:border-ink",
  red: "h-14 w-full px-6 text-base leading-6 bg-brand text-white hover:bg-brand-strong",
};

function useServerCall() {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const run = (call: () => Promise<{ ok: boolean; message?: string }>) =>
    start(async () => {
      setError(null);
      const result = await call();
      if (!result.ok) setError(result.message ?? "Something went wrong. Try again.");
    });
  return { pending, error, run };
}

function ErrorLine({ error }: { error: string | null }) {
  return error ? (
    <p role="alert" className="text-sm leading-5 text-brand">
      {error}
    </p>
  ) : null;
}

/** "Ask both" / "Ask 3 donors at once" / a single "Ask to donate". */
export function AskMoreButton({
  code,
  donorIds,
  label,
  tone = "line",
  arrow = false,
  className,
}: {
  code: string;
  donorIds: string[];
  label: string;
  tone?: keyof typeof tones;
  arrow?: boolean;
  className?: string;
}) {
  const { pending, error, run } = useServerCall();
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <button type="button" disabled={pending} onClick={() => run(() => askMoreDonorsAction(code, donorIds))} className={cn(btn, tones[tone])}>
        {pending ? "Asking…" : label}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {!pending && arrow && <img src={tone === "line" ? "/ui/arrow-ink.svg" : "/ui/arrow-white.svg"} alt="" width={20} height={20} />}
      </button>
      <ErrorLine error={error} />
    </div>
  );
}

/** "Mark blood received": closes the request as fulfilled, which hides the donor's number again. */
export function MarkReceivedButton({ code }: { code: string }) {
  const { pending, error, run } = useServerCall();
  return (
    <>
      <button type="button" disabled={pending} onClick={() => run(() => closeRequestAction(code, "fulfilled"))} className={cn(btn, tones.ink)}>
        {pending ? "Saving…" : "Mark blood received"}
      </button>
      <ErrorLine error={error} />
    </>
  );
}

/** "Cancel this request" text link with a confirm step. */
export function CancelRequestLink({ code }: { code: string }) {
  const [confirming, setConfirming] = useState(false);
  const { pending, error, run } = useServerCall();
  if (!confirming) {
    return (
      <button type="button" onClick={() => setConfirming(true)} className="self-start text-sm leading-5 font-medium text-ink-muted hover:text-ink hover:underline">
        Cancel this request
      </button>
    );
  }
  return (
    <div className="flex flex-col gap-3 rounded-md border border-line bg-white p-4">
      <p className="text-sm leading-5 text-ink-2">Cancel this request? Donors you asked will be told it’s no longer needed.</p>
      <div className="flex gap-2">
        <button type="button" disabled={pending} onClick={() => run(() => closeRequestAction(code, "cancelled"))} className={cn(btn, small.ink)}>
          {pending ? "Cancelling…" : "Yes, cancel"}
        </button>
        <button type="button" disabled={pending} onClick={() => setConfirming(false)} className={cn(btn, small.line)}>
          Keep it open
        </button>
      </div>
      <ErrorLine error={error} />
    </div>
  );
}

/** Copies the public request link; falls back to the native share sheet on phones. */
export function ShareLinkButton({ url, text }: { url: string; text: string }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ url, text });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* user dismissed the share sheet */
    }
  };
  return (
    <button type="button" onClick={share} className="flex items-center gap-2 self-start text-sm leading-5 font-medium text-ink-2 hover:text-ink">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/ui/share.svg" alt="" width={20} height={20} />
      <span aria-live="polite">{copied ? "Link copied" : "Share request link"}</span>
    </button>
  );
}

/**
 * Development only: answer as the donor so the waiting → accepted / declined screens can be tried
 * before SMS and the donor app exist. The server action refuses in production too.
 */
export function DevReplySimulator({ code, donorId, firstName }: { code: string; donorId: string; firstName: string }) {
  const { pending, error, run } = useServerCall();
  if (process.env.NODE_ENV === "production") return null;
  return (
    <div className="flex flex-col gap-2 rounded-md border border-dashed border-pending-line bg-pending-soft p-4">
      <p className="text-xs leading-4 font-semibold tracking-[1px] text-pending-ink uppercase">Dev only · reply as {firstName}</p>
      <div className="flex gap-2">
        <button type="button" disabled={pending} onClick={() => run(() => simulateDonorReplyAction(code, donorId, true))} className={cn(btn, small.ink, "flex-1")}>
          Accept
        </button>
        <button type="button" disabled={pending} onClick={() => run(() => simulateDonorReplyAction(code, donorId, false))} className={cn(btn, small.line, "flex-1")}>
          Can’t donate
        </button>
      </div>
      <ErrorLine error={error} />
    </div>
  );
}

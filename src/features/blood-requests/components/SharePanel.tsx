"use client";

import { useState } from "react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";

interface SharePanelProps {
  url: string;
  /** Text that goes with the link; never includes a phone number. */
  message: string;
}

export function SharePanel({ url, message }: SharePanelProps) {
  const [copied, setCopied] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied("copied");
    } catch {
      setCopied("failed");
    }
  };

  const facebook = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${message} ${url}`)}`;
  const shareButton = buttonClasses({ variant: "secondary" }) + " !px-0";

  return (
    <section aria-label="Share request" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
      <h2 className="text-base font-bold">Share this request</h2>
      <p className="mt-1 text-sm text-slate-600">Send the link to someone who can help.</p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <a href={facebook} target="_blank" rel="noopener noreferrer" className={shareButton}>
          Facebook
        </a>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={shareButton}>
          WhatsApp
        </a>
        <Button variant="secondary" className="!px-0" onClick={copy}>
          Copy link
        </Button>
      </div>
      <div aria-live="polite" className="flex justify-center">
        {copied === "copied" && <Chip tone="ok">✓ Link copied</Chip>}
        {copied === "failed" && <span className="type-cap">Copy failed. The link is {url}</span>}
      </div>
    </section>
  );
}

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
    <div className="flex flex-col gap-3 rounded-[24px] border border-line bg-raised p-5 shadow-raised sm:p-7">
      <p className="type-h3">Share to reach more people</p>
      <p className="type-small text-ink-muted">The link shows the details, never your phone number.</p>
      <div className="grid grid-cols-3 gap-2">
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
    </div>
  );
}

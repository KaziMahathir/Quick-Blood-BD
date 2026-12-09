"use client";

import { useId, useState } from "react";
import type { Faq } from "../data/help-content";

/** One-open-at-a-time FAQ list; the first answer starts open, as in the prototype. */
export function FaqAccordion({ faqs }: { faqs: readonly Faq[] }) {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <div className="flex flex-col gap-2.5">
      {faqs.map((faq, index) => {
        const expanded = open === index;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <div key={faq.question} className="rounded-[20px] border border-line bg-raised shadow-card">
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? -1 : index)}
                className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-base leading-6 font-semibold text-ink"
              >
                <span>{faq.question}</span>
                <span aria-hidden="true" className="text-[22px] leading-[22px] font-semibold text-brand-strong">
                  {expanded ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div id={panelId} hidden={!expanded} className="px-5 pb-[18px] text-ink-muted">
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}

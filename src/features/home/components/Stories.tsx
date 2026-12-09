"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { routes } from "@/config/site";
import { cn } from "@/lib/cn";

type Kind = "family" | "donor" | "bank";

const FILTERS: Array<{ value: Kind | "all"; label: string }> = [
  { value: "all", label: "All stories" },
  { value: "family", label: "Patient families" },
  { value: "donor", label: "Donors" },
  { value: "bank", label: "Blood banks" },
];

const STORIES: Array<{ kind: Kind; tag: string; who: string; title: string; quote: string; photo: string }> = [
  {
    kind: "family",
    tag: "Patient family",
    who: "Rafi · Dhaka",
    title: "Found a B− donor in 40 minutes",
    quote: "“I stopped calling numbers from Facebook. One donor said yes and we met at the ward.”",
    photo: "/home/story-family.jpg",
  },
  {
    kind: "donor",
    tag: "Donor",
    who: "Nadia · Dhaka",
    title: "Donated 3 times this year",
    quote: "“I only get alerts I can actually answer. Nobody has my number unless I say yes.”",
    photo: "/home/story-donor.jpg",
  },
  {
    kind: "bank",
    tag: "Blood bank",
    who: "Hasan · Rajshahi",
    title: "Second bag through a blood bank",
    quote: "“No donor was nearby, so it showed us the licensed bank. We didn't waste the night.”",
    photo: "/home/story-bank.jpg",
  },
];

export function Stories() {
  const [filter, setFilter] = useState<Kind | "all">("all");
  const shown = STORIES.filter((story) => filter === "all" || story.kind === filter);

  return (
    <section aria-labelledby="stories" className="bg-white">
      <Container className="flex flex-col items-center gap-10 py-20 lg:py-[120px]">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-xs leading-4 font-semibold tracking-[0.08em] text-brand">STORIES</p>
          <h2 id="stories" className="max-w-[760px] font-display text-4xl leading-[44px] font-semibold tracking-[-0.02em] text-ink lg:text-5xl lg:leading-[52px]">
            Every request is a family, not a ticket
          </h2>
          <p className="text-lg text-ink-muted">Real moments from families and donors who found each other through Quick Blood.</p>
        </div>
        <div role="group" aria-label="Filter stories" className="flex flex-wrap justify-center gap-2">
          {FILTERS.map((chip) => (
            <button
              key={chip.value}
              type="button"
              aria-pressed={filter === chip.value}
              onClick={() => setFilter(chip.value)}
              className={cn(
                "flex h-10 items-center rounded-sm px-4 text-sm font-semibold",
                filter === chip.value ? "bg-brand text-white" : "bg-subtle text-ink hover:bg-line",
              )}
            >
              {chip.label}
            </button>
          ))}
        </div>
        <div className="h-px w-full bg-line" />
        <ul className="grid w-full gap-6 md:grid-cols-3">
          {shown.map((story) => (
            <li key={story.title} className="flex flex-col rounded-xl border border-line bg-white p-3 shadow-[0_2px_4px_rgba(23,33,41,0.04)]">
              <div className="relative h-60 overflow-hidden rounded-sm">
                <Image src={story.photo} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-4 px-2 pt-5 pb-2">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-brand-soft px-2 py-1 text-xs font-semibold text-brand">{story.tag}</span>
                  <span className="text-sm leading-4 text-ink-muted">{story.who}</span>
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  <h3 className="font-display text-xl leading-7 font-semibold tracking-[-0.01em] text-ink">{story.title}</h3>
                  <p className="text-base leading-6 text-ink-muted">{story.quote}</p>
                </div>
                <div className="h-px w-full bg-[#eef1f3]" />
                <Link href={routes.about} className="flex items-center gap-2 font-semibold hover:underline">
                  <span className="text-sm text-ink">Read story</span>
                  <span className="text-base text-brand" aria-hidden="true">
                    →
                  </span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

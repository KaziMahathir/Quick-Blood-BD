"use client";

import { useState } from "react";
import Link from "next/link";
import { routes } from "@/config/site";

const BLOOD_GROUP_STATS = [
  {
    id: "b-pos",
    label: "B+",
    percentage: 34,
    displayPercent: "34%",
    colorClass: "bg-[#A61B23]",
    note: "Most common in Bangladesh",
    detail: "B+ is the most common blood group in Bangladesh (34%), meaning both high supply and high hospital demand.",
  },
  {
    id: "o-pos",
    label: "O+",
    percentage: 31,
    displayPercent: "31%",
    colorClass: "bg-[#15803D]",
    detail: "O+ is vital for emergency trauma and surgery across Dhaka and divisional hospitals.",
  },
  {
    id: "a-pos",
    label: "A+",
    percentage: 23,
    displayPercent: "23%",
    colorClass: "bg-[#1E3A8A]",
    detail: "A+ accounts for roughly 23% of Bangladeshi donors and is frequently needed for planned procedures.",
  },
  {
    id: "ab-pos",
    label: "AB+",
    percentage: 8,
    displayPercent: "8%",
    colorClass: "bg-[#4338CA]",
    detail: "AB+ recipients are universal red-cell recipients, while AB+ plasma is universally compatible.",
  },
  {
    id: "rh-neg",
    label: "Rh−",
    percentage: 4,
    displayPercent: "~4%",
    colorClass: "bg-[#5B21B6]",
    note: "Rare · Hardest to find",
    detail: "All Rh-negative groups combined (O−, B−, A−, AB−) make up only ~4% of Bangladesh — making registered negative donors lifesavers.",
  },
];

export function BloodGroupShare() {
  const [activeId, setActiveId] = useState<string>("rh-neg");
  const activeStat =
    BLOOD_GROUP_STATS.find((item) => item.id === activeId) ?? BLOOD_GROUP_STATS[0]!;

  return (
    <section
      aria-labelledby="blood-stats-heading"
      className="bg-[#161B26] text-white py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top Two-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold tracking-[0.14em] text-slate-400 uppercase">
              BLOOD DISTRIBUTION IN BANGLADESH
            </p>
            <h2
              id="blood-stats-heading"
              className="font-display mt-2.5 text-3xl sm:text-4xl font-semibold tracking-[-0.015em] text-white leading-[1.16]"
            >
              Why rare blood groups need you
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pl-6">
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl tracking-[0.01em]">
              In Bangladesh, fewer than 4 in 100 people carry Rh-negative blood (O−, B−, A−, AB−).
              When an emergency strikes at night, finding a verified donor nearby can save hours.
            </p>
            <div className="mt-6">
              <Link
                href={routes.donate}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-slate-950 bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
              >
                Register your blood group
              </Link>
            </div>
          </div>
        </div>

        {/* Interactive Proportional Distribution Bar */}
        <div className="mt-12">
          <div
            role="tablist"
            aria-label="Blood group distribution in Bangladesh"
            className="flex w-full rounded-xl overflow-hidden border border-white/10"
          >
            {BLOOD_GROUP_STATS.map((segment) => {
              const isSelected = segment.id === activeId;
              const isRare = segment.id === "rh-neg";
              return (
                <button
                  key={segment.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(segment.id)}
                  style={{ flexGrow: segment.percentage, flexBasis: "0%" }}
                  className={`${segment.colorClass} ${
                    isRare ? "min-w-[60px] sm:min-w-[96px]" : "min-w-[54px] sm:min-w-[72px]"
                  } h-12 sm:h-14 px-2.5 sm:px-3.5 text-left flex items-center justify-between transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${
                    isSelected ? "opacity-100 ring-2 ring-inset ring-white/75" : "opacity-85 hover:opacity-100"
                  }`}
                >
                  <span className="font-display font-bold text-xs sm:text-sm text-white whitespace-nowrap">
                    {segment.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Aligned Percentage Row */}
          <div className="mt-3 flex w-full">
            {BLOOD_GROUP_STATS.map((segment) => {
              const isSelected = segment.id === activeId;
              const isRare = segment.id === "rh-neg";
              return (
                <div
                  key={`${segment.id}-pct`}
                  style={{ flexGrow: segment.percentage, flexBasis: "0%" }}
                  className={`${
                    isRare ? "min-w-[60px] sm:min-w-[96px]" : "min-w-[54px] sm:min-w-[72px]"
                  } pr-2`}
                >
                  <p
                    className={`font-mono text-xs sm:text-sm font-semibold tabular-nums ${
                      isRare ? "text-[#F87171]" : isSelected ? "text-white" : "text-slate-200"
                    }`}
                  >
                    {segment.displayPercent}
                  </p>
                  {segment.note && (
                    <p className="text-[11px] text-slate-400 mt-0.5 leading-snug hidden sm:block">
                      {segment.note}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Detail Readout */}
          <div className="mt-6 rounded-xl bg-white/[0.05] border border-white/10 px-4 py-3.5 text-xs sm:text-sm text-slate-200 flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="text-white">{activeStat.label} ({activeStat.displayPercent}):</strong>{" "}
              {activeStat.detail}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

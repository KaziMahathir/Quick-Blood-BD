"use client";

import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import {
  BANGLADESH_DIVISIONS,
  BANGLADESH_VIEWBOX,
  type BangladeshDivisionShape,
} from "../data/bangladesh-map-paths";

const PHASES = [
  {
    id: "phase-1",
    title: "Phase 1 · Dhaka Metro (Live now)",
    description:
      "Every major hospital corridor covered — Dhaka Medical, PG Hospital, Evercare, Square, United, Apollo, and Uttara.",
    stats: "1,200+ active donors · 18 min avg response",
    regions: ["Dhaka"],
  },
  {
    id: "phase-2",
    title: "Phase 2 · Divisional Cities",
    description:
      "Expanding verified university blood clubs and volunteer networks across Chattogram, Sylhet, and Rajshahi.",
    stats: "Chattogram, Sylhet & Rajshahi · Onboarding",
    regions: ["Chattogram", "Sylhet", "Rajshahi"],
  },
  {
    id: "phase-3",
    title: "Phase 3 · All 64 Districts",
    description:
      "Connecting district Sadar hospitals and local donor circles across Khulna, Barishal, Rangpur, and Mymensingh.",
    stats: "Nationwide coverage · Community led",
    regions: ["Khulna", "Barishal", "Rangpur", "Mymensingh"],
  },
];

function phaseIdForDivision(divisionId: BangladeshDivisionShape["id"]): string {
  if (divisionId === "Dhaka") return "phase-1";
  if (divisionId === "Chattogram" || divisionId === "Sylhet" || divisionId === "Rajshahi") {
    return "phase-2";
  }
  return "phase-3";
}

export function CoverageMap() {
  const [selectedPhaseId, setSelectedPhaseId] = useState<string>("phase-1");
  const activePhase = PHASES.find((phase) => phase.id === selectedPhaseId) ?? PHASES[0]!;

  const isRegionHighlighted = (regionName: string) =>
    activePhase.regions.includes(regionName);

  return (
    <section
      aria-labelledby="coverage-heading"
      className="bg-white py-16 sm:py-24 border-t border-slate-100"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Phases Copy */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold tracking-[0.14em] text-[#A61B23] uppercase">
              WHERE WE OPERATE
            </p>
            <h2
              id="coverage-heading"
              className="font-display mt-2.5 text-3xl sm:text-4xl font-semibold tracking-[-0.015em] text-slate-950 leading-[1.16]"
            >
              Starting in Dhaka, expanding nationwide
            </h2>

            <div className="mt-8 space-y-3" role="radiogroup" aria-label="Coverage rollout phases">
              {PHASES.map((phase) => {
                const isSelected = phase.id === selectedPhaseId;
                const isPhase1 = phase.id === "phase-1";

                return (
                  <button
                    key={phase.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedPhaseId(phase.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A61B23] ${
                      isSelected
                        ? "bg-[#FBF8F8] border-[#E8C5C8] shadow-xs"
                        : "bg-white border-transparent hover:bg-slate-50 hover:border-slate-200"
                    }`}
                  >
                    <span className="mt-0.5 shrink-0">
                      {isPhase1 ? (
                        <CheckCircle2 className="w-5 h-5 text-[#A61B23]" aria-hidden="true" />
                      ) : (
                        <Circle
                          className={`w-5 h-5 ${
                            isSelected ? "text-[#A61B23]" : "text-slate-300"
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-[15px] font-bold text-slate-950">
                        {phase.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                        {phase.description}
                      </p>
                      {isSelected && (
                        <p className="mt-2 text-xs font-medium text-[#A61B23]">{phase.stats}</p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: High-Resolution Vector Bangladesh Map */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="w-full max-w-[560px]">
              <svg
                viewBox={BANGLADESH_VIEWBOX}
                className="w-full h-auto max-h-[620px] drop-shadow-[0_12px_28px_rgba(15,23,42,0.06)] select-none"
                role="img"
                aria-label="High-resolution map of Bangladesh showing Dhaka Division live first and all eight divisions"
              >
                <defs>
                  <filter id="dhaka-pin-shadow" x="-30%" y="-30%" width="160%" height="170%">
                    <feDropShadow
                      dx="0"
                      dy="4"
                      stdDeviation="4"
                      floodColor="#0F172A"
                      floodOpacity="0.18"
                    />
                  </filter>
                </defs>

                {/* All 8 Bangladesh Division Polygons */}
                <g stroke="#FFFFFF" strokeWidth="1.05" strokeLinejoin="round" strokeLinecap="round">
                  {BANGLADESH_DIVISIONS.map((division) => {
                    const isDhaka = division.id === "Dhaka";
                    const highlighted = isRegionHighlighted(division.id);

                    const fillColor = isDhaka
                      ? "#F7CDD4"
                      : highlighted
                        ? "#F2D7DC"
                        : "#EEF1F4";

                    return (
                      <g
                        key={division.id}
                        onClick={() => setSelectedPhaseId(phaseIdForDivision(division.id))}
                        className="cursor-pointer group"
                      >
                        <title>{division.enName}</title>
                        {division.paths.map((d, idx) => (
                          <path
                            key={`${division.id}-${idx}`}
                            d={d}
                            fill={fillColor}
                            className="transition-colors duration-200 hover:brightness-[0.97]"
                          />
                        ))}
                      </g>
                    );
                  })}
                </g>

                {/* Division Labels */}
                <g className="pointer-events-none select-none font-sans">
                  {BANGLADESH_DIVISIONS.filter((d) => d.id !== "Dhaka").map((division) => {
                    const highlighted = isRegionHighlighted(division.id);
                    return (
                      <text
                        key={`label-${division.id}`}
                        x={division.labelX}
                        y={division.labelY}
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="600"
                        fill={highlighted ? "#9F1239" : "#64748B"}
                      >
                        {division.id}
                      </text>
                    );
                  })}
                </g>

                {/* Dhaka Live Pin */}
                <g filter="url(#dhaka-pin-shadow)" className="pointer-events-none">
                  <rect
                    x="182"
                    y="305"
                    width="136"
                    height="30"
                    rx="15"
                    fill="#A61B23"
                  />
                  <circle cx="198" cy="320" r="4" fill="#FFFFFF" />
                  <text
                    x="255"
                    y="324"
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="600"
                    fill="#FFFFFF"
                  >
                    Dhaka · live first
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { CheckCircle2, Circle, MapPin } from 'lucide-react';
import { HOMEPAGE_COPY, type Language } from '../data/copy';
import {
  BANGLADESH_DIVISIONS,
  BANGLADESH_VIEWBOX,
  type BangladeshDivisionShape,
} from '../data/bangladeshMapPaths';

interface CoverageMapSectionProps {
  language: Language;
}

function phaseIdForDivision(divisionId: BangladeshDivisionShape['id']): string {
  if (divisionId === 'Dhaka') return 'phase-1';
  if (divisionId === 'Chattogram' || divisionId === 'Sylhet' || divisionId === 'Rajshahi') {
    return 'phase-2';
  }
  return 'phase-3';
}

export function CoverageMapSection({ language }: CoverageMapSectionProps) {
  const [selectedPhaseId, setSelectedPhaseId] = useState<string>('phase-1');
  const t = HOMEPAGE_COPY[language].coverage;

  const activePhase =
    t.phases.find((phase) => phase.id === selectedPhaseId) ?? t.phases[0]!;

  const isRegionHighlighted = (regionName: string) =>
    activePhase.regions.includes(regionName);

  const dhakaBadgeLabel = language === 'bn' ? 'ঢাকা · এখনই সক্রিয়' : 'Dhaka · live first';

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
              {t.eyebrow}
            </p>
            <h2
              id="coverage-heading"
              className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-[-0.015em] text-slate-950 leading-[1.16]"
            >
              {t.headline}
            </h2>

            <div className="mt-8 space-y-3" role="radiogroup" aria-label="Coverage rollout phases">
              {t.phases.map((phase) => {
                const isSelected = phase.id === selectedPhaseId;
                const isPhase1 = phase.id === 'phase-1';

                return (
                  <button
                    key={phase.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedPhaseId(phase.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A61B23] ${
                      isSelected
                        ? 'bg-[#FBF8F8] border-[#E8C5C8] shadow-xs'
                        : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-200'
                    }`}
                  >
                    <span className="mt-0.5 shrink-0">
                      {isPhase1 ? (
                        <CheckCircle2 className="w-5 h-5 text-[#A61B23]" aria-hidden="true" />
                      ) : (
                        <Circle
                          className={`w-5 h-5 ${
                            isSelected ? 'text-[#A61B23]' : 'text-slate-300'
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

          {/* Right Column: Large High-Resolution Vector Bangladesh Map */}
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

                {/* All 8 Exact Bangladesh Division Polygons */}
                <g stroke="#FFFFFF" strokeWidth="1.05" strokeLinejoin="round" strokeLinecap="round">
                  {BANGLADESH_DIVISIONS.map((division) => {
                    const isDhaka = division.id === 'Dhaka';
                    const highlighted = isRegionHighlighted(division.id);

                    const fillColor = isDhaka
                      ? '#F7CDD4'
                      : highlighted
                        ? '#F2D7DC'
                        : '#EEF1F4';

                    return (
                      <g
                        key={division.id}
                        onClick={() => setSelectedPhaseId(phaseIdForDivision(division.id))}
                        className="cursor-pointer group"
                      >
                        <title>
                          {language === 'bn' ? division.bnName : division.enName}
                        </title>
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

                {/* Non-Dhaka Crisp Vector Division Dots & Labels */}
                {BANGLADESH_DIVISIONS.filter((d) => d.id !== 'Dhaka').map((division) => {
                  const highlighted = isRegionHighlighted(division.id);
                  const displayName = language === 'bn' ? division.bnName : division.enName;

                  return (
                    <g
                      key={`label-${division.id}`}
                      onClick={() => setSelectedPhaseId(phaseIdForDivision(division.id))}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={division.labelX}
                        cy={division.labelY}
                        r={highlighted ? 5 : 4}
                        fill={highlighted ? '#B91C1C' : '#475569'}
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />
                      <text
                        x={division.labelX}
                        y={division.labelY - 10}
                        textAnchor="middle"
                        fill={highlighted ? '#0F172A' : '#334155'}
                        fontSize={language === 'bn' ? '13.5' : '13'}
                        fontWeight="600"
                        fontFamily="Poppins, Hind Siliguri, sans-serif"
                        style={{
                          paintOrder: 'stroke',
                          stroke: '#FFFFFF',
                          strokeWidth: 4,
                          strokeLinejoin: 'round',
                        }}
                      >
                        {displayName}
                      </text>
                    </g>
                  );
                })}

                {/* Dhaka Featured Live Marker + High-Contrast Badge */}
                <g
                  onClick={() => setSelectedPhaseId('phase-1')}
                  className="cursor-pointer"
                  filter="url(#dhaka-pin-shadow)"
                >
                  <circle cx={353} cy={325} r="28" fill="#FFFFFF" />
                  <circle cx={353} cy={325} r="23" fill="#B91C1C" />
                  <path
                    d="M343.5 325.5 L350 332 L363 318.5"
                    stroke="#FFFFFF"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />

                  <rect
                    x={353 - 66}
                    y={358}
                    width={132}
                    height={30}
                    rx={15}
                    fill="#111827"
                  />
                  <text
                    x={353}
                    y={377.5}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize={language === 'bn' ? '12.5' : '12.5'}
                    fontWeight="600"
                    fontFamily="Poppins, Hind Siliguri, sans-serif"
                  >
                    {dhakaBadgeLabel}
                  </text>
                </g>
              </svg>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-3 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                  <MapPin className="w-3.5 h-3.5 text-[#A61B23] shrink-0" aria-hidden="true" />
                  <span>{activePhase.title}</span>
                </span>
                <span className="text-slate-500">{t.mapHint}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

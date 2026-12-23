import { useState } from 'react';
import { BLOOD_GROUP_STATS } from '../data/seedData';
import { HOMEPAGE_COPY, type Language } from '../data/copy';

interface BloodStatsSectionProps {
  language: Language;
  onRegisterBloodGroup: () => void;
}

export function BloodStatsSection({
  language,
  onRegisterBloodGroup,
}: BloodStatsSectionProps) {
  const [activeId, setActiveId] = useState<string>(BLOOD_GROUP_STATS[4]!.id);
  const t = HOMEPAGE_COPY[language].bloodStats;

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
              {t.eyebrow}
            </p>
            <h2
              id="blood-stats-heading"
              className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-[-0.015em] text-white leading-[1.16]"
            >
              {t.headline}
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pl-6">
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl tracking-[0.01em]">
              {t.body}
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={onRegisterBloodGroup}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-slate-950 bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#161B26] focus-visible:ring-white"
              >
                {t.cta}
              </button>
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
              const isRare = segment.id === 'rh-neg';
              return (
                <button
                  key={segment.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(segment.id)}
                  style={{ flexGrow: segment.percentage, flexBasis: '0%' }}
                  className={`${segment.colorClass} ${
                    isRare ? 'min-w-[60px] sm:min-w-[96px]' : 'min-w-[54px] sm:min-w-[72px]'
                  } h-12 sm:h-14 px-2.5 sm:px-3.5 text-left flex items-center justify-between transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${
                    isSelected ? 'opacity-100 ring-2 ring-inset ring-white/75' : 'opacity-85 hover:opacity-100'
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
              const isRare = segment.id === 'rh-neg';
              const note =
                segment.id === 'b-pos'
                  ? t.mostCommonNote
                  : isRare
                    ? t.rareNote
                    : undefined;

              return (
                <div
                  key={`${segment.id}-pct`}
                  style={{ flexGrow: segment.percentage, flexBasis: '0%' }}
                  className={`${
                    isRare ? 'min-w-[60px] sm:min-w-[96px]' : 'min-w-[54px] sm:min-w-[72px]'
                  } pr-2`}
                >
                  <p
                    className={`font-mono text-xs sm:text-sm font-semibold tabular-nums ${
                      isRare
                        ? 'text-[#F87171]'
                        : isSelected
                          ? 'text-white'
                          : 'text-slate-200'
                    }`}
                  >
                    {segment.displayPercent}
                  </p>
                  {note && (
                    <p className="text-[11px] text-slate-400 mt-0.5 leading-snug hidden sm:block">
                      {note}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Selected Blood Group Detail Bar */}
          <div className="mt-6 bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div>
              <p className="text-slate-400 text-xs">{t.selectedGroupLabel}</p>
              <p className="font-display font-bold text-white mt-0.5">
                {activeStat.label} ({activeStat.displayPercent})
              </p>
            </div>
            <div>
              <p className="text-slate-400 text-xs">{t.compatibilityLabel}</p>
              <p className="text-slate-200 mt-0.5">
                {t.donatesToPrefix} <strong className="text-white">{activeStat.canDonateTo}</strong>
              </p>
            </div>
            <div>
              <p className="text-slate-400 text-xs">{t.dhakaContextLabel}</p>
              <p className="text-slate-200 mt-0.5">{activeStat.dhakaDemandNote}</p>
            </div>
          </div>

          {/* Chart Caption */}
          <p className="mt-5 text-xs text-slate-400">{t.caption}</p>
        </div>
      </div>
    </section>
  );
}

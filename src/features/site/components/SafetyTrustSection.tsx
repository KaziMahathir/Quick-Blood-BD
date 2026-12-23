import { ArrowRight, Check } from 'lucide-react';
import { HOMEPAGE_COPY, type Language } from '../data/copy';

interface SafetyTrustSectionProps {
  language: Language;
  onOpenReportModal: () => void;
}

export function SafetyTrustSection({
  language,
  onOpenReportModal,
}: SafetyTrustSectionProps) {
  const t = HOMEPAGE_COPY[language].safety;

  return (
    <section
      id="safety"
      aria-labelledby="safety-heading"
      className="bg-transparent py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold tracking-[0.14em] text-[#A61B23] uppercase">
            {t.eyebrow}
          </p>
          <h2
            id="safety-heading"
            className="mt-2.5 text-2xl sm:text-4xl font-semibold tracking-[-0.015em] text-slate-950"
          >
            {t.headline}
          </h2>
        </div>

        {/* 4-Card Safety Row */}
        <div className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {t.cards.map((card) => (
            <div
              key={card.title}
              className="bg-white/95 backdrop-blur-md rounded-2xl border border-white/40 shadow-md p-4 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-950 tracking-tight">
                  {card.title}
                </h3>
                <p className="mt-1.5 sm:mt-2.5 text-[11.5px] sm:text-sm text-slate-600 leading-relaxed">{card.body}</p>
              </div>
              {card.actionLabel && (
                <button
                  type="button"
                  onClick={onOpenReportModal}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A61B23] hover:text-[#7F1D1D] transition-colors self-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A61B23] rounded"
                >
                  <span>{card.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

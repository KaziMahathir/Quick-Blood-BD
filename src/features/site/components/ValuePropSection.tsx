import { HOMEPAGE_COPY, type Language } from '../data/copy';

interface ValuePropSectionProps {
  language: Language;
}

export function ValuePropSection({ language }: ValuePropSectionProps) {
  const t = HOMEPAGE_COPY[language].valueProp;

  return (
    <section
      id="about"
      aria-labelledby="value-prop-heading"
      className="bg-white py-16 sm:py-24 border-t border-slate-100"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-bold tracking-[0.14em] text-[#A61B23] uppercase">
            {t.eyebrow}
          </p>
          <h2
            id="value-prop-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-[-0.015em] text-slate-950"
          >
            {t.headline}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">{t.subheadline}</p>
        </div>

        <div className="mt-11 grid grid-cols-1 md:grid-cols-2 gap-5">
          {t.cards.map((item) => (
            <div
              key={item.title}
              className="bg-[#F4F6F9] rounded-2xl border border-slate-200/80 p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block px-2.5 py-1 text-xs font-mono font-semibold text-white bg-[#161B26] rounded-md">
                  {item.kicker}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-slate-950 tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

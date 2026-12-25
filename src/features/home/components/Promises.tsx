const CARDS = [
  {
    kicker: "01 · DIRECT",
    title: "Real people, direct calls",
    description:
      "Search verified volunteer donors by blood group and area. Reach them directly without waiting on middlemen or Facebook group approvals.",
  },
  {
    kicker: "02 · SMART MATCH",
    title: "Automatic blood compatibility",
    description:
      "Not sure which groups can donate to O− or AB+? Our search automatically includes medically compatible donor groups when needed.",
  },
  {
    kicker: "03 · SAFE COOLDOWN",
    title: "90-day health protection",
    description:
      "Donors who gave recently are automatically rested for 90 days so nobody is called before it is safe to donate again.",
  },
  {
    kicker: "04 · ZERO BROKERS",
    title: "100% free, always",
    description:
      "Voluntary blood donation only. We never charge fees and actively ban anyone asking for money or advance bKash/Nagad payments.",
  },
];

export function Promises() {
  return (
    <section
      id="about"
      aria-labelledby="value-prop-heading"
      className="bg-white py-16 sm:py-24 border-t border-slate-100"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-bold tracking-[0.14em] text-[#A61B23] uppercase">
            WHY QUICKBLOOD BD
          </p>
          <h2
            id="value-prop-heading"
            className="font-display mt-2.5 text-3xl sm:text-4xl font-semibold tracking-[-0.015em] text-slate-950"
          >
            Built for emergencies, designed for trust
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Every feature is built around what Bangladeshi families and hospitals actually need at 2 AM.
          </p>
        </div>

        <div className="mt-11 grid grid-cols-1 md:grid-cols-2 gap-5">
          {CARDS.map((item) => (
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

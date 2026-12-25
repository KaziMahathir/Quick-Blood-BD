import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { routes } from "@/config/site";

const SAFETY_CARDS = [
  {
    title: "Zero-broker policy",
    body: "Blood is never bought or sold. Anyone demanding money or transport advances is permanently banned.",
    actionLabel: "Report misuse",
    href: routes.contact,
  },
  {
    title: "Consent-first numbers",
    body: "Donor phone numbers are masked until a patient family confirms our voluntary, zero-payment pledge.",
    actionLabel: "How contact works",
    href: routes.help,
  },
  {
    title: "One-tap pause",
    body: "Donors can pause alerts any time or rest automatically for 90 days after each donation.",
    actionLabel: "Donor dashboard",
    href: routes.dashboard,
  },
  {
    title: "Hospital verification",
    body: "Urgent requests include hospital name, ward, and patient contact so donors can verify before traveling.",
    actionLabel: "Post a request",
    href: routes.request,
  },
];

export function SafetySection() {
  return (
    <section
      id="safety"
      aria-labelledby="safety-heading"
      className="bg-transparent py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold tracking-[0.14em] text-[#A61B23] uppercase">
            SAFETY &amp; TRUST
          </p>
          <h2
            id="safety-heading"
            className="font-display mt-2.5 text-2xl sm:text-4xl font-semibold tracking-[-0.015em] text-slate-950"
          >
            Designed to protect both donors and families
          </h2>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {SAFETY_CARDS.map((card) => (
            <div
              key={card.title}
              className="bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/80 shadow-md p-4 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-950 tracking-tight">
                  {card.title}
                </h3>
                <p className="mt-1.5 sm:mt-2.5 text-[11.5px] sm:text-sm text-slate-600 leading-relaxed">
                  {card.body}
                </p>
              </div>
              <Link
                href={card.href}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A61B23] hover:text-[#7F1D1D] transition-colors self-start"
              >
                <span>{card.actionLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

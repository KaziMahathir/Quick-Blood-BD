import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { routes, siteConfig } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locale";
import { LanguagePills } from "./LanguageToggle";
import { BloodDrop } from "./Logo";

const COLUMNS = [
  {
    title: "Find Blood",
    links: [
      ["Search donors", routes.find],
      ["Post a request", routes.request],
      ["Blood banks", routes.bloodBanks],
    ],
  },
  {
    title: "Donate",
    links: [
      ["Become a donor", routes.donate],
      ["Can I donate today?", routes.eligibility],
      ["Donor dashboard", routes.dashboard],
    ],
  },
  {
    title: "Safety & About",
    links: [
      ["How we keep safe", routes.help],
      ["Report misuse", routes.contact],
      ["Who we are", routes.about],
    ],
  },
] as const;

export function SiteFooter({ t, locale }: { t: Dictionary; locale: Locale }) {
  return (
    <footer className="bg-gradient-to-b from-[#fdebed] via-[#f7cdd2] to-[#f2b5bd] w-full text-slate-900 overflow-hidden border-t border-slate-200/70">
      <div className="mx-auto w-full max-w-[1200px] px-6 pb-8 pt-12 sm:px-10 sm:pt-14 lg:px-12 lg:pt-16">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:gap-12">
          {/* Brand & Tagline */}
          <div className="max-w-[280px] shrink-0">
            <Link
              href={routes.home}
              className="font-display inline-flex items-center gap-2.5 text-[21px] font-semibold tracking-[-0.02em] text-slate-950 transition-opacity duration-150 hover:opacity-80"
            >
              <BloodDrop className="h-[23px] w-[20px]" />
              <span className="whitespace-nowrap">QuickBlood BD</span>
            </Link>
            <p className="mt-3.5 text-[13.5px] leading-[1.6] text-slate-600">
              A free, nonprofit way to find safe blood donors across Bangladesh.
            </p>
            <div className="mt-5">
              <LanguagePills locale={locale} label={t.nav.language} />
            </div>
          </div>

          {/* Navigation Columns */}
          <nav
            aria-label="Footer navigation"
            className="grid flex-1 grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 lg:max-w-[540px]"
          >
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[#A61B23]">
                  {column.title}
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {column.links.map(([label, href]) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="text-left text-[13.5px] font-medium leading-[1.45] text-slate-950 transition-colors duration-150 hover:text-[#A61B23]"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Quiet Fraud Safety Warning Row */}
        <div className="mt-10 border-t border-slate-950/10 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="flex items-start gap-2.5 text-[12.5px] leading-[1.55] text-slate-800">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[#A61B23]"
              strokeWidth={1.9}
              aria-hidden="true"
            />
            <span>{t.footer.fraudWarning}</span>
          </p>
          <a
            href="#top"
            className="text-xs font-semibold text-slate-950 hover:text-[#A61B23] whitespace-nowrap shrink-0 transition-colors"
          >
            Back to top ↑
          </a>
        </div>

        {/* Giant Interactive Wordmark */}
        <div
          aria-hidden="true"
          className="mt-10 pt-4 select-none flex items-center justify-center overflow-hidden"
        >
          <div className="font-display font-bold tracking-[-0.04em] leading-[0.88] text-[clamp(2.75rem,11.5vw,9.5rem)] flex">
            {"QuickBlood BD".split("").map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                className="inline-block transition-transform duration-300 ease-out hover:-translate-y-3 cursor-default text-slate-950 hover:text-[#A61B23]"
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="w-full border-t border-slate-950/10 bg-white/30">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start justify-between gap-3 px-6 py-4 text-[12.5px] font-medium text-slate-800 sm:flex-row sm:items-center sm:px-10 lg:px-12">
          <p>© {new Date().getFullYear()} {siteConfig.name} · A nonprofit community project</p>
          <div className="flex flex-wrap items-center gap-6 sm:gap-7">
            <Link href={routes.help} className="whitespace-nowrap hover:text-[#A61B23] transition-colors">
              Privacy &amp; consent
            </Link>
            <Link href={routes.contact} className="whitespace-nowrap hover:text-[#A61B23] transition-colors">
              Zero-broker policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { routes, siteConfig } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locale";
import { Container } from "./Container";
import { LanguagePills } from "./LanguageToggle";

const COLUMNS = [
  {
    title: "Find",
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
    title: "Safety",
    links: [
      ["Fraud rules", routes.help],
      ["Report a problem", routes.contact],
      ["How contact works", routes.help],
    ],
  },
  {
    title: "About",
    links: [
      ["Who we are", routes.about],
      ["Partners", routes.about],
      ["Contact", routes.contact],
    ],
  },
] as const;

// No dedicated legal pages yet; these point at Help until they exist.
const LEGAL = [
  ["Privacy", routes.help],
  ["Terms", routes.help],
  ["Data policy", routes.help],
] as const;

export function SiteFooter({ t, locale }: { t: Dictionary; locale: Locale }) {
  return (
    <footer className="bg-[#f6f7f9]">
      <Container className="flex flex-col gap-10 pt-12 pb-10 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[440px_repeat(5,152px)] lg:justify-between lg:gap-6">
          <div className="col-span-2 flex flex-col gap-4 sm:col-span-3 lg:col-span-1">
            <Link href={routes.home} className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/home/footer-logo-mark.svg" alt="" width={20} height={28} />
              <span className="font-display text-2xl font-bold tracking-[-0.01em] text-ink">{siteConfig.shortName}</span>
            </Link>
            <p className="max-w-[360px] text-base leading-6 text-ink-muted">A free, nonprofit way to find safe blood donors in Bangladesh.</p>
          </div>
          {COLUMNS.map((column) => (
            <div key={column.title} className="flex flex-col items-start gap-4">
              <span className="text-sm leading-4 font-semibold text-ink-muted">{column.title}</span>
              {column.links.map(([label, href]) => (
                <Link key={label} href={href} className="text-base whitespace-nowrap text-ink hover:text-brand">
                  {label}
                </Link>
              ))}
            </div>
          ))}
          <div className="flex flex-col items-start gap-4">
            <span className="text-sm font-semibold text-ink-muted">{t.nav.language}</span>
            <LanguagePills locale={locale} label={t.nav.language} />
          </div>
        </div>
        <div className="h-px w-full bg-line" />
        <p className="flex items-start gap-2 text-sm text-ink">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/home/footer-alert.svg" alt="" width={18} height={16} className="mt-0.5 shrink-0" />
          {t.footer.fraudWarning}
        </p>
      </Container>
      <div className="bg-brand text-sm text-white">
        <Container className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name} · A nonprofit community project</p>
          <nav aria-label="Legal" className="flex gap-8">
            {LEGAL.map(([label, href]) => (
              <Link key={label} href={href} className="hover:underline">
                {label}
              </Link>
            ))}
          </nav>
        </Container>
      </div>
    </footer>
  );
}

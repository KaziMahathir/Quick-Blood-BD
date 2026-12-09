import Link from "next/link";
import { routes } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locale";
import { Container } from "./Container";
import { LanguageToggle } from "./LanguageToggle";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { primaryNav } from "./nav-links";

const TRUST_POINTS = [
  { icon: "/home/topbar-fav.svg", label: "Free and nonprofit, for every family" },
  { icon: "/home/topbar-shield.svg", label: "Never pay a donor in advance" },
  { icon: "/home/topbar-lock.svg", label: "Numbers shared only with consent" },
];

/** Dark trust strip above the header. The three promises collapse away below 1000 px. */
function TopBar() {
  return (
    <div className="bg-ink text-white">
      <Container className="flex items-center gap-12 py-2.5 lg:py-[22px]">
        <ul className="hidden items-center gap-12 lg:flex">
          {TRUST_POINTS.map((point) => (
            <li key={point.label} className="flex items-center gap-2 text-sm font-medium whitespace-nowrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={point.icon} alt="" width={20} height={20} />
              {point.label}
            </li>
          ))}
        </ul>
        <a href="tel:999" className="ml-auto text-sm font-semibold whitespace-nowrap hover:underline">
          Emergency? Call 999
        </a>
      </Container>
    </div>
  );
}

export function SiteHeader({ t, locale }: { t: Dictionary; locale: Locale }) {
  const links = primaryNav(t);
  return (
    <>
      <TopBar />
      <header className="sticky top-0 z-30 border-b border-line bg-white lg:border-b-0">
        <Container className="relative flex h-[72px] items-center justify-between gap-6 lg:h-[88px] lg:gap-12">
          <Logo />
          <NavLinks links={links} />
          <div className="flex items-center gap-3 sm:gap-6">
            <Link href={routes.find} aria-label="Search donors" className="hidden sm:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/home/header-search.svg" alt="" width={24} height={24} />
            </Link>
            <LanguageToggle locale={locale} label={t.nav.language} />
            <Link
              href={routes.request}
              className="hidden h-12 items-center justify-center gap-2 rounded-sm bg-ink px-6 text-base font-semibold whitespace-nowrap text-white hover:bg-black sm:inline-flex"
            >
              {t.nav.postRequest}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/home/header-mega.svg" alt="" width={20} height={20} />
            </Link>
            <MobileMenu links={links} labels={{ open: t.nav.menu, close: t.nav.closeMenu }} />
          </div>
        </Container>
      </header>
    </>
  );
}

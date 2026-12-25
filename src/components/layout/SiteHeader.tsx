import Link from "next/link";
import { Megaphone } from "lucide-react";
import { routes } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locale";
import { LanguageToggle } from "./LanguageToggle";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { primaryNav } from "./nav-links";

/** Top infinite marquee banner in Bengali. */
function TopMarqueeBar() {
  return (
    <div className="bg-[#A61B23] text-white border-b border-white/15 overflow-hidden py-2">
      <div className="animate-qb-marquee text-xs font-medium tracking-normal whitespace-nowrap">
        <span className="inline-flex items-center gap-10 px-5">
          <span>🩸 রক্ত দিন, জীবন বাঁচান। জরুরি মুহূর্তে নির্ভরযোগ্য সঙ্গী।</span>
          <span className="text-white/30">•</span>
          <span>🩸 রক্তদান হোক মানবতার অঙ্গীকার। আপনার রক্তে বেঁচে উঠুক একটি প্রাণ।</span>
          <span className="text-white/30">•</span>
          <span>🩸 রক্ত দিন, জীবন বাঁচান। জরুরি মুহূর্তে নির্ভরযোগ্য সঙ্গী।</span>
          <span className="text-white/30">•</span>
          <span>🩸 রক্তদান হোক মানবতার অঙ্গীকার। আপনার রক্তে বেঁচে উঠুক একটি প্রাণ।</span>
          <span className="text-white/30">•</span>
        </span>
        <span className="inline-flex items-center gap-10 px-5" aria-hidden="true">
          <span>🩸 রক্ত দিন, জীবন বাঁচান। জরুরি মুহূর্তে নির্ভরযোগ্য সঙ্গী।</span>
          <span className="text-white/30">•</span>
          <span>🩸 রক্তদান হোক মানবতার অঙ্গীকার। আপনার রক্তে বেঁচে উঠুক একটি প্রাণ।</span>
          <span className="text-white/30">•</span>
          <span>🩸 রক্ত দিন, জীবন বাঁচান। জরুরি মুহূর্তে নির্ভরযোগ্য সঙ্গী।</span>
          <span className="text-white/30">•</span>
          <span>🩸 রক্তদান হোক মানবতার অঙ্গীকার। আপনার রক্তে বেঁচে উঠুক একটি প্রাণ।</span>
          <span className="text-white/30">•</span>
        </span>
      </div>
    </div>
  );
}

export function SiteHeader({ t, locale }: { t: Dictionary; locale: Locale }) {
  const links = primaryNav(t);
  return (
    <div id="top" className="sticky top-0 z-40 w-full">
      <TopMarqueeBar />
      <header className="liquid-glass !border-x-0 !border-t-0 w-full">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-4">
          <div className="md:justify-self-start">
            <Logo />
          </div>
          <NavLinks links={links} />
          <div className="md:justify-self-end flex items-center gap-2 shrink-0">
            <LanguageToggle locale={locale} label={t.nav.language} />
            <Link
              href={routes.donate}
              className="liquid-glass-btn hidden sm:inline-flex items-center px-3.5 py-2 text-sm font-semibold text-slate-900 rounded-xl transition-all whitespace-nowrap shrink-0"
            >
              {t.nav.donate}
            </Link>
            <Link
              href={routes.request}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#131924] hover:bg-[#1E2636] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.nav.postRequest}</span>
              <Megaphone className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
            <MobileMenu links={links} labels={{ open: t.nav.menu, close: t.nav.closeMenu }} />
          </div>
        </div>
      </header>
    </div>
  );
}

import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { tabNav } from "@/components/layout/nav-links";
import { getDictionary } from "@/i18n/server";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { t, locale } = await getDictionary();
  return (
    <div className="flex min-h-dvh flex-col pb-[72px] sm:pb-0">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <SiteHeader t={t} locale={locale} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter t={t} locale={locale} />
      <MobileTabBar tabs={tabNav(t)} />
    </div>
  );
}

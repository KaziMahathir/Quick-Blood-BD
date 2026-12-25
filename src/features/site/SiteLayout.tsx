"use client";

import { SignedInContext } from "./SignedInContext";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/locale";
import { SiteView } from "./SiteView";

const standalone = new Set(["/donate","/","/request","/find","/blood-banks","/requests","/stories","/about"]);

export function SiteLayout({children, locale, signedIn}: { signedIn: boolean; children: React.ReactNode; locale: Locale }) {
  const path = usePathname();
  return (
    <SignedInContext.Provider value={signedIn}>
      {standalone.has(path) ? children : <SiteView currentPage="other" locale={locale}>{children}</SiteView>}
    </SignedInContext.Provider>
  );
}

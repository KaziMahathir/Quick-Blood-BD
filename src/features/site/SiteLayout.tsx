"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/locale";
import { SiteView } from "./SiteView";

const standalone = new Set(["/","/request","/find","/blood-banks","/requests","/stories","/about"]);

export function SiteLayout({children, locale}: { children: React.ReactNode; locale: Locale }) {
  const path = usePathname();
  return standalone.has(path) ? children : <SiteView currentPage="other" locale={locale}>{children}</SiteView>;
}

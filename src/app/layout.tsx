import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Inter, Urbanist } from "next/font/google";
import { siteConfig } from "@/config/site";
import { getLocale } from "@/i18n/server";
import "./globals.css";

const urbanist = Urbanist({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-urbanist", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const bangla = Hind_Siliguri({ subsets: ["bengali"], weight: ["400", "500", "600", "700"], variable: "--font-bangla", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${siteConfig.name} — Find blood near you, right now`, template: `%s · ${siteConfig.name}` },
  description: siteConfig.description,
  openGraph: { siteName: siteConfig.name, type: "website", locale: "en_BD" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={`${urbanist.variable} ${inter.variable} ${bangla.variable}`}>
      <body>{children}</body>
    </html>
  );
}

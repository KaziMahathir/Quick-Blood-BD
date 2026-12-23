import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Poppins } from "next/font/google";
import { siteConfig } from "@/config/site";
import { getLocale } from "@/i18n/server";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-poppins", display: "swap" });
const bangla = Hind_Siliguri({ subsets: ["bengali"], weight: ["400", "500", "600", "700"], variable: "--font-bangla", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://quick-blood-bd.vercel.app"),
  title: { default: `${siteConfig.name} — Find blood near you, right now`, template: `%s · ${siteConfig.name}` },
  description: siteConfig.description,
  icons: {
    icon: { url: "/brand-icon", sizes: "64x64", type: "image/png" },
    apple: { url: "/_next/image?url=%2Fbrand%2Fmark.png&w=256&q=75", sizes: "256x256" },
  },
  openGraph: {
    siteName: "QuickBlood BD", type: "website", locale: "en_BD",
    images: [{ url: "/brand/quickblood-bd.png", width: 2172, height: 724, alt: "QuickBlood BD" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={`${poppins.variable} ${bangla.variable}`}>
      <body className="bg-white text-slate-900 antialiased selection:bg-[#A61B23]/15 selection:text-[#7F1D1D]">{children}</body>
    </html>
  );
}

import { SiteLayout } from "@/features/site/SiteLayout";
import { getLocale } from "@/i18n/server";

export default async function Layout({children}: {children: React.ReactNode}) {
  return <SiteLayout locale={await getLocale()}>{children}</SiteLayout>;
}

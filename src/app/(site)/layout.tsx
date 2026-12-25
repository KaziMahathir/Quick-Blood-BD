import { RequestAlerts } from "@/features/donor-dashboard/components/RequestAlerts";
import { getSignedInDonorId } from "@/server/auth/donor-auth";
import { SiteLayout } from "@/features/site/SiteLayout";
import { getLocale } from "@/i18n/server";

export default async function Layout({children}: {children: React.ReactNode}) {
  const id = await getSignedInDonorId();
  return (
    <>
      <SiteLayout signedIn={Boolean(id)} locale={await getLocale()}>{children}</SiteLayout>
      {id && <RequestAlerts key={id} donorId={id} />}
    </>
  );
}

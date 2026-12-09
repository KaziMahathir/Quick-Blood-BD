import SiteLayout from "./(site)/layout";
import NotFoundContent from "./(site)/not-found";

/** Unknown URLs get the same 404 as in-app notFound(), inside the normal site chrome. */
export default function RootNotFound() {
  return (
    <SiteLayout>
      <NotFoundContent />
    </SiteLayout>
  );
}

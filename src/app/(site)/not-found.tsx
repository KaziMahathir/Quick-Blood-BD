import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { routes } from "@/config/site";

export default function NotFound() {
  return (
    <Container className="flex max-w-[640px] flex-col items-start gap-4 py-16">
      <p className="type-eyebrow">404</p>
      <h1 className="type-h2">We can&apos;t find that page.</h1>
      <p className="text-ink-muted">The link may be old, or the request may have been closed.</p>
      <div className="flex gap-2">
        <ButtonLink href={routes.find} fullWidth={false}>
          Find blood
        </ButtonLink>
        <ButtonLink href={routes.home} variant="secondary" fullWidth={false}>
          Home
        </ButtonLink>
      </div>
    </Container>
  );
}

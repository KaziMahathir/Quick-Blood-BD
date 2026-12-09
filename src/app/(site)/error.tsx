"use client";

import { useEffect } from "react";
import { Container } from "@/components/layout/Container";
import { Button, ButtonLink } from "@/components/ui/Button";
import { routes } from "@/config/site";

export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="flex max-w-[640px] flex-col items-start gap-4 py-16">
      <p className="type-eyebrow">Something went wrong</p>
      <h1 className="type-h2">We couldn&apos;t load this page.</h1>
      <p className="text-ink-muted">
        If you need blood urgently, call your nearest hospital blood bank while we fix this.
      </p>
      <div className="flex gap-2">
        <Button onClick={reset} fullWidth={false}>
          Try again
        </Button>
        <ButtonLink href={routes.bloodBanks} variant="secondary" fullWidth={false}>
          Blood banks
        </ButtonLink>
      </div>
    </Container>
  );
}

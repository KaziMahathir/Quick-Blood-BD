import Link from "next/link";
import { routes } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Card, cardClasses } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { formatDate } from "@/lib/format/date";
import { cn } from "@/lib/cn";
import type { MatchingRequest } from "../services/dashboard.service";

interface RequestsForYouProps {
  requests: MatchingRequest[];
  /** Alerts are paused while the donor can't give yet or has switched off availability. */
  paused: boolean;
  pausedUntil: Date | null;
}

export function RequestsForYou({ requests, paused, pausedUntil }: RequestsForYouProps) {
  return (
    <section aria-labelledby="for-you" className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 id="for-you" className="type-h3">
          Requests for you
        </h2>
        {paused && <Chip>Paused</Chip>}
      </div>
      {requests.length === 0 ? (
        <Card className="type-small text-ink-muted">No open requests for your group nearby. We&apos;ll alert you.</Card>
      ) : (
        requests.map((request) => (
          <Link
            key={request.code}
            href={routes.requestPage(request.code)}
            className={cn(cardClasses(), "flex flex-col gap-2", paused && "opacity-60")}
          >
            <Chip tone="urgent" className="self-start">
              {request.urgency}
            </Chip>
            <span className="type-title">
              {request.bloodGroup} · {request.units} bag{request.units === 1 ? "" : "s"} · {request.hospitalShort}
            </span>
            {paused && (
              <span className="type-cap">
                You can&apos;t give yet.{pausedUntil ? ` We'll show requests again from ${formatDate(pausedUntil)}.` : ""}
              </span>
            )}
          </Link>
        ))
      )}
      <div className="flex gap-2.5">
        <ButtonLink href={routes.donate} variant="secondary">
          Edit profile
        </ButtonLink>
        <ButtonLink href={routes.eligibility} variant="secondary">
          Health check
        </ButtonLink>
      </div>
    </section>
  );
}

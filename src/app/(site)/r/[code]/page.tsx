import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { routes, siteConfig } from "@/config/site";
import { OwnerRequestActions } from "@/features/blood-requests/components/OwnerRequestActions";
import { RequestDonorList } from "@/features/blood-requests/components/RequestDonorList";
import { SharePanel } from "@/features/blood-requests/components/SharePanel";
import { bagsLabel } from "@/features/blood-requests/lib/request-display";
import { AcceptedView, DeclinedView, WaitingView } from "@/features/blood-requests/components/direct/DirectAskViews";
import { getRequestByCode } from "@/features/blood-requests/services/blood-request.service";
import { getDirectAskView } from "@/features/blood-requests/services/donor-ask.service";
import { directionsUrl } from "@/features/blood-banks/services/blood-bank.service";
import { compatibleDonorGroups } from "@/lib/blood/compatibility";
import { formatDayDate, formatTime } from "@/lib/format/date";
import { getCurrentUser } from "@/server/auth/session";

type Props = { params: Promise<{ code: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await getRequestByCode((await params).code);
  if (!found) return { title: "Request not found" };
  const r = found.request;
  return {
    title: `${r.bloodGroup} blood needed at ${r.hospitalShort}`,
    description: `${bagsLabel(r.units)} of ${r.bloodGroup} needed at ${r.hospital}, ${r.area}. Can you help?`,
  };
}

function statusChip(status: "open" | "fulfilled" | "cancelled", alerted: number) {
  if (status === "fulfilled") return <Chip tone="ok" dot>Fulfilled · thank you, donors</Chip>;
  if (status === "cancelled") return <Chip dot>Cancelled</Chip>;
  return <Chip tone="ok" dot>Posted · {alerted} donors alerted</Chip>;
}

export default async function RequestPage({ params }: Props) {
  const [{ code }, user] = await Promise.all([params, getCurrentUser()]);
  const found = await getRequestByCode(code, user.id);
  if (!found) notFound();
  const { request, isOwner } = found;

  // Flow A: the owner of a direct ask follows it here (A4 waiting → A5 accepted, or the declined state).
  if (isOwner && request.kind === "direct" && request.status === "open") {
    const view = await getDirectAskView(request.code, user.id);
    if (view) {
      const State = view.accepted.length > 0 ? AcceptedView : view.waiting.length > 0 ? WaitingView : DeclinedView;
      return (
        <div className="bg-paper">
          <Container className="grid items-start gap-6 pt-6 pb-16 sm:pt-12 lg:grid-cols-[minmax(0,864fr)_minmax(0,432fr)] lg:pb-[120px]">
            <State view={view} />
          </Container>
        </div>
      );
    }
  }

  const shareUrl = `${siteConfig.url}${routes.requestPage(request.code)}`;
  const isOpen = request.status === "open";
  const helpers = compatibleDonorGroups(request.bloodGroup);
  const helperText = helpers.length <= 2 ? helpers.join(" or ") : `${helpers.slice(0, -1).join(", ")} or ${helpers.at(-1)}`;

  return (
    <>
      <section className="bg-[linear-gradient(180deg,var(--color-blush)_0%,var(--color-surface)_100%)]">
        <Container className="grid items-center gap-6 pt-6 pb-6 sm:pt-12 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col gap-3">
            <span className="self-start">{statusChip(request.status, request.alertedCount)}</span>
            <div className="flex items-center gap-5">
              <span className="font-display text-[64px] leading-[64px] font-extrabold tracking-[-0.03em] text-brand sm:text-[88px] sm:leading-[88px]">
                {request.bloodGroup}
              </span>
              <div className="flex flex-col">
                <h1 className="type-h2">
                  {bagsLabel(request.units)} {isOpen ? "needed" : request.status === "fulfilled" ? "found" : "· closed"}
                </h1>
                <span className="text-ink-muted">
                  by {formatTime(request.neededBy)}, {formatDayDate(request.neededBy)}
                </span>
              </div>
            </div>
            <span className="type-cap">
              {siteConfig.shortLinkHost}/{request.code}
            </span>
          </div>
          <Card className="flex flex-col gap-1.5">
            <span className="type-h3">{request.hospital}</span>
            <span className="type-small text-ink-muted">
              {[`${request.area}, ${request.district}`, request.reason, request.ward].filter(Boolean).join(" · ")}
            </span>
            {request.details && <p className="type-small mt-1">{request.details}</p>}
            <a
              href={directionsUrl({ name: request.hospital, address: `${request.area}, ${request.district}` })}
              target="_blank"
              rel="noopener noreferrer"
              className="type-small font-semibold text-brand-strong"
            >
              Open in Maps
            </a>
          </Card>
        </Container>
      </section>

      <Container className="grid items-start gap-8 pt-6 pb-10 sm:pb-[72px] lg:grid-cols-2">
        <div className="flex flex-col">
          <RequestDonorList request={request} />
          {isOwner && isOpen && <OwnerRequestActions code={request.code} />}
        </div>
        <div className="flex flex-col gap-4">
          {isOpen && (
            <SharePanel url={shareUrl} message={`Urgent: ${bagsLabel(request.units)} of ${request.bloodGroup} blood needed at ${request.hospitalShort}.`} />
          )}
          {isOpen ? (
            <Card className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-col">
                <span className="type-title">Are you {helperText}?</span>
                <span className="type-small text-ink-muted">Healthy and no donation in 4 months? You can help.</span>
              </div>
              <ButtonLink href={routes.eligibility} fullWidth={false}>
                I can donate
              </ButtonLink>
            </Card>
          ) : (
            <Card className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-col">
                <span className="type-title">This request is closed</span>
                <span className="type-small text-ink-muted">Other patients still need donors today.</span>
              </div>
              <ButtonLink href={routes.home} variant="secondary" fullWidth={false}>
                See urgent requests
              </ButtonLink>
            </Card>
          )}
        </div>
      </Container>
    </>
  );
}

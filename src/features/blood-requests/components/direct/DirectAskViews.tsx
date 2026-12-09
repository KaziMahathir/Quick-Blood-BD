import Link from "next/link";
import { initialsOf } from "@/components/ui/Avatar";
import { Badge, displayGroup, GroupBadge } from "@/components/ui/Badge";
import { FraudTip } from "@/components/ui/FraudTip";
import { ProgressSteps } from "@/components/ui/ProgressSteps";
import { routes, siteConfig } from "@/config/site";
import { directionsUrl } from "@/features/blood-banks/services/blood-bank.service";
import type { Donor } from "@/features/donors/types";
import { formatTime } from "@/lib/format/date";
import { confirmedCount } from "../../lib/request-display";
import type { AcceptedDonor, DirectAskView } from "../../services/donor-ask.service";
import type { PublicBloodRequest } from "../../types";
import { AskMoreButton, CancelRequestLink, DevReplySimulator, MarkReceivedButton, ShareLinkButton } from "./DirectAskControls";

const firstNameOf = (name: string) => name.split(" ")[0] ?? name;
const shortHospital = (name: string) => name.replace(/\s+Hospital$/i, "");
const eyebrow = "text-xs leading-4 font-semibold tracking-[1px] uppercase";
const h2 = "font-display text-[32px] leading-10 font-semibold tracking-[-0.5px] text-ink sm:text-[44px] sm:leading-[52px]";
const card = "flex flex-col gap-4 rounded-md border border-line bg-white p-6";

/** "01700000418" → "01700-000 418". */
function formatPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "").replace(/^880/, "0");
  return digits.length === 11 ? `${digits.slice(0, 5)}-${digits.slice(5, 8)} ${digits.slice(8)}` : phone;
}

/** wa.me wants the international form without "+". */
function whatsappUrl(phone: string, text?: string): string {
  const digits = phone.replace(/\D/g, "").replace(/^0/, "880");
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

function DonorAvatar({ name }: { name: string }) {
  return (
    <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-forest-soft text-base font-semibold text-forest">
      {initialsOf(name)}
    </span>
  );
}

function SummaryRows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="flex flex-col gap-2 rounded-md bg-paper p-4 text-sm leading-5">
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-4">
          <dt className="text-ink-muted">{label}</dt>
          <dd className="text-right font-medium text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function shareText(request: PublicBloodRequest) {
  return `Urgent: ${request.units} bag${request.units === 1 ? "" : "s"} of ${displayGroup(request.bloodGroup)} blood needed at ${request.hospitalShort}.`;
}

function YourRequestCard({ request }: { request: PublicBloodRequest }) {
  return (
    <section className={card}>
      <h2 className="text-lg leading-7 font-semibold text-ink">Your request</h2>
      <SummaryRows
        rows={[
          ["Blood group", displayGroup(request.bloodGroup)],
          ["Bags", String(request.units)],
          ["Hospital", shortHospital(request.hospital)],
          ["Needed by", request.urgency],
        ]}
      />
      <ShareLinkButton url={`${siteConfig.url}${routes.requestPage(request.code)}`} text={shareText(request)} />
    </section>
  );
}

function DonorRow({ donor }: { donor: Donor }) {
  return (
    <li className="flex items-center gap-3">
      <DonorAvatar name={donor.name} />
      <span className="flex min-w-0 flex-col">
        <span className="text-base leading-6 font-semibold text-ink">
          {donor.name} · {displayGroup(donor.bloodGroup)}
        </span>
        <span className="text-sm leading-5 text-ink-muted">
          {donor.area} · {donor.distanceKm} km
        </span>
      </span>
    </li>
  );
}

/* ───────────────────────── A4 · Waiting for donor ───────────────────────── */

export function WaitingView({ view }: { view: DirectAskView }) {
  const { request, waiting, alternatives } = view;
  // Focus on the first donor still deciding (the first one asked may already have said no).
  const focus = waiting[0] ?? view.primary;
  const name = firstNameOf(focus.donorName);
  const askedAt = focus.askedAt ?? request.createdAt;
  const more = alternatives.slice(0, 2);
  const othersWaiting = waiting.length - 1;

  return (
    <>
      <div className="flex min-w-0 flex-col gap-6">
        <section className="flex flex-col gap-8 rounded-2xl border border-line bg-white p-5 sm:p-8">
          <header className="flex flex-col gap-2">
            <p className={`${eyebrow} text-ink-muted`}>Request sent · {formatTime(askedAt)}</p>
            <h1 className={h2}>Waiting for {name} to accept</h1>
            <p className="text-lg leading-7 text-ink-muted">
              Most donors reply within 15 minutes. We’ll text you the moment {name} answers, so you can leave this page.
              {othersWaiting > 0 && ` You also asked ${othersWaiting} more donor${othersWaiting === 1 ? "" : "s"}; the first to say yes is connected.`}
            </p>
          </header>
          <ProgressSteps
            steps={[
              { state: "done", title: "Request sent", detail: `${formatTime(askedAt)} · ${name} got an SMS and a notification` },
              { state: "current", title: `${name} accepts`, detail: `Waiting · usually within ${view.waitingReplyMinutes ?? 15} minutes` },
              { state: "upcoming", title: "You see each other’s number", detail: `Then call ${name} and agree on a time` },
            ]}
          />
          <div className="flex flex-col gap-2 rounded-md bg-paper p-4">
            <p className="flex items-start gap-3 text-base leading-6 font-semibold text-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/ui/shield-green.svg" alt="" width={20} height={20} className="mt-0.5 shrink-0" />
              Why can’t I see {name}’s number yet?
            </p>
            <p className="text-sm leading-5 text-ink-muted">
              Numbers stay private until a donor says yes. It stops spam calls to donors, and it stops fake “donors” from calling you.
            </p>
          </div>
        </section>
        {view.isOwner && <DevReplySimulator code={request.code} donorId={focus.donorId} firstName={name} />}
      </div>

      <div className="flex flex-col gap-6">
        <YourRequestCard request={request} />
        {view.isOwner && more.length > 0 && (
          <section className={card}>
            <h2 className="text-lg leading-7 font-semibold text-ink">
              Ask {more.length} more donor{more.length === 1 ? "" : "s"} now
            </h2>
            <p className="text-sm leading-5 text-ink-muted">If {name} can’t make it, you won’t lose time. The first to say yes gets your request.</p>
            <ul className="flex flex-col gap-4">
              {more.map((donor) => (
                <DonorRow key={donor.id} donor={donor} />
              ))}
            </ul>
            <AskMoreButton code={request.code} donorIds={more.map((d) => d.id)} label={more.length === 1 ? `Ask ${firstNameOf(more[0]!.name)}` : "Ask both"} />
          </section>
        )}
        {view.isOwner && <CancelRequestLink code={request.code} />}
      </div>
    </>
  );
}

/* ───────────────────────── A5 · Donor accepted ───────────────────────── */

function ContactCard({ accepted, request }: { accepted: AcceptedDonor; request: PublicBloodRequest }) {
  const { donor, phone } = accepted;
  const name = firstNameOf(donor.name);
  const mapUrl = directionsUrl({ name: request.hospital, address: `${request.area}, ${request.district}` });
  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-line bg-white p-5 sm:p-8">
      <div className="flex items-center gap-4">
        <DonorAvatar name={donor.name} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-lg leading-7 font-semibold text-ink">{donor.name}</span>
            <GroupBadge group={donor.bloodGroup} />
            {donor.phoneVerified && <Badge tone="neutral">Phone verified</Badge>}
          </div>
          <p className="text-sm leading-5 text-ink-muted">
            {donor.area} · {donor.distanceKm} km away
          </p>
        </div>
      </div>
      {phone ? (
        <>
          <div className="flex flex-col gap-1 rounded-md bg-paper p-6">
            <p className="text-sm leading-5 text-ink-muted">{name}’s number</p>
            <p className="font-display text-[32px] leading-10 font-semibold tracking-[-0.5px] text-ink sm:text-[44px] sm:leading-[52px]">{formatPhone(phone)}</p>
            <p className="text-sm leading-5 text-ink-muted">Only you can see this. It’s hidden again when the request closes.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <a href={`tel:${phone}`} className="inline-flex h-14 items-center justify-center rounded-sm bg-brand px-6 text-base leading-6 font-semibold text-white hover:bg-brand-strong">
              Call {name}
            </a>
            <a
              href={whatsappUrl(phone)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center rounded-sm border border-ink-4 bg-white px-6 text-base leading-6 font-semibold text-ink hover:border-ink"
            >
              WhatsApp
            </a>
            <a
              href={whatsappUrl(phone, `${request.hospital}: ${mapUrl}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center rounded-sm border border-ink-4 bg-white px-6 text-base leading-6 font-semibold whitespace-nowrap text-ink hover:border-ink"
            >
              Share hospital location
            </a>
          </div>
        </>
      ) : (
        <p className="rounded-md bg-paper p-6 text-sm leading-5 text-ink-muted">Only the person who asked can see {name}’s number.</p>
      )}
    </section>
  );
}

export function AcceptedView({ view }: { view: DirectAskView }) {
  const { request, accepted } = view;
  const first = accepted[0]!;
  const name = firstNameOf(first.donor.name);
  const saidYesAt = first.response.respondedAt ?? request.createdAt;
  const confirmed = Math.min(confirmedCount(request.responses), request.units);
  const remaining = request.units - confirmed;
  const searchHref = `${routes.find}?${new URLSearchParams({ group: request.bloodGroup, district: request.district, hospital: request.hospital })}`;

  return (
    <>
      <section className="flex items-center gap-4 rounded-2xl bg-forest-soft p-5 sm:gap-6 sm:p-8 lg:col-span-2">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-forest sm:size-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ui/check-32-white.svg" alt="" width={32} height={32} className="size-6 sm:size-8" />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <p className={`${eyebrow} text-forest`}>
            {name} said yes · {formatTime(saidYesAt)}
          </p>
          <h1 className={h2}>
            {name} can donate. Call now.
          </h1>
          <p className="text-lg leading-7 text-ink-2">Agree on a time, then meet at the blood bank counter inside {shortHospital(request.hospital)}.</p>
        </div>
      </section>

      <div className="flex min-w-0 flex-col gap-6">
        {accepted.map((a) => (
          <ContactCard key={a.donor.id} accepted={a} request={request} />
        ))}
        <section className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 sm:p-8">
          <h2 className="font-display text-2xl leading-8 font-semibold text-ink">What happens next</h2>
          <ol className="flex flex-col gap-4">
            {[
              "Call within 10 minutes and agree on a time.",
              `Send ${name} the ward and bed number on WhatsApp.`,
              "Meet at the blood bank counter inside the hospital, not outside.",
              "After the donation, tap “Mark blood received” so we stop alerting other donors.",
            ].map((step, i) => (
              <li key={step} className="flex items-center gap-3">
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-paper text-sm leading-5 font-medium text-ink">
                  {i + 1}
                </span>
                <span className="text-base leading-6 text-ink-2">{step}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className="flex flex-col gap-6">
        <section className={card}>
          <h2 className="text-lg leading-7 font-semibold text-ink">
            {confirmed} of {request.units} bag{request.units === 1 ? "" : "s"} confirmed
          </h2>
          <div className="h-2 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuemin={0} aria-valuemax={request.units} aria-valuenow={confirmed}>
            <div className="h-2 rounded-full bg-forest" style={{ width: `${(confirmed / request.units) * 100}%` }} />
          </div>
          <p className="text-sm leading-5 text-ink-muted">
            {accepted.map((a) => firstNameOf(a.donor.name)).join(", ")} · confirmed.{" "}
            {remaining > 0 ? `${remaining} more bag${remaining === 1 ? "" : "s"} still needed.` : "That’s every bag you asked for."}
          </p>
          {view.isOwner && (
            <>
              <MarkReceivedButton code={request.code} />
              {remaining > 0 &&
                (view.alternatives[0] ? (
                  <AskMoreButton code={request.code} donorIds={[view.alternatives[0].id]} label="Ask another donor" />
                ) : (
                  <Link href={searchHref} className="inline-flex h-12 items-center justify-center rounded-sm border border-ink-4 bg-white px-6 font-semibold text-ink hover:border-ink">
                    Ask another donor
                  </Link>
                ))}
            </>
          )}
        </section>
        <FraudTip
          title={`${name} will never ask for money`}
          body={`If ${name} or anyone else asks for bKash, Nagad or Rocket money, don’t pay. Report it and we’ll block the number.`}
        />
        <Link href={routes.contact} className="self-start text-sm leading-5 font-medium text-ink-muted hover:text-ink hover:underline">
          Report this donor
        </Link>
      </div>
    </>
  );
}

/* ───────────────────────── A4 · State · Donor can't donate ───────────────────────── */

export function DeclinedView({ view }: { view: DirectAskView }) {
  const { request, primary, alternatives } = view;
  const name = firstNameOf(primary.donorName);
  const askedAt = primary.askedAt ?? request.createdAt;
  const next = alternatives.slice(0, 3);
  const backHref = `${routes.find}?${new URLSearchParams({ group: request.bloodGroup, district: request.district, hospital: request.hospital })}`;

  return (
    <>
      <div className="flex min-w-0 flex-col gap-6">
        <section className="flex flex-col gap-8 rounded-2xl border border-line bg-white p-5 sm:p-8">
          <header className="flex flex-col gap-2">
            <p className={`${eyebrow} text-ink-muted`}>{name} can’t donate today</p>
            <h1 className={h2}>Let’s ask the next donor</h1>
            <p className="text-base leading-6 text-ink-muted">
              {name} can’t make it this time. Your number was not shared. Here are the next nearest donors who can give today.
            </p>
          </header>
          <ProgressSteps
            steps={[
              { state: "done", title: `Request sent to ${name}`, detail: `${formatTime(askedAt)} · SMS delivered` },
              {
                state: "current",
                title: `${name} couldn’t donate`,
                detail: `${primary.respondedAt ? `${formatTime(primary.respondedAt)} · ` : ""}your number stayed hidden`,
              },
              { state: "upcoming", title: "Ask another donor", detail: `Pick one below${next.length > 1 ? ` or ask ${next.length} at once` : ""}` },
            ]}
          />
        </section>

        <section className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 sm:p-8">
          <h2 className="font-display text-2xl leading-8 font-semibold text-ink">Next nearest eligible donors</h2>
          {next.length === 0 ? (
            <p className="text-sm leading-5 text-ink-muted">No other donor can give today. Alert everyone with an urgent request, or try a licensed blood bank.</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {next.map((donor, i) => (
                <li key={donor.id} className="flex flex-wrap items-center gap-4 rounded-md bg-paper p-4">
                  <DonorAvatar name={donor.name} />
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base leading-6 font-semibold text-ink">{donor.name}</span>
                      <GroupBadge group={donor.bloodGroup} />
                      {donor.phoneVerified && <Badge tone="green">Phone verified</Badge>}
                    </div>
                    <p className="text-sm leading-5 text-ink-muted">
                      {donor.distanceKm} km from {request.hospitalShort}
                      {donor.bloodGroup !== request.bloodGroup && " · compatible"}
                    </p>
                  </div>
                  <AskMoreButton code={request.code} donorIds={[donor.id]} label="Ask to donate" tone={i === 0 ? "red" : "ink"} className="w-full sm:w-auto" />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <div className="flex flex-col gap-6">
        {view.isOwner && next.length > 1 && (
          <section className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
            <h2 className="text-lg leading-7 font-semibold text-ink">Ask several at once</h2>
            <p className="text-sm leading-5 text-ink-muted">
              Send your request to the {next.length} nearest eligible donors. The first to say yes gets your number — no waiting on one person at a time.
            </p>
            <AskMoreButton code={request.code} donorIds={next.map((d) => d.id)} label={`Ask ${next.length} donors at once`} tone="red" arrow />
            <Link
              href={`${routes.request}?${new URLSearchParams({ group: request.bloodGroup, district: request.district, hospital: request.hospital })}`}
              className="inline-flex h-12 items-center justify-center rounded-sm border border-ink-4 bg-white px-6 font-semibold text-ink hover:border-ink"
            >
              Alert all {view.alertableCount} compatible donors
            </Link>
          </section>
        )}
        <section className={card}>
          <h2 className="text-lg leading-7 font-semibold text-ink">Why did {name} say no?</h2>
          <p className="text-sm leading-5 text-ink-muted">We don’t ask donors for a reason. Saying no without pressure keeps them willing to help next time.</p>
        </section>
        <FraudTip />
        <Link href={backHref} className="self-start text-sm leading-5 font-medium text-ink-muted hover:text-ink hover:underline">
          Back to results
        </Link>
      </div>
    </>
  );
}

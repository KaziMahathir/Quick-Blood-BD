import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { initialsOf } from "@/components/ui/Avatar";
import { Badge, displayGroup, GroupBadge } from "@/components/ui/Badge";
import { FraudTip } from "@/components/ui/FraudTip";
import { routes } from "@/config/site";
import { AskDonorPanel } from "@/features/blood-requests/components/AskDonorPanel";
import { donorSearchQuery, parseDonorSearchParams } from "@/features/donors/lib/search-params";
import { getDonor, searchEligibleDonors } from "@/features/donors/services/donor.service";
import { compatibleDonorGroups } from "@/lib/blood/compatibility";
import { isEligibleOn, nextEligibleDate } from "@/lib/eligibility/donation-interval";
import { formatDate, formatMonthYear, formatTime } from "@/lib/format/date";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const donor = await getDonor((await params).id);
  return { title: donor ? `${donor.name} · ${donor.bloodGroup} donor` : "Donor" };
}

const DAY = 24 * 60 * 60 * 1000;

/** "7 months" / "3 weeks" / "Never" since the last donation. */
function sinceLabel(date: Date | null, now = new Date()): string {
  if (!date) return "First time";
  const days = Math.floor((now.getTime() - date.getTime()) / DAY);
  const months = Math.floor(days / 30.44);
  if (months >= 1) return `${months} month${months === 1 ? "" : "s"}`;
  const weeks = Math.max(1, Math.floor(days / 7));
  return `${weeks} week${weeks === 1 ? "" : "s"}`;
}

/** "today, 7:10 PM" or "4 Dec 2026". */
function whenLabel(date: Date, now = new Date()): string {
  return now.getTime() - date.getTime() < DAY ? `today, ${formatTime(date)}` : formatDate(date);
}

/** A3 v3 · Donor profile: who the donor is, what we checked, and the ask form. */
export default async function DonorPage({ params, searchParams }: Props) {
  const [{ id }, rawQuery] = await Promise.all([params, searchParams]);
  const donor = await getDonor(id);
  if (!donor) notFound();

  const hasSearch = typeof rawQuery.group === "string";
  const query = parseDonorSearchParams({ district: donor.district, ...rawQuery });
  // The patient's group: from the search when it can receive from this donor, otherwise the donor's own group.
  const patientGroup = hasSearch && compatibleDonorGroups(query.group).includes(donor.bloodGroup) ? query.group : donor.bloodGroup;
  const firstName = donor.name.split(" ")[0] ?? donor.name;
  const canGiveToday = donor.available && isEligibleOn(donor.lastDonation);
  const nextDate = nextEligibleDate(donor.lastDonation);
  const from = query.hospital ? query.hospital.replace(/\s+Hospital$/i, "") : null;

  const back = hasSearch
    ? {
        href: `${routes.find}?${donorSearchQuery(query)}`,
        label: `Back to ${(await searchEligibleDonors(query)).donors.length} donors for ${displayGroup(query.group)} in ${query.district}`,
      }
    : { href: routes.find, label: "Back to results" };

  const stats = [
    { value: String(donor.donationCount), label: "donations through Quick Blood" },
    { value: sinceLabel(donor.lastDonation), label: donor.lastDonation ? "since last donation" : "donation coming up" },
    donor.replyMinutes
      ? { value: `${donor.replyMinutes} min`, label: "usual reply time" }
      : { value: donor.usuallyFree, label: "usually free" },
    { value: `Up to ${donor.travelKm} km`, label: "willing to travel" },
  ];

  const checks = [
    donor.phoneVerified && `Phone number verified with a one-time code${donor.phoneVerifiedAt ? ` · ${formatMonthYear(donor.phoneVerifiedAt)}` : ""}`,
    donor.eligibilityCheckedAt && `Answered the eligibility questions · ${formatDate(donor.eligibilityCheckedAt)}`,
    donor.available && `Switched availability on${donor.availableSince ? ` · ${whenLabel(donor.availableSince)}` : ""}`,
  ].filter(Boolean) as string[];

  return (
    <div className="bg-paper">
      <Container className="pt-6 sm:pt-8">
        <Link href={back.href} className="inline-flex items-center gap-2 text-sm leading-5 font-medium text-ink-2 hover:text-ink">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ui/arrow-left.svg" alt="" width={20} height={20} />
          {back.label}
        </Link>
      </Container>
      <Container className="grid items-start gap-6 pt-6 pb-16 lg:grid-cols-[minmax(0,864fr)_minmax(0,432fr)] lg:pb-[120px]">
        <div className="flex min-w-0 flex-col gap-6">
          <section className="flex flex-col gap-6 rounded-2xl border border-line bg-white p-5 sm:p-8">
            <div className="flex items-center gap-4 sm:gap-6">
              <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-full bg-forest-soft font-display text-2xl leading-8 font-semibold text-forest sm:size-20">
                {initialsOf(donor.name)}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="font-display text-[32px] leading-10 font-semibold tracking-[-0.5px] text-ink sm:text-[44px] sm:leading-[52px]">{donor.name}</h1>
                  <GroupBadge group={donor.bloodGroup} />
                </div>
                <p className="text-base leading-6 text-ink-muted">
                  {donor.area}, {donor.district} · {donor.distanceKm} km {from ? `from ${from}` : "away"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {canGiveToday ? (
                    <Badge tone="green">Eligible today</Badge>
                  ) : (
                    <Badge tone="neutral">{nextDate ? `Can give from ${formatDate(nextDate)}` : "Not available today"}</Badge>
                  )}
                  {donor.phoneVerified && <Badge tone="neutral">Phone verified</Badge>}
                </div>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-4 border-t border-line pt-6 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <dt className="text-sm leading-5 text-ink-muted">{stat.label}</dt>
                  <dd className="order-first font-display text-2xl leading-8 font-semibold text-ink">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="flex flex-col gap-4 rounded-md border border-line bg-white p-6">
            <h2 className="text-lg leading-7 font-semibold text-ink">What we checked</h2>
            <ul className="flex flex-col gap-4">
              {checks.map((check) => (
                <li key={check} className="flex items-start gap-3 text-base leading-6 text-ink-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/ui/check-20.svg" alt="" width={20} height={20} className="mt-0.5 shrink-0" />
                  {check}
                </li>
              ))}
            </ul>
            <p className="text-sm leading-5 text-ink-muted">We never show a donor’s age, home address or phone number on their profile.</p>
          </section>
          <Link href={routes.contact} className="self-start text-sm leading-5 font-medium text-ink-2 hover:text-ink hover:underline">
            Something wrong with this profile? Report it →
          </Link>
        </div>

        <div className="flex flex-col gap-6">
          {canGiveToday ? (
            <AskDonorPanel donorId={donor.id} firstName={firstName} bloodGroup={patientGroup} hospital={query.hospital} district={query.district} />
          ) : (
            <section className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-6">
              <h2 className="font-display text-2xl leading-8 font-semibold text-ink">{firstName} can’t donate today</h2>
              <p className="text-sm leading-5 text-ink-muted">
                {nextDate ? `${firstName} can give again from ${formatDate(nextDate)}.` : `${firstName} has switched availability off.`} Other donors near you can
                give today.
              </p>
              <Link href={back.href} className="inline-flex h-12 items-center justify-center rounded-sm bg-ink px-6 font-semibold text-white hover:bg-black">
                See donors who can give today
              </Link>
            </section>
          )}
          <FraudTip />
        </div>
      </Container>
    </div>
  );
}

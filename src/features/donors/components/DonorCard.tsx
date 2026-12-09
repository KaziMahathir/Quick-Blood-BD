import Link from "next/link";
import { initialsOf } from "@/components/ui/Avatar";
import { Badge, GroupBadge } from "@/components/ui/Badge";
import { routes } from "@/config/site";
import { monthsAgo } from "@/lib/format/date";
import type { Donor } from "../types";

interface DonorCardProps {
  donor: Donor;
  /** What the distance is measured from: long form for desktop ("Dhaka Medical College"), short for mobile ("DMCH"). */
  from: { long: string; short: string };
  /** True when the donor's group differs from the patient's (e.g. O− for a B− patient). */
  compatible: boolean;
  /** The current search as a query string, carried to the profile so it can prefill the ask. */
  searchQuery?: string;
}

/** "7 months ago" → "7 mo ago" for the tight mobile meta line. */
const shortMonths = (date: Date) => monthsAgo(date).replace(/ months?/, " mo");

/**
 * QBBD v3 "Donor card". Desktop: one row with an ink button (A2 v3).
 * Mobile 430: verified badge beside the name, short meta, full-width red button (M-A2).
 * The whole card opens the donor's profile.
 */
export function DonorCard({ donor, from, compatible, searchQuery }: DonorCardProps) {
  const lastGave = donor.lastDonation ? `Last gave ${monthsAgo(donor.lastDonation)}` : "First-time donor";
  const mobileTail = compatible
    ? `compatible · ${donor.lastDonation ? shortMonths(donor.lastDonation) : "first-time"}`
    : donor.lastDonation
      ? `last gave ${shortMonths(donor.lastDonation)}`
      : "first-time donor";

  return (
    <Link
      href={searchQuery ? `${routes.donor(donor.id)}?${searchQuery}` : routes.donor(donor.id)}
      className="group flex flex-wrap items-center gap-4 rounded-md border border-line bg-white p-4 transition-colors hover:border-ink-4 sm:flex-nowrap sm:p-6"
    >
      <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-forest-soft text-base leading-6 font-semibold text-forest">
        {initialsOf(donor.name)}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1 sm:gap-2">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-base leading-6 font-semibold text-ink sm:text-lg sm:leading-7">{donor.name}</span>
          <GroupBadge group={donor.bloodGroup} />
          {donor.verified && (
            <Badge tone="green" className="sm:hidden">
              Verified
            </Badge>
          )}
        </span>
        <span className="text-sm leading-5 text-ink-muted sm:hidden">
          {donor.distanceKm} km from {from.short} · {mobileTail}
        </span>
        <span className="hidden text-sm leading-5 text-ink-muted sm:block">
          {donor.area} · {donor.distanceKm} km from {from.long} · {lastGave}
        </span>
        <span className="hidden flex-wrap gap-2 sm:flex">
          <Badge tone="green">Eligible today</Badge>
          {donor.phoneVerified && <Badge tone="neutral">Phone verified</Badge>}
        </span>
      </span>
      {/* Visual button only: the card itself is the link. Red on mobile (M-A2), ink on desktop (A2 v3). */}
      <span className="inline-flex h-12 w-full items-center justify-center rounded-sm bg-brand px-6 text-base leading-6 font-semibold whitespace-nowrap text-white transition-colors group-hover:bg-brand-strong sm:w-auto sm:bg-ink sm:group-hover:bg-black">
        Ask to donate
      </span>
    </Link>
  );
}

import Link from "next/link";
import { initialsOf } from "@/components/ui/Avatar";
import { CheckCircle2, MapPin } from "lucide-react";
import { routes } from "@/config/site";
import { monthsAgo } from "@/lib/format/date";
import type { Donor } from "../types";

interface DonorCardProps {
  donor: Donor;
  from: { long: string; short: string };
  compatible: boolean;
  searchQuery?: string;
}

const shortMonths = (date: Date) => monthsAgo(date).replace(/ months?/, " mo");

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
      className="group flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs transition-all hover:border-slate-300 hover:shadow-md sm:flex-nowrap sm:p-5"
    >
      <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-[#FDF2F4] border border-[#F5D6DC] font-display text-sm font-bold text-[#B91130]">
        {initialsOf(donor.name)}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1 sm:gap-1.5">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-base leading-6 font-bold text-slate-950 sm:text-lg">{donor.name}</span>
          <span className="px-2.5 py-0.5 rounded-lg bg-[#E11D48] text-white text-xs font-bold">
            {donor.bloodGroup}
          </span>
          {donor.verified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
              <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
              Verified
            </span>
          )}
        </span>
        <span className="flex items-center gap-1 text-xs sm:text-sm text-slate-500 sm:hidden">
          <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          {donor.distanceKm} km from {from.short} · {mobileTail}
        </span>
        <span className="hidden items-center gap-1.5 text-xs sm:text-sm text-slate-500 sm:flex">
          <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-400" aria-hidden="true" />
          {donor.area} · {donor.distanceKm} km from {from.long} · {lastGave}
        </span>
        <span className="hidden flex-wrap gap-2 sm:flex">
          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
            Eligible today
          </span>
          {donor.phoneVerified && (
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
              Phone verified
            </span>
          )}
        </span>
      </span>
      <span className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#A61B23] px-5 text-sm font-semibold whitespace-nowrap text-white transition-colors group-hover:bg-[#8A141B] sm:w-auto sm:bg-[#0F172A] sm:group-hover:bg-[#1E293B]">
        Ask to donate
      </span>
    </Link>
  );
}

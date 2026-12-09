import { displayGroup } from "@/components/ui/Badge";
import { FilterChipLink } from "@/components/ui/FilterChip";
import { routes } from "@/config/site";
import { donorSearchQuery, type DonorSearchParams } from "../lib/search-params";
import type { Donor, DonorSort } from "../types";
import { DonorCard } from "./DonorCard";

interface DonorResultsProps {
  donors: Donor[];
  query: DonorSearchParams;
  /** Where distances are measured from, long ("Dhaka Medical College") and short ("DMCH"). */
  from: { long: string; short: string };
  restingCount: number;
  searchedGroups: readonly string[];
}

/** Results column: sort chips, donor rows, and (desktop) why the list is short. */
export function DonorResults({ donors, query, from, restingCount, searchedGroups }: DonorResultsProps) {
  const group = displayGroup(query.group);
  const sorts: { value: DonorSort; label: string; short: string }[] = [
    { value: "Nearest first", label: "Nearest first", short: "Nearest" },
    { value: "Verified only", label: "Verified only", short: "Verified" },
    { value: "Exact group only", label: `Exact group (${group}) only`, short: `Only ${group}` },
  ];
  const groups = searchedGroups.map(displayGroup).join(" and ");

  return (
    <>
      <nav aria-label="Sort and filter" className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        <span className="hidden items-center gap-2 text-sm leading-5 font-medium text-ink-muted sm:flex">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ui/sort.svg" alt="" width={20} height={20} />
          Sort &amp; filter
        </span>
        {sorts.map((sort) => (
          <FilterChipLink
            key={sort.value}
            href={`${routes.find}?${donorSearchQuery({ ...query, sort: sort.value })}`}
            selected={query.sort === sort.value}
            scroll={false}
            replace
          >
            <span className="sm:hidden">{sort.short}</span>
            <span className="hidden sm:inline">{sort.label}</span>
          </FilterChipLink>
        ))}
      </nav>
      <ul className="flex flex-col gap-3">
        {donors.map((donor) => (
          <li key={donor.id}>
            <DonorCard donor={donor} from={from} compatible={donor.bloodGroup !== query.group} searchQuery={donorSearchQuery(query)} />
          </li>
        ))}
      </ul>
      {restingCount > 0 && (
        <p className="hidden rounded-md border border-line bg-white p-4 text-sm leading-5 text-ink-muted sm:block">
          Why only {donors.length}? We show donors who switched availability on, are eligible today and match your group. {restingCount} other {groups}{" "}
          donor{restingCount === 1 ? " is" : "s are"} in {query.district} resting after a recent donation.
        </p>
      )}
    </>
  );
}

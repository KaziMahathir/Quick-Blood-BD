import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { displayGroup } from "@/components/ui/Badge";
import { routes } from "@/config/site";
import { findBloodSources } from "@/features/blood-banks/services/blood-bank.service";
import { findHospital } from "@/features/blood-requests/data/hospitals";
import { DonorResults } from "@/features/donors/components/DonorResults";
import { NoMatchOptions } from "@/features/donors/components/NoMatchOptions";
import { ResultsAside } from "@/features/donors/components/ResultsAside";
import { SearchSummaryBar } from "@/features/donors/components/SearchSummaryBar";
import { parseDonorSearchParams } from "@/features/donors/lib/search-params";
import { searchEligibleDonors } from "@/features/donors/services/donor.service";
import { isRhNegative } from "@/lib/blood/blood-groups";
import { neighbouringDistricts } from "@/lib/geo/bangladesh";

export const metadata: Metadata = { title: "Find blood — eligible donors" };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/** "Dhaka Medical College Hospital" → "Dhaka Medical College", as the design shortens it. */
const shortHospital = (name: string) => name.replace(/\s+Hospital$/i, "");

/** A2 v3 · Results (desktop) and M-A2 · Results (430): donors who can give today. */
export default async function FindBloodPage({ searchParams }: Props) {
  const query = parseDonorSearchParams(await searchParams);
  const { donors, searchedGroups, restingCount } = await searchEligibleDonors(query);

  if (donors.length === 0) {
    const sources = await findBloodSources(query.district);
    return (
      <>
        <PageHeader
          back={{ href: routes.home, label: "New search" }}
          title={`No eligible ${query.group} donor in ${query.district} today`}
          description={
            <p className="type-lead !mt-2">
              {isRhNegative(query.group)
                ? `${query.group} is a rare group: all Rh-negative groups together are about 3.9% of people in Bangladesh. `
                : ""}
              Here is what still works, fastest first.
            </p>
          }
        />
        <NoMatchOptions
          group={query.group}
          district={query.district}
          nearbyDistricts={neighbouringDistricts(query.district)}
          licensed={sources.licensed}
          voluntary={sources.voluntary}
        />
      </>
    );
  }

  const group = displayGroup(query.group);
  const hospital = query.hospital ? findHospital(query.hospital) : undefined;
  const from = query.hospital
    ? { long: shortHospital(query.hospital), short: hospital?.short ?? shortHospital(query.hospital) }
    : { long: `central ${query.district}`, short: `central ${query.district}` };
  const others = searchedGroups.filter((g) => g !== query.group).map(displayGroup);
  const allGroups = searchedGroups.map(displayGroup).join(" & ");
  const requestParams = new URLSearchParams({ group: query.group, district: query.district });
  if (query.hospital) requestParams.set("hospital", query.hospital);

  return (
    <div className="bg-paper">
      <div className="hidden sm:block">
        <SearchSummaryBar query={{ ...query, hospital: query.hospital && shortHospital(query.hospital) }} />
      </div>
      <Container className="grid items-start gap-3 pt-4 pb-10 sm:gap-6 sm:pt-12 sm:pb-16 lg:grid-cols-[minmax(0,864fr)_minmax(0,432fr)] lg:pb-[120px]">
        <div className="flex min-w-0 flex-col gap-3 sm:gap-6">
          {/* Mobile summary card (M-A2). */}
          <div className="flex items-center gap-3 rounded-md border border-line bg-white px-4 py-3 sm:hidden">
            <div className="flex min-w-0 flex-1 flex-col">
              <h1 className="text-base leading-6 font-semibold text-ink">
                {group} · {query.district} · {donors.length} eligible today
              </h1>
              {others.length > 0 && <p className="text-sm leading-5 text-forest">Including compatible {others.join(", ")} donors</p>}
            </div>
            <Link href={`${routes.home}#search`} className="py-2 text-sm leading-5 font-medium text-ink hover:underline">
              Edit
            </Link>
          </div>
          <header className="hidden flex-col gap-2 sm:flex">
            <p className="text-xs leading-4 font-semibold tracking-[1px] text-ink-muted uppercase">Results · updated just now</p>
            <h1 className="font-display text-[44px] leading-[52px] font-semibold tracking-[-0.5px] text-ink">
              {donors.length} donor{donors.length === 1 ? "" : "s"} can give today
            </h1>
            <p className="text-lg leading-7 text-ink-muted">
              {group} in {query.district}, nearest to {from.long} first.
              {others.length > 0 && ` ${others.join(", ")} donors are included because ${others.join(", ")} can give to ${group}.`}
            </p>
          </header>
          <DonorResults donors={donors} query={query} from={from} restingCount={restingCount} searchedGroups={searchedGroups} />
        </div>
        <ResultsAside requestHref={`${routes.request}?${requestParams.toString()}`} district={query.district} groups={allGroups} near={from.short} />
      </Container>
    </div>
  );
}

import type { BloodGroup } from "@/lib/blood/blood-groups";
import { compatibleDonorGroups } from "@/lib/blood/compatibility";
import { isEligibleOn } from "@/lib/eligibility/donation-interval";
import { DIVISIONS, divisionOf, type Division } from "@/lib/geo/bangladesh";
import { donorRepository } from "@/server/repositories/donor.repository";
import type { Donor, DonorSort } from "../types";

export interface DonorSearchInput {
  group: BloodGroup;
  district: string;
  sort: DonorSort;
}

export interface DonorSearchResult {
  donors: Donor[];
  /** Groups that were searched, the patient's own first. */
  searchedGroups: readonly BloodGroup[];
  /** Compatible, switched-on donors in the district who are still inside their rest interval. */
  restingCount: number;
}

/** Donors who can give today: switched on, past the 120-day interval, and a compatible group. */
export async function searchEligibleDonors({ group, district, sort }: DonorSearchInput, today = new Date()): Promise<DonorSearchResult> {
  const searchedGroups = sort === "Exact group only" ? [group] : compatibleDonorGroups(group);
  const candidates = await donorRepository.findMany({ district, bloodGroups: searchedGroups, availableOnly: true });

  const eligible = candidates.filter((donor) => isEligibleOn(donor.lastDonation, today));
  const donors = eligible
    .filter((donor) => sort !== "Verified only" || donor.verified)
    .sort((a, b) => a.distanceKm - b.distanceKm);

  return { donors, searchedGroups, restingCount: candidates.length - eligible.length };
}

export async function getDonor(id: string): Promise<Donor | null> {
  return donorRepository.findById(id);
}

/** How many donors a broadcast for `group` in `district` would alert right now. */
export async function countAlertableDonors(group: BloodGroup, district: string, today = new Date()): Promise<number> {
  const donors = await donorRepository.findMany({ district, bloodGroups: compatibleDonorGroups(group), availableOnly: true });
  return donors.filter((donor) => isEligibleOn(donor.lastDonation, today)).length;
}

/** Registered donors per division, for the map. */
export async function countDonorsByDivision(): Promise<Record<Division, number>> {
  const counts = Object.fromEntries(DIVISIONS.map((division) => [division, 0])) as Record<Division, number>;
  for (const donor of await donorRepository.findMany()) {
    const division = divisionOf(donor.district);
    if (division) counts[division] += 1;
  }
  return counts;
}

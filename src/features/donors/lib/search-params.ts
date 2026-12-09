import { isBloodGroup, type BloodGroup } from "@/lib/blood/blood-groups";
import { isDistrict } from "@/lib/geo/bangladesh";
import { DONOR_SORTS, type DonorSort } from "../types";

export interface DonorSearchParams {
  group: BloodGroup;
  district: string;
  /** Optional hospital name from the home search; distances are described relative to it. */
  hospital: string | null;
  sort: DonorSort;
}

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

/** Parses /find?group=&district=&hospital=&sort= with safe defaults for anything missing or invalid. */
export function parseDonorSearchParams(params: Record<string, string | string[] | undefined>): DonorSearchParams {
  const group = first(params.group);
  const district = first(params.district);
  const hospital = first(params.hospital)?.trim().slice(0, 120);
  const sort = first(params.sort);
  return {
    group: isBloodGroup(group) ? group : "B-",
    district: isDistrict(district) ? district : "Dhaka",
    hospital: hospital ? hospital : null,
    sort: (DONOR_SORTS as readonly string[]).includes(sort ?? "") ? (sort as DonorSort) : "Nearest first",
  };
}

/** Builds a /find query string; the default sort is left out so links stay short. */
export function donorSearchQuery(params: DonorSearchParams): string {
  const query = new URLSearchParams({ group: params.group, district: params.district });
  if (params.hospital) query.set("hospital", params.hospital);
  if (params.sort !== "Nearest first") query.set("sort", params.sort);
  return query.toString();
}

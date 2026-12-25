import type { BloodGroup } from "@/lib/blood/blood-groups";

export interface Donor {
  id: string;
  name: string;
  bloodGroup: BloodGroup;
  district: string;
  /** Neighbourhood shown on cards, e.g. "Shahbag". */
  area: string;
  /** Distance from the district's main hospital area, until real geolocation lands. */
  distanceKm: number;
  lastDonation: Date | null;
  donationCount: number;
  phoneVerified: boolean;
  /** Verified = phone confirmed and at least one donation recorded by a partner blood bank. */
  verified: boolean;
  /** Donor-controlled switch; when off they get no alerts and don't appear in search. */
  available: boolean;
  usuallyFree: string;
  travelKm: number;
  profileSteps?: string[];
  /** Median minutes to answer a request, once we have a few answers. */
  replyMinutes?: number;
  /** When the phone number was confirmed with a one-time code. */
  phoneVerifiedAt?: Date;
  /** When the donor last answered the eligibility questions. */
  eligibilityCheckedAt?: Date;
  /** When the donor last switched availability on. */
  availableSince?: Date;
}

/** What the public may see about a donor. The phone number never leaves the server. */
export type PublicDonor = Omit<Donor, "available">;

export type DonorSort = "Nearest first" | "Verified only" | "Exact group only";
export const DONOR_SORTS: readonly DonorSort[] = ["Nearest first", "Verified only", "Exact group only"];

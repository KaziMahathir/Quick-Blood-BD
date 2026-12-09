import type { BloodGroup } from "@/lib/blood/blood-groups";

export const URGENCY_OPTIONS = ["Within 3 hours", "Today", "By 8 AM tomorrow"] as const;
export type Urgency = (typeof URGENCY_OPTIONS)[number];

export type RequestStatus = "open" | "fulfilled" | "cancelled";

/**
 * A donor's part in a request. "asked" = the seeker asked this donor directly and is waiting;
 * "declined" = the donor said they can't make it. The rest mean the donor committed.
 */
export type ResponseStatus = "asked" | "declined" | "confirmed" | "on-the-way" | "donated";

/** Statuses where the donor has said yes. */
export const COMMITTED_STATUSES: readonly ResponseStatus[] = ["confirmed", "on-the-way", "donated"];

export interface DonorResponse {
  donorId: string;
  donorName: string;
  bloodGroup: BloodGroup;
  distanceKm: number;
  status: ResponseStatus;
  /** When the seeker asked this donor (direct asks only). */
  askedAt?: Date;
  /** When the donor said yes or no. */
  respondedAt?: Date;
}

/** "broadcast" alerts every matching donor (Flow B); "direct" asks named donors from search results (Flow A). */
export type RequestKind = "broadcast" | "direct";

export interface BloodRequest {
  id: string;
  kind: RequestKind;
  /** Short public code used in the share link, e.g. "B7K2". */
  code: string;
  bloodGroup: BloodGroup;
  units: number;
  hospital: string;
  /** Short hospital name for cards, e.g. "DMCH". */
  hospitalShort: string;
  area: string;
  district: string;
  reason: string | null;
  ward: string | null;
  details: string | null;
  urgency: Urgency;
  neededBy: Date;
  createdAt: Date;
  alertedCount: number;
  viewCount: number;
  status: RequestStatus;
  closedAt: Date | null;
  ownerId: string;
  /** Kept server-side for the private line; never sent to the browser. */
  contactPhone: string;
  responses: DonorResponse[];
}

/** Everything about a request that's safe to show publicly. */
export type PublicBloodRequest = Omit<BloodRequest, "contactPhone" | "ownerId">;

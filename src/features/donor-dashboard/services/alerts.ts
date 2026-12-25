import type { BloodRequest } from "@/features/blood-requests/types";
import type { Donor } from "@/features/donors/types";
import { isEligibleOn } from "@/lib/eligibility/donation-interval";

export function matchingAlerts(donor: Donor, requests: BloodRequest[], now = new Date()) {
  if (!donor.available || !isEligibleOn(donor.lastDonation, now)) return [];
  return requests
    .filter(r => r.status === "open" && r.neededBy > now && r.ownerId !== donor.id &&
      r.bloodGroup === donor.bloodGroup && (r.kind === "broadcast" ||
        r.responses.some(reply => reply.donorId === donor.id && reply.status === "asked")))
    .map(({ code, hospital, bloodGroup, createdAt }) => ({ code, hospital, bloodGroup, timestamp: createdAt.getTime() }));
}

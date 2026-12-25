import { canDonate } from "@/lib/blood/compatibility";
import { daysUntilEligible, isEligibleOn, nextEligibleDate, recoveryProgress } from "@/lib/eligibility/donation-interval";
import { bloodRequestRepository } from "@/server/repositories/blood-request.repository";
import { donationRepository } from "@/server/repositories/donation.repository";
import { donorRepository } from "@/server/repositories/donor.repository";
import type { Donor } from "@/features/donors/types";
import type { Donation } from "../types";

export interface MatchingRequest {
  code: string;
  bloodGroup: string;
  units: number;
  hospital: string;
  urgency: string;
}

export interface DonorDashboard {
  donor: Donor;
  eligibleNow: boolean;
  nextEligible: Date | null;
  daysLeft: number;
  recovery: number;
  donations: Donation[];
  firstDonation: Date | null;
  /** Open requests in the donor's district that their group can help. */
  matchingRequests: MatchingRequest[];
}

export async function getDonorDashboard(donorId: string, today = new Date()): Promise<DonorDashboard | null> {
  const donor = await donorRepository.findById(donorId);
  if (!donor) return null;

  const [donations, open] = await Promise.all([
    donationRepository.findByDonor(donorId),
    bloodRequestRepository.findMany({ status: "open" }),
  ]);

  const matchingRequests = open
    .filter(r => r.neededBy > today && (r.kind === "broadcast" || r.responses.some(item => item.donorId === donorId && item.status === "asked")))
    .filter((r) => r.district === donor.district && r.ownerId !== donorId && canDonate(donor.bloodGroup, r.bloodGroup))
    .map((r) => ({ code: r.code, bloodGroup: r.bloodGroup, units: r.units, hospital: r.hospital, urgency: r.urgency }));

  return {
    donor,
    eligibleNow: isEligibleOn(donor.lastDonation, today),
    nextEligible: nextEligibleDate(donor.lastDonation),
    daysLeft: daysUntilEligible(donor.lastDonation, today),
    recovery: recoveryProgress(donor.lastDonation, today),
    donations,
    firstDonation: donations.at(-1)?.date ?? null,
    matchingRequests,
  };
}

export async function setDonorAvailability(donorId: string, available: boolean): Promise<boolean> {
  return (await donorRepository.update(donorId, { available })) !== null;
}

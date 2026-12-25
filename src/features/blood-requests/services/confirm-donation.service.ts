import { canDonate } from "@/lib/blood/compatibility";
import { isEligibleOn } from "@/lib/eligibility/donation-interval";
import { bloodRequestRepository } from "@/server/repositories/blood-request.repository";
import { donorRepository } from "@/server/repositories/donor.repository";
import { confirmedCount } from "../lib/request-display";

export async function confirmBroadcastDonation(code: string, donorId: string, now = new Date()) {
  const [request, donor] = await Promise.all([
    bloodRequestRepository.findByCode(code),
    donorRepository.findById(donorId),
  ]);
  if (!request || !donor || request.kind !== "broadcast" || request.status !== "open" || request.neededBy <= now) {
    return { ok: false, message: "This request is no longer open." };
  }
  if (request.ownerId === donorId) return { ok: false, message: "You can't respond to your own request." };
  if (request.responses.some(response => response.donorId === donorId)) {
    return { ok: false, message: "You have already responded to this request." };
  }
  if (confirmedCount(request.responses) >= request.units) {
    return { ok: false, message: "This request already has enough donors." };
  }
  if (!donor.available || !canDonate(donor.bloodGroup, request.bloodGroup) || !isEligibleOn(donor.lastDonation, now)) {
    return { ok: false, message: "Your donor profile is not currently eligible for this request." };
  }

  await bloodRequestRepository.update(request.id, {
    responses: [...request.responses, {
      donorId,
      donorName: donor.name,
      bloodGroup: donor.bloodGroup,
      distanceKm: donor.distanceKm,
      status: "confirmed",
      respondedAt: now,
    }],
  });
  return { ok: true, message: "You confirmed. Your response is now shown on this request." };
}

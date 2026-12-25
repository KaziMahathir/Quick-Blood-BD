"use server";

import { getSignedInDonorId } from "@/server/auth/donor-auth";
import { donorRepository } from "@/server/repositories/donor.repository";
import { bloodRequestRepository } from "@/server/repositories/blood-request.repository";
import { matchingAlerts } from "../services/alerts";

export async function loadAlerts() {
  const id = await getSignedInDonorId();
  const donor = id && await donorRepository.findById(id);
  if (!donor || !donor.available) return [];
  return matchingAlerts(donor, await bloodRequestRepository.findMany({ status: "open", bloodGroup: donor.bloodGroup }));
}

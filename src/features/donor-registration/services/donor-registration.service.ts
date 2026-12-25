import { donorRepository } from "@/server/repositories/donor.repository";
import type { DonorRegistrationInput } from "../schemas/donor-registration.schema";

/**
 * Creates the public profile. The mobile number is stored separately.
 */
export async function registerDonor(input: Omit<DonorRegistrationInput, "phone">, id = `donor-${crypto.randomUUID()}`): Promise<{ id: string }> {
  await donorRepository.create({
    id,
    name: input.name.trim(),
    bloodGroup: input.bloodGroup,
    district: input.district,
    area: input.district,
    distanceKm: 0,
    lastDonation: input.lastDonation,
    donationCount: 0,
    phoneVerified: false,
    verified: false,
    available: input.available,
    usuallyFree: "Any time",
    travelKm: 15,
  });
  return { id };
}


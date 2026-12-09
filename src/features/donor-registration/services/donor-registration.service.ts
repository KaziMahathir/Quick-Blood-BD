import { donorRepository } from "@/server/repositories/donor.repository";
import type { DonorRegistrationInput } from "../schemas/donor-registration.schema";

/** Short public name: "Tanvir Hossain" → "Tanvir H." */
export function publicName(fullName: string): string {
  const [first, ...rest] = fullName.trim().split(/\s+/);
  const last = rest.at(-1);
  return last ? `${first} ${last.charAt(0).toUpperCase()}.` : (first ?? fullName);
}

/**
 * Creates an unverified donor profile. Phone verification (OTP) and the private
 * phone store come with the backend; the number is not kept in the prototype.
 */
export async function registerDonor(input: DonorRegistrationInput): Promise<{ id: string }> {
  const id = `donor-${crypto.randomUUID()}`;
  await donorRepository.create({
    id,
    name: publicName(input.name),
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

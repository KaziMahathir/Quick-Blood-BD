"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { donorRegistrationSchema } from "@/features/donor-registration/schemas/donor-registration.schema";
import { getSignedInDonorId } from "@/server/auth/donor-auth";
import { donorContactRepository } from "@/server/repositories/donor-contact.repository";
import { donorRepository } from "@/server/repositories/donor.repository";
import { times } from "../profile";

const change = z.discriminatedUnion("field", [
  z.object({ field: z.literal("district"), value: donorRegistrationSchema.shape.district }),
  z.object({ field: z.literal("area"), value: z.string().trim().min(2).max(60).refine(v => !/\d{7}/.test(v)) }),
  z.object({ field: z.literal("usuallyFree"), value: z.string().refine(v => times.includes(v)) }),
  z.object({ field: z.literal("travelKm"), value: z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int().min(1).max(500)) }),
  z.object({ field: z.literal("lastDonation"), value: z.union([z.literal("never").transform(() => null),
    z.iso.date().pipe(donorRegistrationSchema.shape.lastDonation)]) }),
  z.object({ field: z.literal("hidden"), value: z.boolean() }),
]);

export async function updateProfile(field: string, value: string | boolean) {
  const id = await getSignedInDonorId();
  if (!id) return "Please sign in again.";
  const parsed = change.safeParse({ field, value });
  if (!parsed.success) return "Check your answer and try again.";
  const input = parsed.data;
  if (input.field === "hidden") {
    await donorContactRepository.setHidden(id, input.value);
  } else {
    const donor = await donorRepository.findById(id);
    if (!donor) return "Profile unavailable.";
    const done = new Set(donor.profileSteps);
    done.add(input.field);
    const moved = input.field === "district" && input.value !== donor.district;
    if (moved) done.delete("area");
    await donorRepository.update(id, {
      [input.field]: input.value,
      ...(moved ? { area: input.value } : {}),
      profileSteps: [...done],
    });
  }
  revalidatePath("/dashboard");
  return null;
}

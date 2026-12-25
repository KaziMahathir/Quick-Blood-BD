"use server";

import { revalidatePath } from "next/cache";
import { getSignedInDonorId } from "@/server/auth/donor-auth";
import { confirmBroadcastDonation } from "../services/confirm-donation.service";

export async function confirmDonationAction(code: string) {
  if (!/^[A-Z0-9]{4}$/.test(code)) return { ok: false, message: "Invalid request." };
  const donorId = await getSignedInDonorId();
  if (!donorId) return { ok: false, message: "Sign in as a donor to confirm." };
  const result = await confirmBroadcastDonation(code, donorId);
  if (result.ok) revalidatePath(`/r/${code}`);
  return result;
}

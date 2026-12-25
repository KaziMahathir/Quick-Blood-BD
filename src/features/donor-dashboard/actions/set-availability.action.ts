"use server";

import { revalidatePath } from "next/cache";
import { routes } from "@/config/site";
import { getSignedInDonorId } from "@/server/auth/donor-auth";
import { setDonorAvailability } from "../services/dashboard.service";

export async function setAvailabilityAction(available: boolean): Promise<{ ok: boolean }> {
  if (typeof available !== "boolean") return { ok: false };
  const donorId = await getSignedInDonorId();
  if (!donorId) return { ok: false };
  const ok = await setDonorAvailability(donorId, available);
  revalidatePath(routes.dashboard);
  return { ok };
}

"use server";

import { revalidatePath } from "next/cache";
import { routes } from "@/config/site";
import { getCurrentUser } from "@/server/auth/session";
import { setDonorAvailability } from "../services/dashboard.service";

export async function setAvailabilityAction(available: boolean): Promise<{ ok: boolean }> {
  if (typeof available !== "boolean") return { ok: false };
  const user = await getCurrentUser();
  const ok = await setDonorAvailability(user.id, available);
  revalidatePath(routes.dashboard);
  return { ok };
}

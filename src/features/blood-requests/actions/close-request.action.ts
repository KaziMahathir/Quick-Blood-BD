"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { routes } from "@/config/site";
import { getCurrentUser } from "@/server/auth/session";
import { closeBloodRequest } from "../services/blood-request.service";

const closeSchema = z.object({
  code: z.string().regex(/^[A-Z0-9]{4}$/),
  outcome: z.enum(["fulfilled", "cancelled"]),
});

export async function closeRequestAction(code: string, outcome: "fulfilled" | "cancelled"): Promise<{ ok: boolean; message?: string }> {
  const parsed = closeSchema.safeParse({ code, outcome });
  if (!parsed.success) return { ok: false, message: "Invalid request." };

  const user = await getCurrentUser();
  const result = await closeBloodRequest(parsed.data.code, user.id, parsed.data.outcome);
  if (!result.ok) return { ok: false, message: result.reason };

  revalidatePath(routes.requestPage(parsed.data.code));
  revalidatePath(routes.myRequests);
  revalidatePath(routes.home);
  return { ok: true };
}

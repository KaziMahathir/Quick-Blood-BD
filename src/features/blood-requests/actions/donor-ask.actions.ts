"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { routes } from "@/config/site";
import { BLOOD_GROUPS } from "@/lib/blood/blood-groups";
import { fieldErrorsFrom, type FormState } from "@/lib/forms/form-state";
import { getSignedInDonorId } from "@/server/auth/donor-auth";
import { getCurrentUser } from "@/server/auth/session";
import { MAX_UNITS } from "../schemas/blood-request.schema";
import { askDonor, askMoreDonors, respondToAsk } from "../services/donor-ask.service";
import { URGENCY_OPTIONS } from "../types";

const codeSchema = z.string().regex(/^[A-Z0-9]{4}$/);
export async function answerRequest(code: string, form: FormData) {
  const id = await getSignedInDonorId();
  const choice = form.get("reply");
  if (!id || !codeSchema.safeParse(code).success || (choice !== "accept" && choice !== "decline")) return;
  await respondToAsk(code, id, choice === "accept");
  revalidatePath(routes.requestPage(code));
  revalidatePath(routes.dashboard);
}

const idSchema = z.string().min(1).max(80);

const askSchema = z.object({
  donorId: idSchema,
  bloodGroup: z.enum(BLOOD_GROUPS, { message: "Choose the patient’s blood group." }),
  units: z.coerce.number().int().min(1, "At least 1 bag.").max(MAX_UNITS, `At most ${MAX_UNITS} bags.`),
  urgency: z.enum(URGENCY_OPTIONS, { message: "Choose when the blood is needed." }),
  hospital: z.string().trim().min(3, "Enter the hospital name.").max(120, "Keep the hospital name under 120 characters."),
});

/** A3 "Ask {donor} to donate" form. On success goes to the request page (A4 waiting). */
export async function askDonorAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = askSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { status: "error", message: "Please fix the highlighted fields.", fieldErrors: fieldErrorsFrom(parsed.error) };

  const user = await getCurrentUser(true);
  const result = await askDonor(parsed.data, user);
  if (!result.ok) return { status: "error", message: result.reason, fieldErrors: {} };
  revalidatePath(routes.myRequests);
  redirect(routes.requestPage(result.code));
}

/** A4 "Ask both" / declined state "Ask 3 donors at once" / "Ask to donate" on a single alternative. */
export async function askMoreDonorsAction(code: string, donorIds: string[]): Promise<{ ok: boolean; message?: string }> {
  const parsed = z.object({ code: codeSchema, donorIds: z.array(idSchema).min(1).max(10) }).safeParse({ code, donorIds });
  if (!parsed.success) return { ok: false, message: "Invalid request." };
  const user = await getCurrentUser();
  const result = await askMoreDonors(parsed.data.code, user.id, parsed.data.donorIds);
  if (!result.ok) return { ok: false, message: result.reason };
  revalidatePath(routes.requestPage(parsed.data.code));
  return { ok: true };
}

/**
 * Development only: answer as the donor, so the waiting → accepted / declined screens can be
 * walked through before donor notifications exist. Refuses in production.
 */
export async function simulateDonorReplyAction(code: string, donorId: string, accept: boolean): Promise<{ ok: boolean; message?: string }> {
  if (process.env.NODE_ENV === "production" || !/^donor-[a-z]+$/.test(donorId)) return { ok: false, message: "Not available." };
  const parsed = z.object({ code: codeSchema, donorId: idSchema }).safeParse({ code, donorId });
  if (!parsed.success) return { ok: false, message: "Invalid request." };
  const result = await respondToAsk(parsed.data.code, parsed.data.donorId, accept);
  if (!result.ok) return { ok: false, message: result.reason };
  revalidatePath(routes.requestPage(parsed.data.code));
  return { ok: true };
}

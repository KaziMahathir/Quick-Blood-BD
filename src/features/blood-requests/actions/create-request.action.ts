"use server";

import { redirect } from "next/navigation";
import { routes } from "@/config/site";
import { fieldErrorsFrom, type FormState } from "@/lib/forms/form-state";
import { getCurrentUser } from "@/server/auth/session";
import { createBloodRequestSchema } from "../schemas/blood-request.schema";
import { createBloodRequest } from "../services/blood-request.service";

export async function createRequestAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = createBloodRequestSchema.safeParse({
    bloodGroup: formData.get("bloodGroup"),
    units: formData.get("units"),
    hospital: formData.get("hospital") ?? "",
    urgency: formData.get("urgency"),
    phone: formData.get("phone") ?? "",
    details: formData.get("details") ?? "",
  });
  if (!parsed.success) {
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors: fieldErrorsFrom(parsed.error) };
  }

  const user = await getCurrentUser(true);
  const request = await createBloodRequest(parsed.data, user.id);
  redirect(routes.requestPage(request.code));
}

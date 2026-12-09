"use server";

import { redirect } from "next/navigation";
import { routes } from "@/config/site";
import { fieldErrorsFrom, type FormState } from "@/lib/forms/form-state";
import { donorRegistrationSchema } from "../schemas/donor-registration.schema";
import { registerDonor } from "../services/donor-registration.service";

export async function registerDonorAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = donorRegistrationSchema.safeParse({
    name: formData.get("name") ?? "",
    phone: formData.get("phone") ?? "",
    bloodGroup: formData.get("bloodGroup"),
    district: formData.get("district"),
    lastDonation: formData.get("lastDonation") ?? "",
    available: formData.get("available") ?? "true",
  });
  if (!parsed.success) {
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors: fieldErrorsFrom(parsed.error) };
  }

  await registerDonor(parsed.data);
  redirect(routes.eligibility);
}

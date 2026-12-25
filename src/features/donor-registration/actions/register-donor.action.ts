"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { routes } from "@/config/site";
import { fieldErrorsFrom, type FormState } from "@/lib/forms/form-state";
import { donorRegistrationSchema } from "../schemas/donor-registration.schema";
import { donorAuth, isDemoDonorRegistrationEnabled, setDemoDonorSession } from "@/server/auth/donor-auth";
import { donorContactRepository } from "@/server/repositories/donor-contact.repository";
import { registerDonor } from "../services/donor-registration.service";
import { createDemoAccount } from "@/server/auth/demo-account";

type RegistrationState = FormState | { status: "demo-verification"; message?: string };

export async function registerDonorAction(previous: RegistrationState, formData: FormData): Promise<RegistrationState> {
  const next = String(formData.get("next") ?? "");
  const destination = /^\/r\/[A-Z0-9]{4}$/.test(next) ? next : routes.dashboard;
  const parsed = donorRegistrationSchema.safeParse({
    name: formData.get("name") ?? "",
    phone: formData.get("phone") ?? "",
    bloodGroup: formData.get("bloodGroup"),
    district: "Dhaka",
    lastDonation: "",
    available: formData.get("available") ?? "true",
  });
  if (!parsed.success) {
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors: fieldErrorsFrom(parsed.error) };
  }

  const credentials = z.object({ email: z.email().max(254), password: z.string().min(8).max(128) }).safeParse({
    email: String(formData.get("email") ?? "").trim(), password: formData.get("password"),
  });
  if (!credentials.success) return { status: "error", fieldErrors: fieldErrorsFrom(credentials.error) };
  const client = donorAuth();
  if (!client && isDemoDonorRegistrationEnabled()) {
    if (previous.status !== "demo-verification") return { status: "demo-verification" };
    const code = String(formData.get("demoCode") ?? "").trim();
    if (!/^\d{6}$/.test(code)) return { status: "demo-verification", message: "Enter exactly six digits." };
    const { phone: _phone, ...profile } = parsed.data;
    const id = await createDemoAccount(credentials.data.email, credentials.data.password, profile.name, async () => {
      const donor = await registerDonor(profile);
      await donorContactRepository.setPhone(donor.id, parsed.data.phone);
      return donor.id;
    });
    if (!id) return { status: "error", message: "Already registered. Sign in below.", fieldErrors: {} };
    await setDemoDonorSession(id, profile.name);
    redirect(destination);
  }
  if (!client) return { status: "error", message: "Donor registration is unavailable until authentication is configured.", fieldErrors: {} };
  const { phone: _phone, ...profile } = parsed.data;
  const { data, error } = await client.auth.signUp({
    ...credentials.data,
    options: { data: { donor: {
      ...profile, phone: parsed.data.phone,
      available: String(profile.available),
      lastDonation: "",
    } } },
  });
  if (error) return { status: "error", message: "Could not create your account. Please try again.", fieldErrors: {} };
  return {
    status: "success",
    message: data.session
      ? "Your account is ready. You can now sign in."
      : "Check your email for a confirmation link, then sign in.",
  };
}

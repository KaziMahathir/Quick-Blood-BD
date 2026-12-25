"use server";

import { redirect } from "next/navigation";
import type { FormState } from "@/lib/forms/form-state";
import { donorAuth, isDemoDonorRegistrationEnabled, setDemoDonorSession, setDonorSession } from "@/server/auth/donor-auth";
import { verifyDemoAccount } from "./demo-account";
import { donorContactRepository } from "@/server/repositories/donor-contact.repository";
import { donorRepository } from "@/server/repositories/donor.repository";
import { donorRegistrationSchema } from "@/features/donor-registration/schemas/donor-registration.schema";
import { registerDonor } from "@/features/donor-registration/services/donor-registration.service";

export async function signInDonor(_state: FormState, form: FormData): Promise<FormState> {
  const client = donorAuth();
  const fail = (message: string): FormState => ({ status: "error", message, fieldErrors: {} });
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const next = String(form.get("next") ?? "");
  const destination = /^\/r\/[A-Z0-9]{4}$/.test(next) ? next : "/dashboard";
  if (!email || !password || email.length > 254 || password.length > 128) return fail("Enter your email and password.");
  if (!client && isDemoDonorRegistrationEnabled()) {
    const account = await verifyDemoAccount(email, password);
    if (!account || !(await donorRepository.findById(account.id))) {
      return fail("Check your email and password. If you haven’t registered in this demo session, register below.");
    }
    await setDemoDonorSession(account.id, account.name);
    redirect(destination);
  }
  if (!client) return fail("Donor sign-in is unavailable until authentication is configured.");
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error || !data.session || !data.user.email_confirmed_at) {
    return fail("Check your email and password and confirm your email before signing in.");
  }

  const id = data.user.id;
  try {
    const registeredName = data.user.user_metadata.donor?.name;
    if (!(await donorRepository.findById(id))) {
      const profile = donorRegistrationSchema.omit({ phone: true }).safeParse(data.user.user_metadata.donor);
      if (!profile.success) return fail("This account has no donor registration.");
      try {
        await registerDonor(profile.data, id);
      } catch (error) {
        if (!(await donorRepository.findById(id))) throw error;
      }
    }
    if (typeof registeredName === "string" && registeredName.trim().length >= 2) {
      await donorRepository.update(id, { name: registeredName.trim() });
    }
    const mobile = donorRegistrationSchema.shape.phone.safeParse(data.user.user_metadata.donor?.phone);
    if (mobile.success && !(await donorContactRepository.privateContact(id))) {
      await donorContactRepository.setPhone(id, mobile.data);
    }
  } catch {
    return fail("We could not load your donor profile. Please try again.");
  }
  await setDonorSession(data.session.access_token, data.session.expires_in);
  redirect(destination);
}

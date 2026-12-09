"use server";

import { fieldErrorsFrom, type FormState } from "@/lib/forms/form-state";
import { contactSchema } from "../schemas/contact.schema";
import { submitContactMessage } from "../services/contact.service";

export async function sendContactAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name") ?? "",
    contact: formData.get("contact") ?? "",
    topic: formData.get("topic"),
    message: formData.get("message") ?? "",
  });
  if (!parsed.success) {
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors: fieldErrorsFrom(parsed.error) };
  }
  await submitContactMessage(parsed.data);
  return { status: "success", message: "Sent. We will reply soon." };
}

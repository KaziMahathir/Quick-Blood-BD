import type { z } from "zod";

/** Result shape every form server action returns to useActionState. */
export type FormState =
  | { status: "idle" }
  | { status: "error"; message?: string; fieldErrors: Record<string, string> }
  | { status: "success"; message?: string };

export const initialFormState: FormState = { status: "idle" };

/** First error message per field, from a failed Zod parse. */
export function fieldErrorsFrom(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    errors[key] ??= issue.message;
  }
  return errors;
}

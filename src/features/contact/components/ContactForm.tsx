"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FieldError, Input, Label, Select, Textarea } from "@/components/ui/Field";
import { cardClasses } from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import { initialFormState } from "@/lib/forms/form-state";
import { sendContactAction } from "../actions/send-contact.action";
import { CONTACT_TOPICS } from "../schemas/contact.schema";

const EMPTY = { name: "", contact: "", topic: CONTACT_TOPICS[0] as string, message: "" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactAction, initialFormState);
  const [values, setValues] = useState(EMPTY);
  const errors = state.status === "error" ? state.fieldErrors : {};
  const sent = state.status === "success";

  const bind = (key: keyof typeof EMPTY) => ({
    id: `contact-${key}`,
    name: key,
    value: values[key],
    onChange: (e: { target: { value: string } }) => setValues((v) => ({ ...v, [key]: e.target.value })),
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `err-contact-${key}` : undefined,
  });

  return (
    <form action={formAction} noValidate className={cn(cardClasses(), "flex flex-col gap-3.5 sm:p-7")}>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <Label htmlFor="contact-name">Name</Label>
          <Input autoComplete="name" {...bind("name")} />
          <FieldError id="err-contact-name">{errors.name}</FieldError>
        </div>
        <div>
          <Label htmlFor="contact-contact">Phone or email</Label>
          <Input {...bind("contact")} />
          <FieldError id="err-contact-contact">{errors.contact}</FieldError>
        </div>
      </div>
      <div>
        <Label htmlFor="contact-topic">Topic</Label>
        <Select {...bind("topic")}>
          {CONTACT_TOPICS.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </Select>
      </div>
      <div>
        <Label htmlFor="contact-message">Message</Label>
        <Textarea {...bind("message")} />
        <FieldError id="err-contact-message">{errors.message}</FieldError>
      </div>
      <Button type="submit" disabled={pending || sent}>
        {pending ? "Sending…" : sent ? "✓ Sent. We will reply soon." : "Send message"}
      </Button>
      <p aria-live="polite" className="sr-only">
        {sent ? "Message sent." : ""}
      </p>
    </form>
  );
}

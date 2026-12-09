"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { routes } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { BloodGroupPicker } from "@/components/ui/BloodGroupPicker";
import { FieldError, GroupLabel, Input, Label, Select } from "@/components/ui/Field";
import { Switch } from "@/components/ui/Switch";
import type { BloodGroup } from "@/lib/blood/blood-groups";
import { initialFormState } from "@/lib/forms/form-state";
import { ALL_DISTRICTS } from "@/lib/geo/bangladesh";
import { registerDonorAction } from "../actions/register-donor.action";

export function DonorRegistrationForm() {
  const [state, formAction, pending] = useActionState(registerDonorAction, initialFormState);
  const [values, setValues] = useState({ name: "", phone: "", district: "Dhaka", lastDonation: "" });
  const [group, setGroup] = useState<BloodGroup>("O+");
  const [available, setAvailable] = useState(true);
  const errors = state.status === "error" ? state.fieldErrors : {};

  const field = (key: keyof typeof values) => ({
    name: key,
    value: values[key],
    onChange: (e: { target: { value: string } }) => setValues((v) => ({ ...v, [key]: e.target.value })),
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `err-${key}` : undefined,
  });

  return (
    <form action={formAction} noValidate className="flex flex-col gap-[18px] rounded-[24px] border border-line bg-raised p-5 shadow-raised sm:p-8">
      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-xl bg-brand-soft px-4 py-3 text-sm font-semibold text-brand-strong">
          {state.message}
        </p>
      )}
      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full name</Label>
          <Input id="name" autoComplete="name" placeholder="As on your NID" {...field("name")} />
          <FieldError id="err-name">{errors.name}</FieldError>
        </div>
        <div>
          <Label htmlFor="phone">Mobile number</Label>
          <Input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="01X XXXX XXXX" {...field("phone")} />
          <FieldError id="err-phone">{errors.phone}</FieldError>
        </div>
      </div>
      <div>
        <GroupLabel>Blood group</GroupLabel>
        <BloodGroupPicker value={group} onChange={setGroup} label="Your blood group" name="bloodGroup" />
        <FieldError id="err-bloodGroup">{errors.bloodGroup}</FieldError>
      </div>
      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <Label htmlFor="district">District</Label>
          <Select id="district" {...field("district")}>
            {ALL_DISTRICTS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </Select>
          <FieldError id="err-district">{errors.district}</FieldError>
        </div>
        <div>
          <Label htmlFor="lastDonation">Last donation date</Label>
          <Input id="lastDonation" type="date" max={new Date().toISOString().slice(0, 10)} {...field("lastDonation")} />
          <FieldError id="err-lastDonation">{errors.lastDonation}</FieldError>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 rounded-[12px] border border-line px-4 py-3">
        <div className="flex flex-col">
          <span className="font-display text-base font-bold">Available for requests</span>
          <span className="type-cap">{available ? "On: we may alert you" : "Paused: no alerts"}</span>
        </div>
        <Switch checked={available} onChange={setAvailable} label="Available for requests" />
        <input type="hidden" name="available" value={String(available)} />
      </div>
      <Button type="submit" variant="hero" disabled={pending}>
        {pending ? "Saving…" : "Continue to health check"}
      </Button>
      <p className="type-cap -mt-1.5 text-center">
        Step 1 of 2 · Already registered?{" "}
        <Link href={routes.dashboard} className="font-semibold text-brand-strong">
          Log in
        </Link>
      </p>
    </form>
  );
}

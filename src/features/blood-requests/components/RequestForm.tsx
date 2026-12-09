"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/Button";
import { BloodGroupPicker } from "@/components/ui/BloodGroupPicker";
import { cardClasses } from "@/components/ui/Card";
import { ChoiceChips } from "@/components/ui/ChoiceChips";
import { FieldError, FieldHint, GroupLabel, Input, Label, Textarea } from "@/components/ui/Field";
import type { BloodGroup } from "@/lib/blood/blood-groups";
import { cn } from "@/lib/cn";
import { initialFormState } from "@/lib/forms/form-state";
import { createRequestAction } from "../actions/create-request.action";
import { findHospital } from "../data/hospitals";
import { URGENCY_OPTIONS, type Urgency } from "../types";
import { RequestPreview } from "./RequestPreview";
import { UnitsStepper } from "./UnitsStepper";

interface RequestFormProps {
  initialGroup: BloodGroup;
  /** Donors each group would alert right now, so the submit button can say how many. */
  reachByGroup: Record<BloodGroup, number>;
}

export function RequestForm({ initialGroup, reachByGroup }: RequestFormProps) {
  const [state, formAction, pending] = useActionState(createRequestAction, initialFormState);
  const [group, setGroup] = useState<BloodGroup>(initialGroup);
  const [units, setUnits] = useState(2);
  const [urgency, setUrgency] = useState<Urgency>("By 8 AM tomorrow");
  const [hospital, setHospital] = useState("Dhaka Medical College Hospital");
  // Controlled so values survive a failed submit (React resets uncontrolled fields after an action).
  const [phone, setPhone] = useState("");
  const [details, setDetails] = useState("");

  const errors = state.status === "error" ? state.fieldErrors : {};
  const known = findHospital(hospital);
  const reach = reachByGroup[group];

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-8">
      <form action={formAction} noValidate className={cn(cardClasses(), "flex flex-col gap-[22px] sm:p-8")}>
        {state.status === "error" && state.message && (
          <p role="alert" className="rounded-xl bg-brand-soft px-4 py-3 text-sm font-semibold text-brand-strong">
            {state.message}
          </p>
        )}

        <div>
          <GroupLabel>1. Blood group</GroupLabel>
          <BloodGroupPicker value={group} onChange={setGroup} label="Blood group needed" name="bloodGroup" />
          <FieldError id="err-group">{errors.bloodGroup}</FieldError>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <GroupLabel id="units-label">2. Bags needed</GroupLabel>
            <UnitsStepper value={units} onChange={setUnits} labelledBy="units-label" name="units" />
            <FieldError id="err-units">{errors.units}</FieldError>
          </div>
          <div>
            <Label htmlFor="hospital">3. Hospital</Label>
            <Input
              id="hospital"
              name="hospital"
              value={hospital}
              onChange={(e) => setHospital(e.target.value)}
              autoComplete="off"
              list="known-hospitals"
              aria-invalid={Boolean(errors.hospital)}
              aria-describedby={errors.hospital ? "err-hospital" : undefined}
            />
            <FieldError id="err-hospital">{errors.hospital}</FieldError>
          </div>
        </div>

        <div>
          <GroupLabel>4. Needed by</GroupLabel>
          <ChoiceChips options={URGENCY_OPTIONS} value={urgency} onChange={setUrgency} label="Needed by" name="urgency" />
          <FieldError id="err-urgency">{errors.urgency}</FieldError>
        </div>

        <div>
          <Label htmlFor="phone">5. Contact </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="01712 345 678"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "err-phone" : "hint-phone"}
          />
        </div>

        <details className="rounded-[12px] border border-line px-4 py-3.5">
          <summary className="type-small cursor-pointer font-semibold">Notes (optional)</summary>
          <Label htmlFor="details" className="sr-only">
            Details
          </Label>
          <Textarea
            id="details"
            name="details"
            className="mt-3"
            placeholder="Patient's condition, ward, contact person"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />
          <FieldError id="err-details">{errors.details}</FieldError>
        </details>

        <Button type="submit" variant="hero" disabled={pending}>
          {pending ? "Posting…" : `Request`}
        </Button>
      </form>

      <RequestPreview
        group={group}
        units={units}
        urgency={urgency}
        hospitalShort={known?.short ?? hospital}
        area={known ? `${known.area}, ${known.district}` : "Dhaka"}
      />
    </div>
  );
}

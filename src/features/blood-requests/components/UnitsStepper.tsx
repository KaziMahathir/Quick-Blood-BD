"use client";

import { Icon } from "@/components/ui/Icon";
import { MAX_UNITS } from "../schemas/blood-request.schema";

interface UnitsStepperProps {
  value: number;
  onChange: (value: number) => void;
  labelledBy: string;
  name: string;
}

/** − 2 + stepper for the number of bags. */
export function UnitsStepper({ value, onChange, labelledBy, name }: UnitsStepperProps) {
  return (
    <div role="group" aria-labelledby={labelledBy} className="flex items-center justify-between rounded-[12px] border border-line p-1">
      <button
        type="button"
        aria-label="Fewer bags"
        disabled={value <= 1}
        onClick={() => onChange(Math.max(1, value - 1))}
        className="grid size-11 place-items-center rounded-full bg-subtle text-ink disabled:opacity-40"
      >
        <Icon name="minus" />
      </button>
      <output aria-live="polite" className="font-display text-2xl leading-7 font-extrabold">
        {value}
      </output>
      <button
        type="button"
        aria-label="More bags"
        disabled={value >= MAX_UNITS}
        onClick={() => onChange(Math.min(MAX_UNITS, value + 1))}
        className="grid size-11 place-items-center rounded-full bg-subtle text-ink disabled:opacity-40"
      >
        <Icon name="plus" />
      </button>
      <input type="hidden" name={name} value={value} />
    </div>
  );
}

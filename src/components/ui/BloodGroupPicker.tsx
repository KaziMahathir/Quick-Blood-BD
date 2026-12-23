"use client";

import { BLOOD_GROUPS, type BloodGroup } from "@/lib/blood/blood-groups";
import { cn } from "@/lib/cn";

interface BloodGroupPickerProps {
  value: BloodGroup;
  onChange: (group: BloodGroup) => void;
  /** Accessible name for the group of tiles. */
  label: string;
  /** Submits the value with a surrounding <form>. */
  name?: string;
}

/** 4×2 grid of blood-group tiles. The selected tile is outlined in red with a tick. */
export function BloodGroupPicker({ value, onChange, label, name }: BloodGroupPickerProps) {
  return (
    <div role="group" aria-label={label} className="grid grid-cols-4 gap-2">
      {BLOOD_GROUPS.map((group) => {
        const selected = group === value;
        return (
          <button
            key={group}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(group)}
            className={cn(
              "relative h-12 rounded-lg font-display text-base leading-6 font-bold transition-all cursor-pointer",
              selected
                ? "bg-[#E11D48] text-white shadow-md shadow-[#E11D48]/25 border border-[#E11D48]"
                : "border border-[#F5D6DC] bg-[#FDF2F4] text-[#B91130] hover:bg-[#FCE7EB]",
            )}
          >
            {group}
            {selected && (
              <span aria-hidden="true" className="absolute top-0.5 right-1.5 font-sans text-[11px] leading-[14px] font-bold">
                ✓
              </span>
            )}
          </button>
        );
      })}
      {name && <input type="hidden" name={name} value={value} />}
    </div>
  );
}

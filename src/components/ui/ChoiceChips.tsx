"use client";

import { chipBase } from "./Chip";
import { cn } from "@/lib/cn";

interface ChoiceChipsProps<T extends string> {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  /** Stack vertically (filter sidebars) instead of wrapping in a row. */
  direction?: "row" | "column";
  name?: string;
}

/** Single-choice pill buttons; the active one uses the urgent (rose) chip style. */
export function ChoiceChips<T extends string>({ options, value, onChange, label, direction = "row", name }: ChoiceChipsProps<T>) {
  return (
    <div role="group" aria-label={label} className={cn("flex gap-2", direction === "column" ? "flex-col" : "flex-wrap")}>
      {options.map((option) => {
        const active = option === value;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option)}
            className={cn(
              chipBase,
              "h-10 px-4 text-xs sm:text-sm rounded-lg border transition-colors",
              direction === "column" && "justify-start",
              active
                ? "bg-[#0F172A] border-[#0F172A] text-white"
                : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50",
            )}
          >
            {option}
          </button>
        );
      })}
      {name && <input type="hidden" name={name} value={value} />}
    </div>
  );
}

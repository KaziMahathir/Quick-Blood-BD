"use client";

import { cn } from "@/lib/cn";

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  disabled?: boolean;
}

/** Green/grey availability toggle from the prototype. */
export function Switch({ checked, onChange, label, disabled }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-8 w-[52px] shrink-0 rounded-full transition-colors disabled:opacity-60",
        checked ? "bg-success" : "bg-placeholder",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1 size-6 rounded-full bg-white transition-[left] duration-200 ease-out-expo",
          checked ? "left-6" : "left-1",
        )}
      />
    </button>
  );
}

import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SelectBoxProps extends ComponentProps<"select"> {
  id: string;
  label: string;
  /** 20px leading icon, e.g. "/ui/drop-20.svg". */
  icon?: string;
  error?: string;
  children: ReactNode;
}

/** QBBD v3 "Select field": 14px label over a 56px box with an ink-4 border, icon and chevron. */
export function SelectBox({ id, label, icon, error, className, children, ...rest }: SelectBoxProps) {
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm leading-5 font-medium text-ink">
        {label}
      </label>
      <div className="relative">
        {icon && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={icon} alt="" width={20} height={20} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2" />
        )}
        <select
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          className={cn(
            "h-14 w-full appearance-none truncate rounded-sm border bg-white pr-12 text-base leading-6 text-ink outline-none focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-ink/15",
            icon ? "pl-12" : "pl-4",
            error ? "border-brand" : "border-ink-4",
          )}
          {...rest}
        >
          {children}
        </select>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/ui/chevron-down.svg" alt="" width={20} height={20} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2" />
      </div>
      {error && (
        <p id={errorId} className="text-sm leading-5 text-brand">
          {error}
        </p>
      )}
    </div>
  );
}

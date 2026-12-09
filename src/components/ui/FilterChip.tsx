import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** QBBD v3 "Filter chip" classes: 40px pill, ink when selected. */
export function filterChipClasses(selected: boolean): string {
  return cn(
    "inline-flex h-10 shrink-0 items-center rounded-full px-4 text-sm leading-5 font-medium whitespace-nowrap transition-colors",
    selected ? "bg-ink text-white" : "border border-line bg-white text-ink hover:border-ink-4",
  );
}

type FilterChipLinkProps = Omit<ComponentProps<typeof Link>, "className"> & { selected: boolean };

/** Filter chip that changes the URL, so filtered results stay server-rendered and shareable. */
export function FilterChipLink({ selected, ...rest }: FilterChipLinkProps) {
  return <Link {...rest} aria-current={selected ? "true" : undefined} className={filterChipClasses(selected)} />;
}

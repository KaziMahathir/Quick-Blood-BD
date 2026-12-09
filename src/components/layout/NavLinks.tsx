"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { isActive, type NavLink } from "./nav-links";

/** Desktop navigation (≥1000 px). Active link is green with a short bar under it. */
export function NavLinks({ links }: { links: NavLink[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-6 xl:gap-10 lg:flex">
      {links.map((link) => {
        const active = isActive(pathname, link);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group flex flex-col items-center gap-1.5 py-2 text-base whitespace-nowrap",
              active ? "font-semibold text-forest" : "font-medium text-ink hover:text-forest",
            )}
          >
            {link.label}
            <span className={cn("h-0.5 w-8 rounded-[2px]", active ? "bg-forest" : "bg-transparent group-hover:bg-line")} />
          </Link>
        );
      })}
    </nav>
  );
}

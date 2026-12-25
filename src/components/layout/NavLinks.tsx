"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { isActive, type NavLink } from "./nav-links";

export function NavLinks({ links }: { links: NavLink[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden md:flex md:justify-self-center items-center gap-6 lg:gap-8 text-sm font-medium text-slate-600">
      {links.map((link) => {
        const active = isActive(pathname, link);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "transition-colors whitespace-nowrap shrink-0 py-1 border-b-2",
              active
                ? "font-semibold text-slate-950 border-[#A61B23]"
                : "border-transparent hover:text-slate-950 hover:border-[#A61B23]",
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

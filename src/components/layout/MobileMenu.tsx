"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { isActive, type NavLink } from "./nav-links";

interface MobileMenuProps {
  links: NavLink[];
  labels: { open: string; close: string };
}

/** Menu button + drop-down panel shown below 1000 px, where the inline nav is hidden. */
export function MobileMenu({ links, labels }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close when the route changes.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((value) => !value)}
        className="grid size-11 place-items-center rounded-full text-ink hover:bg-subtle"
      >
        <Icon name={open ? "close" : "menu"} />
      </button>
      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-raised shadow-card"
      >
        <nav aria-label="Main" className="mx-auto flex max-w-site flex-col px-4 py-2 sm:px-7">
          {links.map((link) => {
            const active = isActive(pathname, link);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-12 items-center justify-between border-b border-line text-base font-semibold last:border-b-0",
                  active ? "text-brand-strong" : "text-ink",
                )}
              >
                {link.label}
                <Icon name="chevronRight" className="size-4 text-ink-muted" />
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

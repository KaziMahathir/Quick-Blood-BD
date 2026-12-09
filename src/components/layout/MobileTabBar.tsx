"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { isActive, type TabLink } from "./nav-links";

/** Fixed bottom navigation on phones (<640 px), as in the mobile prototype. */
export function MobileTabBar({ tabs }: { tabs: TabLink[] }) {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Quick links"
      className="fixed inset-x-0 bottom-0 z-30 grid h-[72px] grid-cols-5 border-t border-line bg-raised pb-[env(safe-area-inset-bottom)] sm:hidden"
    >
      {tabs.map((tab) => {
        const active = isActive(pathname, tab);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 text-[11px] leading-[14px] font-semibold",
              active ? "text-brand-strong" : "text-ink-muted",
            )}
          >
            <Icon name={tab.icon} className="size-[22px]" />
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}

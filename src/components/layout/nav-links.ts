import { routes } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";
import type { IconName } from "@/components/ui/Icon";

export interface NavLink {
  href: string;
  label: string;
  /** Extra path prefixes that should mark this link active. */
  match?: string[];
}

export function primaryNav(t: Dictionary): NavLink[] {
  return [
    { href: routes.find, label: t.nav.findBlood, match: ["/donors"] },
    { href: routes.request, label: t.nav.requestBlood, match: ["/r/", "/my-requests"] },
    { href: routes.donate, label: t.nav.donate, match: ["/dashboard"] },
    { href: routes.bloodBanks, label: t.nav.bloodBanks },
    { href: routes.help, label: t.nav.safety },
    { href: routes.about, label: t.nav.about },
  ];
}

export interface TabLink extends NavLink {
  icon: IconName;
}

export function tabNav(t: Dictionary): TabLink[] {
  return [
    { href: routes.home, label: t.tabs.home, icon: "home" },
    { href: routes.find, label: t.tabs.find, icon: "search", match: ["/donors"] },
    { href: routes.request, label: t.tabs.request, icon: "plus", match: ["/r/", "/my-requests"] },
    { href: routes.donate, label: t.tabs.donate, icon: "drop", match: ["/dashboard"] },
    { href: routes.help, label: t.tabs.help, icon: "help", match: ["/blood-banks", "/about"] },
  ];
}

export function isActive(pathname: string, link: NavLink): boolean {
  if (link.href === "/") return pathname === "/";
  return pathname.startsWith(link.href) || (link.match ?? []).some((prefix) => pathname.startsWith(prefix));
}

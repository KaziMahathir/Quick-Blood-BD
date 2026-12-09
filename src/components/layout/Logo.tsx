import Link from "next/link";
import { siteConfig, routes } from "@/config/site";

/** Small inline drop for chips and badges elsewhere in the app. */
export function BloodDrop({ className = "size-[22px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M12 2.5C9 7 5.5 10.6 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10.6 15 7 12 2.5z" fill="#b4152b" />
    </svg>
  );
}

/** Header logo: drop mark + "Quick Blood" over "Bangladesh". */
export function Logo() {
  return (
    <Link href={routes.home} className="flex shrink-0 items-center gap-3 whitespace-nowrap">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/home/logo-mark.svg" alt="" width={28} height={44} className="h-9 w-auto sm:h-11" />
      <span className="flex flex-col">
        <span className="font-display text-xl leading-6 font-bold tracking-[-0.01em] text-ink sm:text-2xl sm:leading-7">{siteConfig.shortName}</span>
        <span className="text-xs leading-4 font-medium text-ink-muted">Bangladesh</span>
      </span>
    </Link>
  );
}

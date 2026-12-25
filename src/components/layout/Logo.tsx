import Link from "next/link";
import { routes } from "@/config/site";

/** Small inline drop for chips and badges elsewhere in the app. */
export function BloodDrop({ className = "size-[22px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 2.25C12 2.25 5.25 10.1 5.25 14.85C5.25 18.66 8.27 21.75 12 21.75C15.73 21.75 18.75 18.66 18.75 14.85C18.75 10.1 12 2.25 12 2.25Z"
        fill="#A61B23"
      />
      <path
        d="M9.75 15.25C9.75 16.55 10.7 17.65 11.95 17.85"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Header logo: crisp blood drop mark + QuickBlood BD wordmark. */
export function Logo() {
  return (
    <Link
      href={routes.home}
      className="flex shrink-0 items-center gap-2 text-slate-950 font-semibold text-lg tracking-[-0.015em] whitespace-nowrap rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A61B23]"
    >
      <BloodDrop className="w-[22px] h-[22px] shrink-0" />
      <span>QuickBlood BD</span>
    </Link>
  );
}

import Link from "next/link";
import { routes } from "@/config/site";
import { bagsLabel } from "@/features/blood-requests/lib/request-display";
import type { PublicBloodRequest } from "@/features/blood-requests/types";
import { formatTime } from "@/lib/format/date";
import { cn } from "@/lib/cn";

/** "B-" → "B−" (true minus sign, as in the design). */
export const displayGroup = (group: string) => group.replace("-", "−");

/** Red drop with a white group label, 48 × 56. */
export function GroupDrop({ group }: { group: string }) {
  return (
    <span className="relative block h-14 w-12 shrink-0" aria-hidden="true">
      {/* Drop art includes its own shadow, so it overflows the 40 × 56 slot. */}
      <span className="absolute top-0 left-1 h-14 w-10">
        <span className="absolute -top-[3.57%] -right-[10%] -bottom-[10.71%] -left-[10%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/home/drop.svg" alt="" className="block size-full max-w-none" />
        </span>
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/home/drop-highlight.svg" alt="" width={4} height={8} className="absolute top-[18.5px] left-[14.2px] rotate-[24deg]" />
      <span className="absolute inset-x-0 top-6 text-center font-display text-sm leading-6 font-bold text-white">{displayGroup(group)}</span>
    </span>
  );
}

function whenLabel(request: PublicBloodRequest): string {
  return request.urgency === "Today" ? "today" : `by ${formatTime(request.neededBy)}`;
}

interface UrgentCardProps {
  requests: PublicBloodRequest[];
  district?: string;
  /** "glass" sits on the hero photo; "solid" sits on the pink closing card. */
  tone: "glass" | "solid";
  className?: string;
}

/** "Urgent near you": up to three open requests with a single "I can help" action. */
export function UrgentCard({ requests, district = "Dhaka", tone, className }: UrgentCardProps) {
  return (
    <section
      aria-label="Urgent requests near you"
      className={cn(
        "flex w-full flex-col gap-4 rounded-xl p-7",
        tone === "glass"
          ? "border-2 border-white/60 bg-white/80 shadow-[0_2px_4px_rgba(0,0,0,0.2)] backdrop-blur-[8px]"
          : "bg-white shadow-[0_2px_6px_rgba(16,24,40,0.06),0_16px_40px_rgba(107,13,26,0.12)]",
        className,
      )}
    >
      <h2 className="font-display text-2xl leading-7 font-bold tracking-[-0.01em] text-ink">Urgent near you</h2>
      <p className="text-sm leading-5 text-ink-muted">Requests in {district} that still need a donor.</p>
      {requests.length === 0 ? (
        <p className="border-t-2 border-line py-4 text-sm text-ink-muted">No open requests right now. Thank you, donors.</p>
      ) : (
        <ul>
          {requests.map((request) => (
            <li key={request.id} className={cn("border-line", tone === "solid" ? "border-t" : "border-t-2")}>
              <Link href={routes.requestPage(request.code)} className={cn("group flex items-center gap-3", tone === "solid" ? "py-5" : "py-3")}>
                <GroupDrop group={request.bloodGroup} />
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="truncate text-base font-semibold text-ink group-hover:text-brand">{request.hospitalShort}</span>
                  <span className="text-sm text-ink-muted">
                    {bagsLabel(request.units)} · {whenLabel(request)}
                  </span>
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/home/chev.svg" alt="" width={20} height={20} />
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Link href={routes.donate} className="flex h-12 w-full items-center justify-center rounded-sm bg-ink px-6 text-base font-semibold text-white hover:bg-black">
        I can help
      </Link>
      <p className="flex items-center justify-center gap-2 text-xs font-medium text-ink-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/home/lock-muted.svg" alt="" width={20} height={20} />
        Family numbers stay private until they accept you
      </p>
    </section>
  );
}

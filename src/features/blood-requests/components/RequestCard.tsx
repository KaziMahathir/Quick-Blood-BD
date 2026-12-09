import Link from "next/link";
import { routes } from "@/config/site";
import { Chip } from "@/components/ui/Chip";
import { cardClasses } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { formatShortDate, timeAgo } from "@/lib/format/date";
import { cn } from "@/lib/cn";
import { bagsLabel, confirmationSummary, fillProgress, urgencyChip } from "../lib/request-display";
import type { PublicBloodRequest } from "../types";

interface RequestCardProps {
  request: PublicBloodRequest;
  /** "feed" = home/urgent list, "owner" = My requests (posted time + owner notes). */
  variant?: "feed" | "owner";
  /** Show the full hospital name (mobile home) instead of the short one. */
  longName?: boolean;
}

function ownerNote(request: PublicBloodRequest): string {
  if (request.status === "fulfilled") {
    const donor = request.responses[0]?.donorName;
    return donor ? `Donor: ${donor} · Say thanks` : "Fulfilled";
  }
  if (request.status === "cancelled") return "Cancelled by you";
  return `${confirmationSummary(request)} · ${request.alertedCount} alerted`;
}

function whenLabel(request: PublicBloodRequest, variant: "feed" | "owner"): string {
  if (variant === "feed") return timeAgo(request.createdAt);
  if (request.status !== "open") return formatShortDate(request.closedAt ?? request.createdAt);
  return `Posted ${timeAgo(request.createdAt).toLowerCase()}`;
}

export function RequestCard({ request, variant = "feed", longName = false }: RequestCardProps) {
  const chip = urgencyChip(request);
  const place = variant === "owner" ? `${request.area}, ${request.district}` : [request.reason, request.area].filter(Boolean).join(" · ");
  const when = whenLabel(request, variant);

  return (
    <Link
      href={routes.requestPage(request.code)}
      className={cn(cardClasses(), "flex flex-col gap-2.5 transition-shadow hover:shadow-card-hover sm:gap-3")}
    >
      <div className="flex items-center justify-between gap-3">
        <Chip tone={chip.tone} dot>
          {chip.label}
        </Chip>
        <span className="type-cap">{when}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="type-group">{request.bloodGroup}</span>
        <div className="flex min-w-0 flex-col">
          <span className="type-title">
            {bagsLabel(request.units)} · {longName ? request.hospital : request.hospitalShort}
          </span>
          <span className="type-cap">{place}</span>
        </div>
      </div>
      <ProgressBar value={fillProgress(request)} label="Donors confirmed" />
      <span className="type-cap">{variant === "owner" ? ownerNote(request) : confirmationSummary(request)}</span>
    </Link>
  );
}

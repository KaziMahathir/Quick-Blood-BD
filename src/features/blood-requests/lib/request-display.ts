import type { ChipTone } from "@/components/ui/Chip";
import { formatTime } from "@/lib/format/date";
import { COMMITTED_STATUSES, type BloodRequest, type DonorResponse, type ResponseStatus } from "../types";

type Displayable = Pick<BloodRequest, "urgency" | "neededBy" | "status" | "units" | "responses">;

/** The urgency chip on request cards: "Needed by 8:00 AM" (rose) or "Today" (amber). */
export function urgencyChip(request: Displayable): { label: string; tone: ChipTone } {
  if (request.status === "fulfilled") return { label: "Fulfilled", tone: "ok" };
  if (request.status === "cancelled") return { label: "Cancelled", tone: "neutral" };
  switch (request.urgency) {
    case "Within 3 hours":
      return { label: `Needed by ${formatTime(request.neededBy)}`, tone: "urgent" };
    case "By 8 AM tomorrow":
      return { label: `Needed by ${formatTime(request.neededBy)}`, tone: "urgent" };
    case "Today":
      return { label: "Today", tone: "pending" };
  }
}

/** Donors who have committed (on the way, confirmed, or already donated). */
export function confirmedCount(responses: readonly DonorResponse[]): number {
  return responses.filter((r) => COMMITTED_STATUSES.includes(r.status)).length;
}

export function fillProgress(request: Displayable): number {
  if (request.status === "fulfilled") return 1;
  return Math.min(1, confirmedCount(request.responses) / request.units);
}

/** "1 of 2 donors confirmed" / "Waiting for a donor". */
export function confirmationSummary(request: Displayable): string {
  const confirmed = confirmedCount(request.responses);
  if (confirmed === 0) return "Waiting for a donor";
  return `${Math.min(confirmed, request.units)} of ${request.units} donors confirmed`;
}

export function bagsLabel(units: number): string {
  return `${units} bag${units === 1 ? "" : "s"}`;
}

export const RESPONSE_STATUS: Record<ResponseStatus, { label: string; tone: ChipTone }> = {
  asked: { label: "Asked", tone: "pending" },
  declined: { label: "Can't donate", tone: "neutral" },
  "on-the-way": { label: "On the way", tone: "ok" },
  confirmed: { label: "Confirmed", tone: "ok" },
  donated: { label: "Donated", tone: "ok" },
};

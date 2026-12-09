import { Avatar, initialsOf } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/cn";
import { confirmedCount, fillProgress, RESPONSE_STATUS } from "../lib/request-display";
import type { PublicBloodRequest } from "../types";

const ORDINALS = ["First", "Second", "Third", "Fourth", "Fifth", "Sixth", "Seventh", "Eighth", "Ninth", "Tenth"];

/** Donor slots for a request: confirmed donors, then dashed "waiting" slots for the rest. */
export function RequestDonorList({ request }: { request: PublicBloodRequest }) {
  const confirmed = Math.min(confirmedCount(request.responses), request.units);
  const open = request.status === "open";
  const waitingSlots = open ? Math.max(0, request.units - request.responses.length) : 0;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="type-h3">Donors</h2>
        <span className="type-cap">
          {open
            ? `${confirmed} of ${request.units} confirmed`
            : request.status === "fulfilled"
              ? "Need met · request closed"
              : "Request cancelled"}
        </span>
      </div>
      <ProgressBar value={fillProgress(request)} label="Donors confirmed" />
      <ul className="flex flex-col gap-3">
        {request.responses.map((response) => {
          const status = RESPONSE_STATUS[response.status];
          return (
            <li key={response.donorId}>
              <Card className="flex items-center gap-3">
                <Avatar text={initialsOf(response.donorName)} />
                <div className="flex flex-1 flex-col">
                  <span className="type-title">{response.donorName}</span>
                  <span className="type-cap">
                    {response.bloodGroup} · {response.distanceKm} km away
                  </span>
                </div>
                <Chip tone={status.tone} dot>
                  {status.label}
                </Chip>
              </Card>
            </li>
          );
        })}
        {Array.from({ length: waitingSlots }, (_, i) => (
          <li key={`waiting-${i}`}>
            <Card className={cn("flex items-center gap-3 border-dashed !shadow-none")}>
              <Avatar text="?" muted />
              <div className="flex flex-1 flex-col">
                <span className="type-title">{ORDINALS[request.responses.length + i] ?? "Next"} donor</span>
                <span className="type-cap">
                  {request.viewCount} donor{request.viewCount === 1 ? "" : "s"} viewed this request
                </span>
              </div>
              <Chip tone="pending">Waiting</Chip>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}

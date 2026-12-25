import { UserRound } from "lucide-react";
import { Chip } from "@/components/ui/Chip";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { confirmedCount, fillProgress, RESPONSE_STATUS } from "../lib/request-display";
import type { PublicBloodRequest } from "../types";
import { donorRepository } from "@/server/repositories/donor.repository";

export async function RequestDonorList({ request }: { request: PublicBloodRequest }) {
  const confirmed = Math.min(confirmedCount(request.responses), request.units);
  const donors = await Promise.all(request.responses.map(response => donorRepository.findById(response.donorId)));

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-bold">Donors</h2>
        <span className="text-xs font-medium text-slate-600">
          {confirmed} of {request.units} confirmed
        </span>
      </div>
      <ProgressBar value={fillProgress(request)} label="Donors confirmed" className="mt-3" />
      {request.responses.length === 0 ? (
        <p className="mt-4 text-sm text-slate-600">No donors have responded yet.</p>
      ) : (
        <ul className="mt-3 divide-y divide-slate-100">
          {request.responses.map((response, index) => {
            const status = RESPONSE_STATUS[response.status];
            return (
              <li key={response.donorId} className="flex items-center gap-3 py-3">
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f4e7ea] text-[#A61B23]"><UserRound size={20} strokeWidth={1.7} /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{donors[index]?.name ?? response.donorName}</p>
                  <p className="text-xs text-slate-600">{response.bloodGroup} · {response.distanceKm} km away</p>
                </div>
                <Chip tone={status.tone} dot>{status.label}</Chip>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}


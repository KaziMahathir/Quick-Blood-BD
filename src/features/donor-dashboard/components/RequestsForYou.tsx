import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { routes } from "@/config/site";
import type { MatchingRequest } from "../services/dashboard.service";

interface RequestsForYouProps {
  requests: MatchingRequest[];
  paused: boolean;
}

export function RequestsForYou({ requests, paused }: RequestsForYouProps) {
  return (
    <section aria-labelledby="for-you" className="min-w-0 rounded-[1.75rem] border border-white/90 bg-white/90 px-5 py-4 shadow-[0_8px_24px_rgba(15,23,42,0.05)] sm:px-6">
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-3">
        <h2 id="for-you" className="text-base font-bold tracking-tight">Matching requests</h2>
        <Link href="/requests" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#A61B23] hover:underline">
          View all <ChevronRight size={16} aria-hidden />
        </Link>
      </div>
      {paused && <p className="pb-2 text-xs text-slate-600">Request alerts are paused.</p>}
      {requests.length === 0 ? (
        <p className="border-t border-slate-200 py-4 text-sm text-slate-600">No matching requests in your district right now.</p>
      ) : (
        <ul>
          {requests.map((request) => (
            <li key={request.code} className="border-t border-slate-200">
              <Link href={routes.requestPage(request.code)} className="group flex items-center gap-3 py-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-[#F5D6DC] bg-[#FDF2F4] text-sm font-bold text-[#B91130]">
                  {request.bloodGroup}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold wrap-anywhere group-hover:text-[#A61B23]">{request.hospital}</span>
                  <span className="mt-1 block text-xs text-slate-600">{request.units} bag{request.units === 1 ? "" : "s"} · {request.urgency}</span>
                </span>
                <ChevronRight size={18} className="shrink-0 text-slate-500" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

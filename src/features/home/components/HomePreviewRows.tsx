import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { routes } from "@/config/site";
import type { PublicBloodRequest } from "@/features/blood-requests/types";
import { timeAgo } from "@/lib/format/date";

export function HomePreviewRows({ urgent }: { urgent: PublicBloodRequest[] }) {
  const recentRequests = urgent.slice(0, 4);
  if (recentRequests.length === 0) return null;

  return (
    <section className="bg-transparent py-10 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-950">
            Recent Blood Requests
          </h2>
          <Link
            href={routes.myRequests}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#A61B23] hover:underline shrink-0"
          >
            <span>View all</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 min-[700px]:grid-cols-3 min-[1100px]:grid-cols-4 gap-4">
          {recentRequests.map((req) => (
            <article
              key={req.id}
              className="bg-white/95 backdrop-blur-md rounded-xl border border-slate-200/70 shadow-[0_0_22px_rgba(15,23,42,0.09)] p-6 min-h-[200px] flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-[#FDF2F4] border border-[#F5D6DC] text-[#B91130] font-display font-bold text-xs flex items-center justify-center shrink-0">
                    {req.bloodGroup}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-slate-950 truncate">
                      {req.hospital}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500 truncate">
                      <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{req.district}</span>
                    </p>
                  </div>
                </div>

                <span className="px-2.5 py-0.5 rounded-full bg-[#FDF2F4] text-[#B91130] text-[11px] font-semibold shrink-0">
                  {req.units} {req.units === 1 ? "bag" : "bags"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                  <Clock className="w-3.5 h-3.5 text-[#A61B23]" aria-hidden="true" />
                  <span>{req.urgency}</span>
                </span>
                <span className="tabular-nums">{timeAgo(req.createdAt)}</span>
              </div>

              <Link
                href={routes.requestPage(req.code)}
                className="w-full inline-flex items-center justify-center py-2 px-3 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold transition-colors"
              >
                I can donate
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

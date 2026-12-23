import { useState } from 'react';
import { ArrowRight, Clock, MapPin, Phone } from 'lucide-react';
import type { Donor, UrgentRequest } from '../types/blood';
import { formatRelativeMinutes } from '../utils/bloodLogic';

interface HomePreviewRowsProps {
  urgentRequests: UrgentRequest[];
  donors: Donor[];
  onViewAllRequests: () => void;
  onViewAllDonors: () => void;
  onRespondRequest: (id: string) => void;
}

export function HomePreviewRows({
  urgentRequests,
  donors: _donors,
  onViewAllRequests,
  onViewAllDonors: _onViewAllDonors,
  onRespondRequest,
}: HomePreviewRowsProps) {
  const [respondedIds, setRespondedIds] = useState<Record<string, boolean>>({});

  const recentRequests = urgentRequests.slice(0, 3);

  return (
    <section className="bg-transparent py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Row 1: Recent Blood Requests */}
        <div>
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-950">
                Recent Blood Requests
              </h2>
            </div>
            <button
              type="button"
              onClick={onViewAllRequests}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#A61B23] hover:underline cursor-pointer shrink-0"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentRequests.map((req) => {
              const hasResponded = Boolean(respondedIds[req.id]);
              return (
                <article
                  key={req.id}
                  className="bg-white/95 backdrop-blur-md rounded-xl border border-slate-200/70 shadow-[0_0_22px_rgba(15,23,42,0.09)] p-6 min-h-[210px] flex flex-col justify-between gap-4"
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
                          <span>{req.area}</span>
                        </p>
                      </div>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full bg-[#FDF2F4] text-[#B91130] text-[11px] font-semibold shrink-0">
                      {req.bags} {req.bags === 1 ? 'bag' : 'bags'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                      <Clock className="w-3.5 h-3.5 text-[#A61B23]" aria-hidden="true" />
                      <span>{req.needBy}</span>
                    </span>
                    <span className="tabular-nums">{formatRelativeMinutes(req.minutesAgo)}</span>
                  </div>

                  {hasResponded ? (
                    <a
                      href={"/r/" + encodeURIComponent(req.id)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View request</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setRespondedIds((prev) => ({ ...prev, [req.id]: true }));
                        onRespondRequest(req.id);
                      }}
                      className="w-full py-1.5 px-3 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-[11.5px] font-semibold transition-colors cursor-pointer"
                    >
                      I can donate
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

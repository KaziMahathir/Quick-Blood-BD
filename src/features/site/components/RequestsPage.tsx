import { useMemo, useState } from 'react';
import { Clock, MapPin, Phone, Users } from 'lucide-react';
import type { BloodGroup, UrgentRequest } from '../types/blood';
import { formatRelativeMinutes } from '../utils/bloodLogic';

const FILTER_GROUPS: Array<BloodGroup | 'All'> = [
  'All',
  'A+',
  'A-',
  'B+',
  'B-',
  'AB+',
  'AB-',
  'O+',
  'O-',
];

interface RequestsPageProps {
  urgentRequests: UrgentRequest[];
  onBackHome: () => void;
  onOpenPostRequest: () => void;
  onRespondRequest: (id: string) => void;
}

export function RequestsPage({
  urgentRequests,
  onBackHome: _onBackHome,
  onOpenPostRequest: _onOpenPostRequest,
  onRespondRequest,
}: RequestsPageProps) {
  const [selectedGroup, setSelectedGroup] = useState<BloodGroup | 'All'>('All');
  const [respondedIds, setRespondedIds] = useState<Record<string, boolean>>({});

  const filteredRequests = useMemo(() => {
    if (selectedGroup === 'All') return urgentRequests;
    return urgentRequests.filter((req) => req.bloodGroup === selectedGroup);
  }, [urgentRequests, selectedGroup]);

  return (
    <section className="min-h-[75vh] bg-[#FCFCFD] page-start pb-10 sm:pb-14">
      <div className="page-width">
        <h1 className="page-title">
          Urgent Blood Requests
        </h1>

        {/* Blood Group Filter Pills */}
        <div className="page-gap flex flex-wrap gap-2">
          {FILTER_GROUPS.map((group) => {
            const active = selectedGroup === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => setSelectedGroup(group)}
                aria-pressed={active}
                className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0F172A] border-[#0F172A] text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                {group === 'All' ? `All (${urgentRequests.length})` : group}
              </button>
            );
          })}
        </div>

        {/* Requests Grid */}
        {filteredRequests.length === 0 ? (
          <div className="mt-8 bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <p className="text-sm font-semibold text-slate-900">
              No active requests for {selectedGroup}.
            </p>
            <button
              type="button"
              onClick={() => setSelectedGroup('All')}
              className="mt-3 text-xs font-semibold text-[#A61B23] hover:underline cursor-pointer"
            >
              Show all requests
            </button>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredRequests.map((req) => {
              const hasResponded = Boolean(respondedIds[req.id]);
              return (
                <article
                  key={req.id}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-11 h-11 rounded-xl bg-[#FDF2F4] border border-[#F5D6DC] text-[#B91130] font-display font-bold text-sm flex items-center justify-center shrink-0">
                          {req.bloodGroup}
                        </span>
                        <div className="min-w-0">
                          <h2 className="text-sm font-bold text-slate-950 truncate">
                            {req.hospital}
                          </h2>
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

                    <div className="mt-3.5 flex items-center justify-between text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                        <Clock className="w-3.5 h-3.5 text-[#A61B23]" aria-hidden="true" />
                        <span>{req.needBy}</span>
                      </span>
                      <span className="tabular-nums">{formatRelativeMinutes(req.minutesAgo)}</span>
                    </div>

                    {req.notes && (
                      <p className="mt-2.5 text-xs text-slate-600 bg-slate-50 rounded-lg px-3 py-2 leading-relaxed">
                        {req.notes}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{req.responsesCount} responded</span>
                      </span>
                      <span>{req.contactName}</span>
                    </div>

                    {hasResponded ? (
                      <a
                        href={"/r/" + encodeURIComponent(req.id)}
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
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
                        className="w-full py-2.5 px-3 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        I can donate
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

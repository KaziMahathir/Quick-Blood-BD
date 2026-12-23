import { useState } from 'react';
import { Clock, MapPin, Phone, Users } from 'lucide-react';
import type { UrgentRequest } from '../types/blood';
import { formatRelativeMinutes } from '../utils/bloodLogic';

interface RequestCardProps {
  request: UrgentRequest;
  heading?: 'h2' | 'h3';
  onRespondRequest: (id: string) => void;
}

export function RequestCard({ request: req, heading: Heading = 'h2', onRespondRequest }: RequestCardProps) {
  const [hasResponded, setHasResponded] = useState(false);

  return (
    <article className="row-span-4 grid grid-rows-subgrid grid-cols-[auto_minmax(0,1fr)_auto] gap-x-3 gap-y-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
      <span className="col-start-1 row-start-1 row-span-2 grid size-11 place-items-center self-start rounded-xl border border-[#F5D6DC] bg-[#FDF2F4] text-sm font-bold text-[#B91130]">
        {req.bloodGroup}
      </span>
      <Heading className="col-start-2 row-start-1 text-sm font-bold leading-5 text-slate-950 [overflow-wrap:anywhere]">
        {req.hospital}
      </Heading>
      <span className="col-start-3 row-start-1 self-start rounded-full bg-[#FDF2F4] px-2.5 py-0.5 text-[11px] font-semibold text-[#B91130]">
        {req.bags} {req.bags === 1 ? 'bag' : 'bags'}
      </span>
      <p className="col-start-2 col-end-4 row-start-2 flex items-start gap-1 pt-1 text-xs text-slate-600">
        <MapPin className="mt-0.5 size-3 shrink-0" aria-hidden="true" />
        <span className="[overflow-wrap:anywhere]">{req.area}</span>
      </p>

      <div className="col-span-full row-start-3 py-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
            <Clock className="size-3.5 text-[#A61B23]" aria-hidden="true" />
            {req.needBy}
          </span>
          <span className="tabular-nums">{formatRelativeMinutes(req.minutesAgo)}</span>
        </div>
        {req.notes && (
          <p className="mt-2.5 rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-600 [overflow-wrap:anywhere]">
            {req.notes}
          </p>
        )}
      </div>

      <div className="col-span-full row-start-4 space-y-3 border-t border-slate-200 pt-3">
        <div className="flex items-center justify-between text-xs text-slate-600">
          <span className="inline-flex items-center gap-1">
            <Users className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{req.responsesCount} responded</span>
          </span>
          <span>{req.contactName}</span>
        </div>

        {hasResponded ? (
          <a
            href={"/r/" + encodeURIComponent(req.id)}
            className="w-full min-h-11 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>View request</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => {
              setHasResponded(true);
              onRespondRequest(req.id);
            }}
            className="w-full min-h-11 py-2.5 px-3 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            I can donate
          </button>
        )}
      </div>
    </article>
  );
}

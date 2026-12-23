import { useMemo, useState } from 'react';
import type { BloodGroup, UrgentRequest } from '../types/blood';
import { RequestCard } from './RequestCard';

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
            {filteredRequests.map((req) => (
              <RequestCard key={req.id} request={req} onRespondRequest={onRespondRequest} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

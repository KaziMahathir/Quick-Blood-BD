import { ArrowRight } from 'lucide-react';
import type { Donor, UrgentRequest } from '../types/blood';
import { RequestCard } from './RequestCard';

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

  const recentRequests = urgentRequests.slice(0, 4);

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

          <div className="grid grid-cols-1 sm:grid-cols-2 min-[700px]:grid-cols-3 min-[1600px]:grid-cols-4 gap-5">
            {recentRequests.map((req) => (
              <RequestCard key={req.id} request={req} heading="h3" onRespondRequest={onRespondRequest} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

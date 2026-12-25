import { useSearchParams } from 'next/navigation';
import { monthsAgo } from '@/lib/format/date';
import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  Phone,
  SlidersHorizontal,
} from 'lucide-react';
import type { BloodGroup, Donor } from '../types/blood';
import {
  DHAKA_AREAS,
  getCompatibleDonorGroups,
  isEligibleByLastDonation,
} from '../utils/bloodLogic';
import type { Language } from '../data/copy';

interface FindBloodPageProps {
  district: string;
  language: Language;
  donors: Donor[];
  initialBloodGroup?: BloodGroup | 'All';
  initialArea?: string;
  onBackHome: () => void;
  onOpenRequestPage: () => void;
}

const ORDERED_GROUPS: Array<BloodGroup | 'All'> = [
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

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'QB';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return (parts[0]!.charAt(0) + parts[parts.length - 1]!.charAt(0)).toUpperCase();
}

export function FindBloodPage({
  language: _language,
  district,
  donors,
  initialBloodGroup = 'All',
  initialArea = 'All Dhaka',
  onBackHome: _onBackHome,
  onOpenRequestPage,
}: FindBloodPageProps) {
  const [bloodGroup, setBloodGroup] = useState<BloodGroup | 'All'>(initialBloodGroup);
  const params = useSearchParams();
  const requestedArea = params.get('area');
  const includeCompatible = params.get('compatible') !== 'false';
  const [area, setArea] = useState(() =>
    requestedArea && (DHAKA_AREAS.includes(requestedArea) || donors.some(d => d.area.toLowerCase() === requestedArea.toLowerCase()))
      ? requestedArea : initialArea
  );
  const [availableOnly, setAvailableOnly] = useState<boolean>(true);


  const filteredDonors = useMemo(() => {
    const allowedGroups: BloodGroup[] | null =
      bloodGroup === 'All' ? null : includeCompatible ? getCompatibleDonorGroups(bloodGroup) : [bloodGroup];

    const normalizedArea = area.trim().toLowerCase();
    const matchAnyArea = !normalizedArea || normalizedArea === 'all dhaka' || normalizedArea === 'all';

    return donors
      .filter((donor) => {
        const isAvailable = donor.availableNow && isEligibleByLastDonation(donor.lastDonationDate);
        if (availableOnly && !isAvailable) return false;
        if (allowedGroups && !allowedGroups.includes(donor.bloodGroup)) return false;
        if (!matchAnyArea && donor.area.toLowerCase() !== normalizedArea) return false;
        return true;
      })
      .sort((a, b) => {
        if (bloodGroup !== 'All') {
          const aExact = a.bloodGroup === bloodGroup ? 1 : 0;
          const bExact = b.bloodGroup === bloodGroup ? 1 : 0;
          if (aExact !== bExact) return bExact - aExact;
        }
        return b.totalDonations - a.totalDonations;
      });
  }, [donors, bloodGroup, area, availableOnly, includeCompatible]);

  const resetFilters = () => {
    setBloodGroup('All');
    setArea('All Dhaka');
    setAvailableOnly(true);
  };

  return (
    <div className="min-h-[80vh] bg-[#FCFCFD]">
      {/* Top Header Strip */}
      <section className="bg-[#FCFCFD]">
        <div className="page-width page-start">
          <h1 className="page-title">
            Find a donor near you
          </h1>
        </div>
      </section>

      {/* Main Filter + Grid Area */}
      <section className="page-width page-gap pb-16">
        {/* Filter Donors Card */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-4 sm:p-5">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900 mb-3.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#E11D48]" aria-hidden="true" />
            <span>Filter donors</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Any blood group */}
            <select
              aria-label="Filter by blood group"
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value as BloodGroup | 'All')}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#A61B23]/20 focus:border-[#A61B23] cursor-pointer"
            >
              <option value="All">Any blood group</option>
              {ORDERED_GROUPS.filter((g) => g !== 'All').map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>

            {/* All areas */}
            <select
              aria-label="Filter by area"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#A61B23]/20 focus:border-[#A61B23] cursor-pointer"
            >
              {Array.from(new Set([...(district==='Dhaka' ? DHAKA_AREAS : ['All Dhaka']),...donors.map(d=>d.area)])).map((a) => (
                <option key={a} value={a}>
                  {a === 'All Dhaka' ? 'All areas (' + district + ')' : a}
                </option>
              ))}
            </select>

            {/* Available only pill switch */}
            <button
              type="button"
              role="switch"
              aria-checked={availableOnly}
              onClick={() => setAvailableOnly((prev) => !prev)}
              className={`w-full rounded-xl border px-3.5 py-2.5 flex items-center justify-between text-sm font-medium transition-colors cursor-pointer ${
                availableOnly
                  ? 'border-emerald-300 bg-emerald-50/80 text-emerald-700'
                  : 'border-slate-200 bg-white text-slate-600'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    availableOnly ? 'bg-emerald-500' : 'bg-slate-300'
                  }`}
                  aria-hidden="true"
                />
                <span>Available only</span>
              </span>
              <span
                className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                  availableOnly ? 'bg-emerald-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                    availableOnly ? 'translate-x-4.5' : 'translate-x-1'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Results Counter */}
        <div className="mt-7 mb-4">
          <p className="text-sm text-slate-600">
            <span className="font-bold text-slate-950 tabular-nums">{filteredDonors.length}</span>{' '}
            {filteredDonors.length === 1 ? 'donor found' : 'donors found'}
          </p>
        </div>

        {/* Donor Cards Grid */}
        {filteredDonors.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <p className="text-base font-semibold text-slate-900">No matching donors found</p>
            <p className="mt-1.5 text-sm text-slate-500">
              Try broadening your filters or post an urgent blood request to alert nearby donors.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
              >
                Show all donors
              </button>
              <button
                type="button"
                onClick={onOpenRequestPage}
                className="px-4 py-2 rounded-lg bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#1E293B] cursor-pointer"
              >
                Post a blood request
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredDonors.map((donor) => {
              const isAvailable =
                donor.availableNow && isEligibleByLastDonation(donor.lastDonationDate);


              return (
                <article
                  key={donor.id}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-full bg-[#0F172A] text-white font-bold text-sm flex items-center justify-center shrink-0">
                        {getInitials(donor.name)}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h2 className="text-sm font-bold text-slate-950 truncate">
                            {donor.name}
                          </h2>
                          {donor.verified && (
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                              aria-label="Verified donor"
                            />
                          )}
                        </div>
                        <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500 truncate">
                          <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>{donor.area}, {district}</span>
                        </p>
                      </div>
                    </div>

                    <span className="px-2.5 py-1.5 rounded-lg bg-[#FDF2F4] text-[#B91130] font-bold text-xs shrink-0 tabular-nums">
                      {donor.bloodGroup}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span
                        className={`inline-flex items-center gap-1.5 font-semibold ${
                          isAvailable ? 'text-emerald-600' : 'text-slate-500'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isAvailable ? 'bg-emerald-500' : 'bg-slate-400'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{isAvailable ? 'Available now' : 'Resting'}</span>
                      </span>

                      <span className="text-slate-500 tabular-nums">
                        {donor.totalDonations} donations
                      </span>
                    </div>

                    <p className="text-xs text-slate-600">
                      {donor.lastDonationDate
                        ? `Last donated ${monthsAgo(new Date(donor.lastDonationDate))}`
                        : 'No previous donation'}
                    </p>
                  </div>

                  <div>
                    <a href={"/donors/" + encodeURIComponent(donor.id)} className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#11141C] text-white text-xs font-semibold"><Phone className="size-4" /> Contact donor</a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}



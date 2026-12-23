import { useMemo, useState } from 'react';
import { Clock, MapPin, Navigation, Phone, SlidersHorizontal } from 'lucide-react';
import type { BloodBank } from '@/features/blood-banks/types';
import type { Language } from '../data/copy';

type BankCategory = 'all' | 'licensed' | 'voluntary';

interface BloodBanksPageProps {
  banks: BloodBank[];
  language: Language;
  initialArea?: string;
  onBackHome: () => void;
}

export function BloodBanksPage({
  banks,
  initialArea = 'All districts',
  onBackHome: _onBackHome,
}: BloodBanksPageProps) {
  const [selectedArea, setSelectedArea] = useState<string>(initialArea || 'All districts');
  const [bankType, setBankType] = useState<BankCategory>('all');

  const areas = useMemo(() => {
    const unique = Array.from(new Set(banks.map((b) => b.district)));
    return ['All districts', ...unique];
  }, [banks]);

  const filteredBanks = useMemo(() => {
    return banks.filter((bank) => {
      if (selectedArea !== 'All districts' && bank.district !== selectedArea) {
        return false;
      }
      if (bankType !== 'all' && bank.kind !== bankType) {
        return false;
      }
      return true;
    });
  }, [banks, selectedArea, bankType]);

  return (
    <section className="min-h-[75vh] bg-[#FCFCFD] page-start pb-10 sm:pb-14">
      <div className="page-width">
        <h1 className="page-title">
          Licensed blood banks &amp; voluntary groups
        </h1>

        {/* Top Horizontal Filter Bar */}
        <div className="page-gap bg-white rounded-2xl border border-slate-200/90 shadow-xs p-4 sm:p-5">
          <div className="flex items-center justify-between gap-4 mb-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#E11D48]" aria-hidden="true" />
              <span>Filter directory</span>
            </div>
            <p className="text-xs font-mono text-slate-400">
              {filteredBanks.length} {filteredBanks.length === 1 ? 'location' : 'locations'} listed
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            <div className="sm:col-span-5">
              <select
                id="bb-page-area"
                aria-label="Filter by area"
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#A61B23]/20 focus:border-[#A61B23] cursor-pointer"
              >
                {areas.map((area) => (
                  <option key={area} value={area}>
                    {area === 'All districts' ? 'All districts' : area}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-7 flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'licensed', label: 'Blood banks' },
                  { id: 'voluntary', label: 'Voluntary' },
                ] as const
              ).map((item) => {
                const active = bankType === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setBankType(item.id)}
                    aria-pressed={active}
                    className={`flex-1 sm:flex-none px-4 py-2.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#0F172A] border-[#0F172A] text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full-Width Cards Grid */}
        <div className="mt-6">
            {filteredBanks.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
                <p className="text-sm font-semibold text-slate-900">
                  No blood banks match these filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedArea('All districts');
                    setBankType('all');
                  }}
                  className="mt-3 text-xs font-semibold text-[#A61B23] hover:underline cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredBanks.map((bank) => {
                  const type = bank.kind;
                  const mapsQuery = encodeURIComponent(`${bank.name}, ${bank.address}`);

                  return (
                    <article
                      key={bank.id}
                      className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <h2 className="text-sm sm:text-base font-bold text-slate-950 leading-snug">
                            {bank.name}
                          </h2>
                          <span
                            className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold shrink-0 border ${
                              type === 'licensed'
                                ? 'bg-[#FDF2F4] border-[#F5D6DC] text-[#B91130]'
                                : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                            }`}
                          >
                            {type === 'licensed' ? 'Licensed' : 'Voluntary'}
                          </span>
                        </div>

                        <div className="mt-3 space-y-1.5 text-xs text-slate-500">
                          <p className="flex items-start gap-1.5">
                            <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-400" aria-hidden="true" />
                            <span>
                              {bank.address} ({bank.district})
                            </span>
                          </p>
                          <p className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                            <span>{bank.hours}</span>
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 pt-1">
                        <a
                          aria-disabled={!bank.phone} href={bank.phone ? 'tel:' + bank.phone : undefined}
                          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{bank.phone ? 'Call' : 'No number listed'}</span>
                        </a>
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-slate-200 hover:border-slate-300 text-slate-800 text-xs font-semibold transition-colors"
                        >
                          <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Directions</span>
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
      </div>
    </section>
  );
}

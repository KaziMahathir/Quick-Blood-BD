const heroMapImage = '/images/hero_bd_map.png';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Clock,
  Droplet,
  Heart,
  MapPin,
  Megaphone,
  Search,
  X,
} from 'lucide-react';
import type {
  BloodGroup,
  Donor,
  NeedByOption,
  SearchTab,
  UrgentRequest,
} from '../types/blood';
import {
  ALL_BLOOD_GROUPS,
  DHAKA_AREAS,
  filterDonors,
  getCompatibleDonorGroups,
} from '../utils/bloodLogic';
import { HERO_IMAGE_PATH } from '../data/seedData';
import { HOMEPAGE_COPY, type Language } from '../data/copy';

interface HeroSectionProps {
  language: Language;
  isSignedIn?: boolean;
  donors: Donor[];
  urgentRequests: UrgentRequest[];
  searchBloodGroup: BloodGroup | 'All';
  searchArea: string;
  searchNeedBy: NeedByOption;
  activeSearchTab: SearchTab;
  onChangeSearchTab: (tab: SearchTab) => void;
  onChangeSearchBloodGroup: (val: BloodGroup | 'All') => void;
  onChangeSearchArea: (val: string) => void;
  onChangeSearchNeedBy: (val: NeedByOption) => void;
  onOpenRequestModal: (prefill?: {
    bloodGroup?: BloodGroup;
    area?: string;
    needBy?: NeedByOption;
  }) => void;
  onOpenDonorModal: () => void;
  onOpenUrgentModal: (selectedRequestId?: string) => void;
  onOpenBloodBanksModal: (area?: string) => void;
  onOpenReportModal: () => void;
}

const NEED_BY_OPTIONS: NeedByOption[] = [
  'Today (Urgent)',
  'Within 24 hours',
  'This week',
  'Any time',
];

export function HeroSection({
  language,
  isSignedIn = false,
  donors,
  urgentRequests: _urgentRequests,
  searchBloodGroup,
  searchArea,
  searchNeedBy,
  activeSearchTab,
  onChangeSearchTab,
  onChangeSearchBloodGroup,
  onChangeSearchArea,
  onChangeSearchNeedBy,
  onOpenRequestModal,
  onOpenDonorModal,
  onOpenUrgentModal: _onOpenUrgentModal,
  onOpenBloodBanksModal,
  onOpenReportModal: _onOpenReportModal,
}: HeroSectionProps) {
  const router = useRouter();
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [includeCompatible, setIncludeCompatible] = useState(true);
  const [pledgeDonor, setPledgeDonor] = useState<Donor | null>(null);

  const t = HOMEPAGE_COPY[language].hero;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeSearchTab === 'request') {
      onOpenRequestModal({
        bloodGroup: searchBloodGroup === 'All' ? 'O-' : searchBloodGroup,
        area: searchArea === 'All Dhaka' ? 'Shahbagh' : searchArea,
        needBy: searchNeedBy,
      });
      return;
    }
    if (activeSearchTab === 'banks') {
      onOpenBloodBanksModal(searchArea);
      return;
    }
    const params = new URLSearchParams();
    if (searchBloodGroup !== 'All') params.set('group', searchBloodGroup);
    if (searchArea.trim() && searchArea !== 'All Dhaka') params.set('area', searchArea.trim());
    if (!includeCompatible) params.set('compatible', 'false');
    params.set('needBy', searchNeedBy);
    router.push('/find' + (params.size ? '?' + params.toString() : ''));
  };

  return (
    <section id="top" className="relative bg-transparent pb-4 sm:pb-6">
      {/* Photographic Hero Stage */}
      <div className="relative bg-[#151A23] overflow-hidden">
        {/* Background Photo + Measured Readability Scrim */}
        {!heroImgFailed ? (
          <img
            src={HERO_IMAGE_PATH}
            alt="Sunlit voluntary blood donation room with red donor chairs and natural daylight"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-[50%_58%]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#1C222D] via-[#171C26] to-[#2B1418]"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#131720]/84 via-[#171C26]/68 to-[#131720]/44"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#11151E]/76 via-[#11151E]/12 to-[#11151E]/32"
        />
        {/* Mobile Watermark Map Behind Hero Text */}
        <img
          src={heroMapImage}
          alt=""
          aria-hidden="true"
          className="lg:hidden pointer-events-none select-none absolute right-[-10px] top-1/2 -translate-y-1/2 w-[260px] opacity-45 object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.18)]"
        />

        {/* Hero Main Content Grid */}
        <div className="relative page-width page-start pb-28 sm:pb-32 lg:pb-36">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-7 text-white">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:gap-2 sm:px-4 sm:py-1.5 rounded-full bg-white/[0.08] border border-white/15 backdrop-blur-md text-[9px] sm:text-[11.5px] font-semibold tracking-[0.03em] sm:tracking-[0.06em] uppercase text-white/95 mb-5 sm:mb-7">
                <Heart className="size-3 sm:size-3.5 text-[#D92332] shrink-0" aria-hidden="true" />
                <span>{t.eyebrowBadge}</span>
              </div>
              <h1
                className={`font-semibold tracking-[-0.015em] max-w-2xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] ${
                  language === 'bn'
                    ? 'text-[1.75rem] sm:text-[clamp(2.2rem,4.2vw,3.45rem)] leading-[1.22]'
                    : 'text-[1.9rem] sm:text-[clamp(2.65rem,4.7vw,4.05rem)] leading-[1.14]'
                }`}
              >
                <span className="block text-white">{t.headlineLine1}</span>
                <span className="block text-white">{t.headlineLine2}</span>
                <span className="block text-[#C81D2B] mt-0.5">{t.headlineAccent}</span>
              </h1>

              <p className="mt-4 sm:mt-5 text-[11.5px] sm:text-[14px] font-normal text-white/90 leading-relaxed max-w-xl flex flex-wrap items-center gap-x-2 sm:gap-x-2.5 gap-y-1 drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)]">
                <span>{t.subheadlineParts[0]}</span>
                <span aria-hidden="true" className="text-white/65 font-light">
                  |
                </span>
                <span>{t.subheadlineParts[1]}</span>
                <span aria-hidden="true" className="text-white/65 font-light">
                  |
                </span>
                <span>{t.subheadlineParts[2]}</span>
              </p>

              {/* Hero CTAs */}
              <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href={{
                    pathname: '/find',
                    query: {
                      ...(searchBloodGroup !== 'All' && { group: searchBloodGroup }),
                      ...(searchArea !== 'All Dhaka' && { area: searchArea }),
                    },
                  }}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[15px] font-semibold text-white bg-[#A61B23] hover:bg-[#8A141B] rounded-lg shadow-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A61B23] focus-visible:ring-offset-2"
                >
                  <Search className="size-3.5 shrink-0 sm:size-4" aria-hidden="true" />
                  <span>{t.primaryCta}</span>
                </Link>
                <button
                  type="button"
                  onClick={isSignedIn ? () => onOpenRequestModal() : onOpenDonorModal}
                  className="liquid-glass-btn inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[15px] font-semibold text-slate-900 rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                >
                  {isSignedIn ? (
                    <>
                      <span>Post a request</span>
                      <Megaphone className="size-3.5 shrink-0 sm:size-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>{t.secondaryCta}</span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-[18px] h-[18px] shrink-0"
                        aria-hidden="true"
                      >
                        <path d="M12 3.5c0 0-3.5 3.9-3.5 6.3a3.5 3.5 0 0 0 7 0C15.5 7.4 12 3.5 12 3.5Z" />
                        <path d="M4.5 16.5h4.2l2.1 1.4h4.5a1.5 1.5 0 0 0 0-3h-2.8" />
                        <path d="M4.5 19.2h9.2a3.2 3.2 0 0 0 2.4-1.1l2.8-2.9" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Column: Bangladesh Map Visual (Desktop) */}
            <div className="hidden lg:col-span-5 lg:flex justify-end">
              <div className="w-full max-w-[380px]">
                <img
                  src={heroMapImage}
                  alt="Map of Bangladesh with a red cross - Rescue lives, spread hope"
                  className="w-full h-auto block drop-shadow-[0_14px_28px_rgba(0,0,0,0.22)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Search Bar Card */}
      <div id="find-donors" className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 -mt-16 sm:-mt-20">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
          {/* 3 Search Mode Tabs */}
          <div
            role="tablist"
            aria-label="Blood network quick search"
            className="grid min-w-0 grid-cols-3 border-b border-slate-200 bg-slate-50/70"
          >
            {(
              [
                { id: 'find', label: t.searchTabs.find, icon: Search },
                { id: 'request', label: t.searchTabs.request, icon: Droplet },
                { id: 'banks', label: t.searchTabs.banks, icon: Building2 },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeSearchTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onChangeSearchTab(tab.id)}
                  className={`flex min-w-0 min-h-11 flex-col items-center justify-center gap-0.5 px-1 py-2 text-[10px] leading-tight text-center sm:min-h-0 sm:flex-row sm:gap-2 sm:px-3 sm:py-3.5 sm:text-sm font-semibold transition-colors cursor-pointer border-b-2 ${
                    isActive
                      ? 'bg-white text-slate-950 border-[#A61B23]'
                      : 'text-slate-600 hover:text-slate-900 border-transparent'
                  }`}
                >
                  <Icon className="size-3.5 shrink-0 sm:size-4" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Form Fields */}
          <form onSubmit={handleSearchSubmit} className="p-3 sm:p-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-end">
              {/* Field 1: Blood Group */}
              <div className="md:col-span-3">
                <label
                  htmlFor="hero-blood-group"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {t.fields.bloodGroup}
                </label>
                <div className="relative">
                  <Droplet
                    className="w-4 h-4 text-[#A61B23] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <select
                    id="hero-blood-group"
                    value={searchBloodGroup}
                    onChange={(e) =>
                      onChangeSearchBloodGroup(e.target.value as BloodGroup | 'All')
                    }
                    className="w-full pl-9 pr-3 min-h-10 py-2 text-[13px] sm:py-2.5 sm:text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A61B23]/25 focus:border-[#A61B23]"
                  >
                    <option value="All">{t.fields.allGroups}</option>
                    {ALL_BLOOD_GROUPS.map((group) => (
                      <option key={group} value={group}>
                        {group}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Field 2: Area / Thana */}
              <div className="md:col-span-3">
                <label
                  htmlFor="hero-area"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {t.fields.area}
                </label>
                <div className="relative">
                  <MapPin
                    className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="hero-area"
                    type="text"
                    list="hero-area-options"
                    value={searchArea}
                    onChange={(e) => onChangeSearchArea(e.target.value)}
                    placeholder="Type area or choose..."
                    className="w-full pl-9 pr-3 min-h-10 py-2 text-[13px] sm:py-2.5 sm:text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#A61B23]/25 focus:border-[#A61B23]"
                  />
                  <datalist id="hero-area-options">
                    {Array.from(new Set([...DHAKA_AREAS,...donors.map(d=>d.area)])).map((area) => (
                      <option key={area} value={area} />
                    ))}
                  </datalist>
                </div>
              </div>

              {/* Field 3: Need By */}
              <div className="md:col-span-3">
                <label
                  htmlFor="hero-need-by"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {t.fields.needBy}
                </label>
                <div className="relative">
                  <Clock
                    className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <select
                    id="hero-need-by"
                    value={searchNeedBy}
                    onChange={(e) => onChangeSearchNeedBy(e.target.value as NeedByOption)}
                    className="w-full pl-9 pr-3 min-h-10 py-2 text-[13px] sm:py-2.5 sm:text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A61B23]/25 focus:border-[#A61B23]"
                  >
                    {NEED_BY_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="md:col-span-3">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-10 py-2 px-5 bg-[#A61B23] hover:bg-[#8A141B] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#A61B23]"
                >
                  <span>{t.searchButtons[activeSearchTab]}</span>
                  <ArrowRight className="size-3.5 shrink-0 sm:size-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Helper Note */}
            <div className="mt-3 pt-2 border-t border-slate-100 sm:mt-4 sm:pt-3.5 flex flex-col sm:flex-row sm:items-center justify-end gap-2 text-xs text-slate-600">
              {activeSearchTab === 'find' && searchBloodGroup !== 'All' && (
                <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={includeCompatible}
                    onChange={(e) => setIncludeCompatible(e.target.checked)}
                    className="rounded border-slate-300 text-[#A61B23] focus:ring-[#A61B23]"
                  />
                  <span>
                    {t.includeCompatibleLabel} ({getCompatibleDonorGroups(searchBloodGroup).join(', ')})
                  </span>
                </label>
              )}
            </div>
          </form>

        </div>
      </div>
    </section>
  );
}





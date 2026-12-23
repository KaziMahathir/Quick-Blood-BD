const heroMapImage = '/images/hero_bd_map.png';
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
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [includeCompatible, setIncludeCompatible] = useState(true);
  const [pledgeDonor, setPledgeDonor] = useState<Donor | null>(null);

  const t = HOMEPAGE_COPY[language].hero;

  const matchingDonors = filterDonors(donors, {
    bloodGroup: searchBloodGroup,
    area: searchArea,
    needBy: searchNeedBy,
    includeCompatible,
  });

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
    setHasSearched(true);
  };

  const confirmRevealContact = (donor: Donor) => {
    window.location.assign("/donors/" + encodeURIComponent(donor.id));
    setPledgeDonor(null);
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
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.08] border border-white/15 backdrop-blur-md text-[11.5px] font-semibold tracking-[0.06em] uppercase text-white/95 mb-7">
                <Heart className="w-3.5 h-3.5 text-[#D92332] shrink-0" aria-hidden="true" />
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
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    onChangeSearchTab('find');
                    setHasSearched(true);
                    document.getElementById('find-donors')?.scrollIntoView({ behavior: 'smooth' });
                    document.getElementById('hero-blood-group')?.focus({ preventScroll: true });
                  }}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[15px] font-semibold text-white bg-[#A61B23] hover:bg-[#8A141B] rounded-lg shadow-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A61B23] focus-visible:ring-offset-2"
                >
                  <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.primaryCta}</span>
                </button>
                <button
                  type="button"
                  onClick={isSignedIn ? () => onOpenRequestModal() : onOpenDonorModal}
                  className="liquid-glass-btn inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[15px] font-semibold text-slate-900 rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                >
                  {isSignedIn ? (
                    <>
                      <span>Post a request</span>
                      <Megaphone className="w-4 h-4 shrink-0" aria-hidden="true" />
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
            className="grid grid-cols-3 border-b border-slate-200 bg-slate-50/70"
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
                  className={`flex items-center justify-center gap-2 py-3.5 px-3 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer border-b-2 ${
                    isActive
                      ? 'bg-white text-slate-950 border-[#A61B23]'
                      : 'text-slate-600 hover:text-slate-900 border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Form Fields */}
          <form onSubmit={handleSearchSubmit} className="p-5 sm:p-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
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
                    className="w-full pl-9 pr-3 py-2.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A61B23]/25 focus:border-[#A61B23]"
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
                    className="w-full pl-9 pr-3 py-2.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#A61B23]/25 focus:border-[#A61B23]"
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
                    className="w-full pl-9 pr-3 py-2.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A61B23]/25 focus:border-[#A61B23]"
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
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 bg-[#A61B23] hover:bg-[#8A141B] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#A61B23]"
                >
                  <span>{t.searchButtons[activeSearchTab]}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Helper Note */}
            <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-end gap-2 text-xs text-slate-600">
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

          {/* Live Search Results Drawer inside Search Card */}
          {hasSearched && activeSearchTab === 'find' && (
            <div
              data-testid="donor-search-results"
              className="border-t border-slate-200 bg-slate-50/75 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-950">
                    {matchingDonors.length}{' '}
                    {matchingDonors.length === 1 ? 'verified donor' : 'verified donors'} ready to
                    help
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {searchBloodGroup} · {searchArea} · {searchNeedBy}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setHasSearched(false)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-950 px-2.5 py-1.5 rounded-md hover:bg-slate-200/70 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>{t.closeResults}</span>
                </button>
              </div>

              {matchingDonors.length === 0 ? (
                <div className="bg-white rounded-xl border border-slate-200 p-6 text-center">
                  <p className="text-sm font-semibold text-slate-900">
                    No immediate donors found in {searchArea} for {searchBloodGroup}.
                  </p>
                  <p className="text-xs text-slate-600 mt-1 max-w-md mx-auto">
                    Try expanding Area / Thana to &ldquo;All Dhaka&rdquo;, post an urgent alert to
                    notify nearby matching donors, or check a licensed 24/7 blood bank.
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onChangeSearchArea('All Dhaka')}
                      className="px-4 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                    >
                      Search All Dhaka
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenRequestModal({
                          bloodGroup: searchBloodGroup === 'All' ? 'O-' : searchBloodGroup,
                          area: searchArea === 'All Dhaka' ? 'Shahbagh' : searchArea,
                          needBy: searchNeedBy,
                        })
                      }
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#A61B23] hover:bg-[#8A141B] rounded-lg transition-colors cursor-pointer"
                    >
                      Post Urgent Request
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {matchingDonors.map((donor) => {
                    return (
                      <div
                        key={donor.id}
                        className="bg-white rounded-xl border border-slate-200 p-4 flex items-start justify-between gap-4"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <span className="w-10 h-10 rounded-full bg-[#B91C1C] text-white font-display font-bold text-xs flex items-center justify-center shrink-0">
                            {donor.bloodGroup}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-950 truncate">
                              {donor.name}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {donor.area} · {donor.verified ? "Verified" : "Available"} · {donor.totalDonations} donations
                            </p>
                            <p className="text-xs text-slate-600 mt-1.5 leading-snug">
                              {donor.responseNote}
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                                                      <div className="space-y-1">
                              <button
                                type="button"
                                onClick={() => setPledgeDonor(donor)}
                                className="px-3 py-1.5 text-xs font-semibold text-white bg-[#11141C] hover:bg-[#A61B23] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                              >
                                {t.contactDonor}
                              </button>
                              </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Zero-Broker Contact Pledge Confirmation */}
              {pledgeDonor && (
                <div className="mt-4 bg-[#FBF0F1] border border-[#EBC7CB] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-slate-950">
                      Confirm voluntary direct contact with {pledgeDonor.name} ({pledgeDonor.bloodGroup})
                    </p>
                    <p className="text-xs text-slate-700 mt-0.5">
                      QuickBlood BD is strictly free. Never pay a single taka for blood—if anyone
                      asks for money, report them immediately.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPledgeDonor(null)}
                      className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-950 bg-white border border-slate-300 rounded-lg cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => confirmRevealContact(pledgeDonor)}
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#A61B23] hover:bg-[#8A141B] rounded-lg cursor-pointer whitespace-nowrap"
                    >
                      I Understand — Show Number
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

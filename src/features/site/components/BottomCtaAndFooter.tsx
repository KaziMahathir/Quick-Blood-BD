import Link from 'next/link';
import { AlertTriangle, ArrowRight, Clock, Droplet, FlaskConical } from 'lucide-react';
import type { UrgentRequest } from '../types/blood';
import { HOMEPAGE_COPY, type Language } from '../data/copy';
import { BrandLogo } from './BrandLogo';

interface BottomCtaAndFooterProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  urgentRequests: UrgentRequest[];
  onBecomeDonor: () => void;
  onOpenRequestModal: () => void;
  onOpenUrgentModal: (requestId?: string) => void;
  onOpenBloodBanksModal: () => void;
  onOpenEligibilityModal: () => void;
  onOpenReportModal: () => void;
  onJumpToSearch: () => void;
  onOpenStories?: () => void;
  showCtaBanner?: boolean;
  seamlessFooter?: boolean;
}

export function BottomCtaAndFooter({
  language,
  onChangeLanguage: _onChangeLanguage,
  urgentRequests: _urgentRequests,
  onBecomeDonor,
  onOpenRequestModal,
  onOpenUrgentModal,
  onOpenBloodBanksModal,
  onOpenEligibilityModal,
  onOpenReportModal,
  onJumpToSearch,
  onOpenStories,
  showCtaBanner = true,
  seamlessFooter = false,
}: BottomCtaAndFooterProps) {
  const cta = HOMEPAGE_COPY[language].bottomCta;
  const foot = HOMEPAGE_COPY[language].footer;

  const policyLinks = (
    <>
      <Link
        href="/#safety"
        className="text-left sm:whitespace-nowrap hover:text-[#A61B23] transition-colors"
      >
        {foot.links.privacyControl}
      </Link>
      <button
        type="button"
        onClick={onOpenReportModal}
        className="text-left sm:whitespace-nowrap hover:text-[#A61B23] transition-colors cursor-pointer"
      >
        {foot.links.zeroBrokerPolicy}
      </button>
    </>
  );

  return (
    <>
      {/* Full-Width Pure White CTA Section with Bottom-Docked Rose-Blush Card */}
      {showCtaBanner && (
      <section
        aria-labelledby="bottom-cta-heading"
        className="w-full bg-transparent"
      >
        <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-10 lg:px-12">
          <div className="grid w-full grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Statement & Primary Actions */}
            <div className="flex flex-col justify-center pb-10 pt-14 sm:pb-12 sm:pt-16 lg:col-span-6 lg:py-20 lg:pr-10">
              <h2
                id="bottom-cta-heading"
                className="font-display text-balance text-[28px] font-medium leading-[1.15] tracking-[-0.015em] text-slate-950 sm:text-[42px] lg:text-[46px]"
              >
                {cta.headlineBefore}
                <span className="text-[#A61B23]">{cta.headlineAccent}</span>
                {cta.headlineAfter}
              </h2>

              <p className="mt-3 sm:mt-4 max-w-[44ch] text-[11.5px] font-normal leading-[1.6] text-slate-700 sm:text-[15.5px]">
                {cta.subtext}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5 sm:gap-6">
                <button
                  type="button"
                  onClick={onBecomeDonor}
                  className="min-h-[46px] shrink-0 whitespace-nowrap rounded-lg bg-[#A61B23] px-7 py-3 text-[14.5px] font-semibold text-white shadow-md transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#8A141B] active:translate-y-0 cursor-pointer"
                >
                  Register as a Donor
                </button>

                <button
                  type="button"
                  onClick={onOpenEligibilityModal}
                  className="liquid-glass-btn group inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-slate-900 transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A61B23]"
                >
                  <span>{foot.links.canIDonate}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* Right Rose-Blush Blood-Fact Sheet Docked Flush to the Bottom Hairline */}
            <div className="flex items-stretch pt-2 lg:col-span-6 lg:justify-end lg:pt-24">
              <div className="w-full flex">
                <aside
                  aria-label="Blood donation facts"
                  className="liquid-glass w-full flex items-center rounded-t-[26px] rounded-b-none !border-b-0 px-5 py-5 sm:px-10 sm:py-7"
                >
                  <div className="w-full grid grid-cols-3 gap-2.5 sm:gap-5 divide-x divide-[#EED4DA]">
                    <div className="flex flex-col items-start gap-2 sm:gap-3 pr-2">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/80 border border-[#F4D9DF] flex items-center justify-center text-[#B91130]">
                        <Droplet className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-display text-sm sm:text-xl font-bold leading-tight text-[#0F172A] whitespace-nowrap">
                          5 Liters
                        </p>
                        <p className="mt-1 text-[10px] sm:text-xs leading-snug text-[#475569]">
                          Average adult blood volume
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-start gap-2 sm:gap-3 pl-3 sm:pl-5 pr-2">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/80 border border-[#F4D9DF] flex items-center justify-center text-[#D97706]">
                        <FlaskConical className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-display text-sm sm:text-xl font-bold leading-tight text-[#0F172A] whitespace-nowrap">
                          450 mL
                        </p>
                        <p className="mt-1 text-[10px] sm:text-xs leading-snug text-[#475569]">
                          Taken per donation
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-start gap-2 sm:gap-3 pl-3 sm:pl-5">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/80 border border-[#F4D9DF] flex items-center justify-center text-[#0284C7]">
                        <Clock className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-display text-sm sm:text-xl font-bold leading-tight text-[#0F172A] whitespace-nowrap">
                          120 Days
                        </p>
                        <p className="mt-1 text-[10px] sm:text-xs leading-snug text-[#475569]">
                          Natural RBC lifespan
                        </p>
                      </div>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Footer Field Style Footer */}
      <footer
        className={`${
          seamlessFooter ? 'bg-transparent' : 'qb-signature-gradient'
        } w-full text-slate-900 overflow-hidden border-t border-slate-200/70`}
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 pb-8 pt-10 sm:px-10 sm:pt-14 lg:px-12 lg:pt-16">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:gap-12">
            {/* Brand & Tagline */}
            <div className="max-w-[260px] shrink-0">
              <Link
                href="/#top"
                className="block w-fit hover:opacity-80"
              >
                <BrandLogo placement="footer" />
              </Link>
              <p className="mt-3.5 text-xs sm:text-[13.5px] leading-[1.6] text-slate-600">{foot.tagline}</p>
              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href="#instagram"
                  aria-label="QuickBlood BD on Instagram"
                  className="w-11 h-11 rounded-lg bg-white/80 border border-slate-200 hover:border-[#A61B23] hover:text-[#A61B23] text-slate-700 flex items-center justify-center transition-colors shadow-2xs"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.65 1.45a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8A3.2 3.2 0 1 0 12 15.2 3.2 3.2 0 0 0 12 8.8Z" />
                  </svg>
                </a>
                <a
                  href="#facebook"
                  aria-label="QuickBlood BD on Facebook"
                  className="w-11 h-11 rounded-lg bg-white/80 border border-slate-200 hover:border-[#A61B23] hover:text-[#A61B23] text-slate-700 flex items-center justify-center transition-colors shadow-2xs"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                    <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56H16.8V4.14c-.3-.04-1.32-.14-2.51-.14-2.48 0-4.18 1.51-4.18 4.3v2.3H7.3v3.2h2.81V22h3.39Z" />
                  </svg>
                </a>
                <a
                  href="#linkedin"
                  aria-label="QuickBlood BD on LinkedIn"
                  className="w-11 h-11 rounded-lg bg-white/80 border border-slate-200 hover:border-[#A61B23] hover:text-[#A61B23] text-slate-700 flex items-center justify-center transition-colors shadow-2xs"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.96 1.96 0 1 0 5.25 7.42 1.96 1.96 0 0 0 5.25 3.5ZM20.44 13.02c0-3.11-1.66-4.56-3.88-4.56-1.79 0-2.59.98-3.04 1.67V8.5H10.15c.04.96 0 11 0 11h3.37v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.86-1.34 1.31 0 1.84 1 1.84 2.47V19.5h3.37l-.27-6.48Z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Navigation Columns */}
            <nav
              aria-label="Footer navigation"
              className="grid flex-1 grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-8 sm:gap-y-8 sm:grid-cols-3 lg:max-w-[540px]"
            >
              <div>
                <h3 className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-wider text-[#A61B23]">
                  {foot.columns.findBlood}
                </h3>
                <ul className="mt-3 space-y-2 sm:mt-3.5 sm:space-y-2.5">
                  <li>
                    <button
                      type="button"
                      onClick={onJumpToSearch}
                      className="text-left text-xs sm:text-[13.5px] font-medium leading-[1.45] text-slate-950 transition-colors duration-150 hover:text-[#A61B23] cursor-pointer"
                    >
                      {foot.links.findDonors}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenRequestModal}
                      className="text-left text-xs sm:text-[13.5px] font-medium leading-[1.45] text-slate-950 transition-colors duration-150 hover:text-[#A61B23] cursor-pointer"
                    >
                      {foot.links.postRequest}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenUrgentModal()}
                      className="text-left text-xs sm:text-[13.5px] font-medium leading-[1.45] text-slate-950 transition-colors duration-150 hover:text-[#A61B23] cursor-pointer"
                    >
                      {foot.links.urgentRequests}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenBloodBanksModal}
                      className="text-left text-xs sm:text-[13.5px] font-medium leading-[1.45] text-slate-950 transition-colors duration-150 hover:text-[#A61B23] cursor-pointer"
                    >
                      {foot.links.bloodBanks}
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-wider text-[#A61B23]">
                  {foot.columns.donate}
                </h3>
                <ul className="mt-3 space-y-2 sm:mt-3.5 sm:space-y-2.5">
                  <li>
                    <button
                      type="button"
                      onClick={onBecomeDonor}
                      className="text-left text-xs sm:text-[13.5px] font-medium leading-[1.45] text-slate-950 transition-colors duration-150 hover:text-[#A61B23] cursor-pointer"
                    >
                      {foot.links.becomeDonor}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenEligibilityModal}
                      className="text-left text-xs sm:text-[13.5px] font-medium leading-[1.45] text-slate-950 transition-colors duration-150 hover:text-[#A61B23] cursor-pointer"
                    >
                      {foot.links.canIDonate}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenStories}
                      className="text-left text-xs sm:text-[13.5px] font-medium leading-[1.45] text-slate-950 transition-colors duration-150 hover:text-[#A61B23] cursor-pointer"
                    >
                      {foot.links.stories}
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-wider text-[#A61B23]">
                  {foot.columns.safety}
                </h3>
                <ul className="mt-3 space-y-2 sm:mt-3.5 sm:space-y-2.5">
                  <li>
                    <Link
                      href="/#safety"
                      className="block text-left text-xs sm:text-[13.5px] font-medium leading-[1.45] text-slate-950 transition-colors duration-150 hover:text-[#A61B23]"
                    >
                      {foot.links.howWeKeepSafe}
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenReportModal}
                      className="text-left text-xs sm:text-[13.5px] font-medium leading-[1.45] text-slate-950 transition-colors duration-150 hover:text-[#A61B23] cursor-pointer"
                    >
                      {foot.links.reportMisuse}
                    </button>
                  </li>
                </ul>
              </div>
              <div className="sm:hidden">
                <h3 className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-wider text-[#A61B23]">
                  {language === 'bn' ? 'নীতিমালা' : 'Policies'}
                </h3>
                <div className="mt-3 flex flex-col items-start gap-2 text-xs sm:text-[13.5px] font-medium leading-[1.45] text-slate-950">
                  {policyLinks}
                </div>
              </div>
            </nav>
          </div>

          {/* Quiet Fraud Safety Warning Row */}
          <div className="mt-8 border-t border-slate-950/10 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="flex items-start gap-2.5 text-[11px] sm:text-[12.5px] leading-[1.55] text-slate-800">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-[#A61B23]"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <span>{foot.disclaimer}</span>
            </p>
            <Link
              href="/#top"
              className="text-xs font-semibold text-slate-950 hover:text-[#A61B23] whitespace-nowrap shrink-0 transition-colors"
            >
              Back to top ↑
            </Link>
          </div>

          {/* Giant Interactive Wordmark (Footer Field style) */}
          <div
            aria-hidden="true"
            className="mt-8 pt-4 select-none flex items-center justify-center overflow-hidden"
          >
            <div className="font-display font-bold tracking-[-0.04em] leading-[0.88] text-[clamp(2rem,10vw,9.5rem)] flex">
              {'QuickBlood BD'.split('').map((char, idx) => (
                <span
                  key={`${char}-${idx}`}
                  className="inline-block transition-transform duration-300 ease-out hover:-translate-y-3 cursor-default text-slate-950 hover:text-[#A61B23]"
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="w-full border-t border-slate-950/10 bg-white/30">
          <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start justify-between gap-3 px-4 py-4 text-[11px] sm:text-[12.5px] font-medium text-slate-800 sm:flex-row sm:items-center sm:px-10 lg:px-12">
            <p>{foot.copyright}</p>

            <div className="hidden flex-wrap items-center gap-7 sm:flex">{policyLinks}</div>
          </div>
        </div>
      </footer>
    </>
  );
}

import { useState } from 'react';
import { Menu, X, Megaphone } from 'lucide-react';
import { HOMEPAGE_COPY, type Language } from '../data/copy';
import type { Donor } from '../types/blood';

interface NavbarProps {
  language: Language;
  signedInDonor: Donor | null;
  onChangeLanguage: (lang: Language) => void;
  onOpenRequestModal: () => void;
  onOpenSignInModal: () => void;
  onJumpToSearch: () => void;
  onOpenRequestsPage?: () => void;
  onOpenBloodBanks?: () => void;
  onOpenStories?: () => void;
  onOpenAbout?: () => void;
  onGoHome?: (scrollToId?: string) => void;
}

export function Navbar({
  language,
  signedInDonor,
  onChangeLanguage: _onChangeLanguage,
  onOpenRequestModal,
  onOpenSignInModal,
  onJumpToSearch,
  onOpenRequestsPage,
  onOpenBloodBanks,
  onOpenStories,
  onOpenAbout,
  onGoHome,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = HOMEPAGE_COPY[language].nav;

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* Top Infinite Marquee Banner */}
      <div className="bg-[#A61B23] text-white border-b border-white/15 overflow-hidden py-2">
        <div className="animate-qb-marquee text-xs font-medium tracking-normal whitespace-nowrap">
          <span className="inline-flex items-center gap-10 px-5">
            <span>🩸 রক্ত দিন, জীবন বাঁচান। জরুরি মুহূর্তে নির্ভরযোগ্য সঙ্গী।</span>
            <span className="text-white/30">•</span>
            <span>🩸 রক্তদান হোক মানবতার অঙ্গীকার। আপনার রক্তে বেঁচে উঠুক একটি প্রাণ।</span>
            <span className="text-white/30">•</span>
            <span>🩸 রক্ত দিন, জীবন বাঁচান। জরুরি মুহূর্তে নির্ভরযোগ্য সঙ্গী।</span>
            <span className="text-white/30">•</span>
            <span>🩸 রক্তদান হোক মানবতার অঙ্গীকার। আপনার রক্তে বেঁচে উঠুক একটি প্রাণ।</span>
            <span className="text-white/30">•</span>
          </span>
          <span className="inline-flex items-center gap-10 px-5" aria-hidden="true">
            <span>🩸 রক্ত দিন, জীবন বাঁচান। জরুরি মুহূর্তে নির্ভরযোগ্য সঙ্গী।</span>
            <span className="text-white/30">•</span>
            <span>🩸 রক্তদান হোক মানবতার অঙ্গীকার। আপনার রক্তে বেঁচে উঠুক একটি প্রাণ।</span>
            <span className="text-white/30">•</span>
            <span>🩸 রক্ত দিন, জীবন বাঁচান। জরুরি মুহূর্তে নির্ভরযোগ্য সঙ্গী।</span>
            <span className="text-white/30">•</span>
            <span>🩸 রক্তদান হোক মানবতার অঙ্গীকার। আপনার রক্তে বেঁচে উঠুক একটি প্রাণ।</span>
            <span className="text-white/30">•</span>
          </span>
        </div>
      </div>

      {/* Main 3-Zone Liquid Glass Navigation Bar */}
      <header className="liquid-glass !border-x-0 !border-t-0 w-full">
        <div className="page-width h-16 flex items-center justify-between min-[1120px]:grid min-[1120px]:grid-cols-[auto_1fr_auto] gap-2 sm:gap-6">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              if (onGoHome) {
                e.preventDefault();
                onGoHome();
              }
            }}
            className="min-[1120px]:justify-self-start flex items-center gap-2 text-slate-950 font-semibold text-base sm:text-lg tracking-[-0.015em] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A61B23] rounded-md"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M12 2.25C12 2.25 5.25 10.1 5.25 14.85C5.25 18.66 8.27 21.75 12 21.75C15.73 21.75 18.75 18.66 18.75 14.85C18.75 10.1 12 2.25 12 2.25Z"
                fill="#A61B23"
              />
              <path
                d="M9.75 15.25C9.75 16.55 10.7 17.65 11.95 17.85"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <span>QuickBlood BD</span>
          </a>

          {/* Zone 2: Centered Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden min-[1120px]:flex min-[1120px]:justify-self-center items-center gap-8 text-sm font-medium text-slate-600"
          >
            <a
              href="#find-donors"
              onClick={(e) => {
                e.preventDefault();
                onJumpToSearch();
              }}
              className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#A61B23]"
            >
              {t.findBlood}
            </a>
            <button
              type="button"
              onClick={onOpenRequestsPage}
              className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#A61B23] cursor-pointer"
            >
              {t.donate}
            </button>
            <button
              type="button"
              onClick={onOpenBloodBanks}
              className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#A61B23] cursor-pointer"
            >
              {t.bloodBanks}
            </button>
            <button
              type="button"
              onClick={onOpenStories}
              className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#A61B23] cursor-pointer"
            >
              {t.stories}
            </button>
            <button
              type="button"
              onClick={onOpenAbout}
              className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#A61B23] cursor-pointer"
            >
              {t.about}
            </button>
          </nav>

          {/* Zone 3: Sign In Action (+ Mobile Menu Button on small screens) */}
          <div className="min-[1120px]:justify-self-end flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSignInModal}
              className={
                signedInDonor
                  ? 'inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#A61B23]'
                  : 'liquid-glass-btn px-2 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-slate-900 rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#A61B23]'
              }
            >
              {signedInDonor ? (
                <>
                  <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-[#A61B23] text-white text-[11px] font-semibold leading-none">
                    {signedInDonor.bloodGroup}
                  </span>
                  <span>{signedInDonor.name.split(' ')[0]}</span>
                </>
              ) : (
                t.signIn
              )}
            </button>
            <button
              type="button"
              onClick={onOpenRequestModal}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#131924] hover:bg-[#1E2636] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#131924]"
            >
              <span>{t.requestBlood}</span>
              <Megaphone className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="min-[1120px]:hidden p-1.5 sm:p-2.5 text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="min-[1120px]:hidden liquid-glass !border-x-0 !border-b-0 px-4 py-3 space-y-1"
          >
            <a
              href="#find-donors"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onJumpToSearch();
              }}
              className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              {t.findBlood}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRequestsPage?.();
              }}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              {t.donate}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBloodBanks?.();
              }}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              {t.bloodBanks}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRequestModal();
              }}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              {t.requestBlood}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenStories?.();
              }}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              {t.stories}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAbout?.();
              }}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              {t.about}
            </button>
            <div className="pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRequestModal();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#131924] hover:bg-[#1E2636] rounded-lg transition-colors"
              >
                <span>{t.requestBlood}</span>
                <Megaphone className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </nav>
        )}
      </header>
    </div>
  );
}

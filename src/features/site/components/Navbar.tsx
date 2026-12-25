import { BrandLogo } from './BrandLogo';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { Menu, X, Megaphone, CircleUserRound } from 'lucide-react';
import { HOMEPAGE_COPY, type Language } from '../data/copy';


interface NavbarProps {
  language: Language;
  signedIn: boolean;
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
  signedIn,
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
  const [menuMounted, setMenuMounted] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const pathname = usePathname();
  const t = HOMEPAGE_COPY[language].nav;
  const menuItem = (active: boolean) =>
    `flex min-h-14 w-full items-center gap-4 border-t border-slate-400 px-5 text-left text-2xl font-medium transition-colors hover:text-[#A61B23] sm:px-7 ${active ? 'text-[#A61B23]' : 'text-slate-950'}`;
  const menuNumber = (active: boolean) =>
    `w-5 text-[10px] font-semibold ${active ? 'text-[#A61B23]' : 'text-slate-600'}`;

  useEffect(() => {
    if (mobileMenuOpen) {
      const mount = window.setTimeout(() => setMenuMounted(true), 0);
      return () => window.clearTimeout(mount);
    }
    const hide = window.setTimeout(() => setMenuVisible(false), 0);
    const remove = window.setTimeout(() => setMenuMounted(false), 320);
    return () => {
      window.clearTimeout(hide);
      window.clearTimeout(remove);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!menuMounted) return;
    const frame = requestAnimationFrame(() => setMenuVisible(mobileMenuOpen));
    return () => cancelAnimationFrame(frame);
  }, [menuMounted, mobileMenuOpen]);

  useEffect(() => {
    if (!menuMounted) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuMounted]);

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
        <div className="page-width h-16 flex items-center justify-between max-[360px]:px-2 min-[1120px]:grid min-[1120px]:grid-cols-[auto_1fr_auto] gap-1 sm:gap-6">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              if (onGoHome) {
                e.preventDefault();
                onGoHome();
              }
            }}
            className="min-w-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A61B23]"
          >
            <BrandLogo placement="header" />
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
                signedIn
                  ? 'inline-flex size-11 items-center justify-center text-slate-900 hover:text-[#A61B23] rounded-lg transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#A61B23]'
                  : 'liquid-glass-btn px-2 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-slate-900 rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#A61B23]'
              }
            >
              {signedIn ? (
                <>
                  <CircleUserRound className="size-5" strokeWidth={1.8} aria-hidden="true" />
                  <span className="sr-only">{language === 'bn' ? 'প্রোফাইল' : 'My profile'}</span>
                </>
              ) : t.signIn}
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
              className="min-[1120px]:hidden grid size-11 place-items-center sm:size-auto sm:p-2.5 text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile full-screen navigation */}
        {menuMounted && createPortal(
          <nav
            aria-label="Mobile navigation"
            className={`fixed inset-x-0 bottom-0 top-24 z-30 flex min-[1120px]:hidden flex-col overflow-y-auto border-t border-white/60 bg-white/75 text-slate-950 shadow-xl backdrop-blur-xl backdrop-saturate-150 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${menuVisible ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0 pointer-events-none'}`}
          >
            <p className="px-5 pb-2 pt-8 text-xs font-semibold uppercase tracking-widest text-[#A61B23] sm:px-7 sm:pt-12">Menu</p>
            <button type="button" onClick={() => { setMobileMenuOpen(false); onGoHome?.(); }}
              aria-current={pathname === '/' ? 'page' : undefined}
              className={menuItem(pathname === '/')}>
              <span className={menuNumber(pathname === '/')}>00</span>Home
            </button>
            <a
              href="#find-donors"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onJumpToSearch();
              }}
              aria-current={pathname === '/find' ? 'page' : undefined}
              className={menuItem(pathname === '/find')}
            >
              <span className={menuNumber(pathname === '/find')}>01</span>{t.findBlood}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRequestsPage?.();
              }}
              aria-current={pathname === '/requests' ? 'page' : undefined}
              className={menuItem(pathname === '/requests')}
            >
              <span className={menuNumber(pathname === '/requests')}>02</span>{t.donate}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBloodBanks?.();
              }}
              aria-current={pathname === '/blood-banks' ? 'page' : undefined}
              className={menuItem(pathname === '/blood-banks')}
            >
              <span className={menuNumber(pathname === '/blood-banks')}>03</span>{t.bloodBanks}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenStories?.();
              }}
              aria-current={pathname === '/stories' ? 'page' : undefined}
              className={menuItem(pathname === '/stories')}
            >
              <span className={menuNumber(pathname === '/stories')}>04</span>{t.stories}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAbout?.();
              }}
              aria-current={pathname === '/about' ? 'page' : undefined}
              className={menuItem(pathname === '/about')}
            >
              <span className={menuNumber(pathname === '/about')}>05</span>{t.about}
            </button>
            <div className="border-t border-slate-400 p-5 sm:p-7">
              <button type="button" onClick={() => { setMobileMenuOpen(false); onOpenRequestModal(); }}
                aria-current={pathname === '/request' ? 'page' : undefined}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#131924] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1E2636] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A61B23]">
                {t.requestBlood}<Megaphone className="size-4" aria-hidden="true" />
              </button>
            </div>
          </nav>,
          document.body
        )}
      </header>
    </div>
  );
}

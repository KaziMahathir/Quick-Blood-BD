import Link from "next/link";
import { Heart, Search } from "lucide-react";
import { routes } from "@/config/site";
import { HeroSearchPanel } from "./HeroSearchPanel";

export function Hero() {
  return (
    <section className="relative bg-transparent pb-4 sm:pb-6">
      {/* Photographic Hero Stage */}
      <div className="relative bg-[#151A23] overflow-hidden">
        {/* Background Photo + Readability Scrims */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero_dhaka_donation_1797445575464.jpg"
          alt="Sunlit voluntary blood donation room with red donor chairs and natural daylight"
          className="absolute inset-0 w-full h-full object-cover object-[50%_58%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#131720]/84 via-[#171C26]/68 to-[#131720]/44"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#11151E]/76 via-[#11151E]/12 to-[#11151E]/32"
        />
        {/* Mobile Watermark Map Behind Hero Text */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero_bd_map.png"
          alt=""
          aria-hidden="true"
          className="lg:hidden pointer-events-none select-none absolute right-[-10px] top-1/2 -translate-y-1/2 w-[260px] opacity-45 object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.18)]"
        />

        {/* Hero Main Content Grid */}
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-28 sm:pt-16 sm:pb-32 lg:pt-20 lg:pb-36">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-7 text-white">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.08] border border-white/15 backdrop-blur-md text-[11.5px] font-semibold tracking-[0.06em] uppercase text-white/95 mb-7">
                <Heart className="w-3.5 h-3.5 text-[#D92332] shrink-0" aria-hidden="true" />
                <span>Free · Nonprofit · Bangladesh</span>
              </div>
              <h1 className="font-display font-semibold tracking-[-0.015em] max-w-2xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] text-[1.9rem] sm:text-[clamp(2.65rem,4.7vw,4.05rem)] leading-[1.14]">
                <span className="block text-white">Save lives through</span>
                <span className="block text-white">blood donation.</span>
                <span className="block text-[#C81D2B] mt-0.5">100% free, always.</span>
              </h1>

              <p className="mt-4 sm:mt-5 text-[11.5px] sm:text-[14px] font-normal text-white/90 leading-relaxed max-w-xl flex flex-wrap items-center gap-x-2 sm:gap-x-2.5 gap-y-1 drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)]">
                <span>Connecting donors</span>
                <span aria-hidden="true" className="text-white/65 font-light">|</span>
                <span>Saving lives</span>
                <span aria-hidden="true" className="text-white/65 font-light">|</span>
                <span>Building hope</span>
              </p>

              {/* Hero CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="#find-donors"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[15px] font-semibold text-white bg-[#A61B23] hover:bg-[#8A141B] rounded-lg shadow-md transition-colors whitespace-nowrap shrink-0"
                >
                  <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Search Donors</span>
                </Link>
                <Link
                  href={routes.donate}
                  className="liquid-glass-btn inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[15px] font-semibold text-slate-900 rounded-xl transition-all whitespace-nowrap shrink-0"
                >
                  <span>Become a Donor</span>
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
                </Link>
              </div>
            </div>

            {/* Right Column: Bangladesh Map Visual (Desktop) */}
            <div className="hidden lg:col-span-5 lg:flex justify-end">
              <div className="w-full max-w-[380px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero_bd_map.png"
                  alt="Map of Bangladesh with a red cross - Rescue lives, spread hope"
                  className="w-full h-auto block drop-shadow-[0_14px_28px_rgba(0,0,0,0.22)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Search Bar Card */}
      <div id="find-donors" className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 -mt-16 sm:-mt-20 scroll-mt-24">
        <HeroSearchPanel />
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowRight, Clock, Droplet, FlaskConical } from "lucide-react";
import { routes } from "@/config/site";

export function ClosingCta() {
  return (
    <section
      aria-labelledby="bottom-cta-heading"
      className="w-full bg-transparent border-t border-slate-100"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-10 lg:px-12">
        <div className="grid w-full grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Left Statement & Primary Actions */}
          <div className="flex flex-col justify-center pb-10 pt-14 sm:pb-12 sm:pt-16 lg:col-span-6 lg:py-20 lg:pr-10">
            <h2
              id="bottom-cta-heading"
              className="font-display text-balance text-[28px] font-medium leading-[1.15] tracking-[-0.015em] text-slate-950 sm:text-[42px] lg:text-[46px]"
            >
              One donation can save up to <span className="text-[#A61B23]">three lives</span> in your city.
            </h2>

            <p className="mt-3 sm:mt-4 max-w-[44ch] text-[12px] font-normal leading-[1.6] text-slate-700 sm:text-[15.5px]">
              Join a community of verified volunteer donors across Bangladesh. You stay in full
              control of when and where you help.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5 sm:gap-6">
              <Link
                href={routes.donate}
                className="inline-flex items-center justify-center min-h-[46px] shrink-0 whitespace-nowrap rounded-[10px] bg-[#A61B23] px-7 py-3 text-[14.5px] font-semibold text-white shadow-md transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#8A141B]"
              >
                Register as a Donor
              </Link>

              <Link
                href={routes.eligibility}
                className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap text-[14.5px] font-medium text-slate-950 underline-offset-4 transition-colors duration-150 hover:text-[#A61B23] hover:underline"
              >
                <span>Can I donate today?</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right Rose-Blush Blood-Fact Sheet Docked Flush to Bottom */}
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
  );
}

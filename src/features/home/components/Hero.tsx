import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { routes } from "@/config/site";
import type { PublicBloodRequest } from "@/features/blood-requests/types";
import { HeroSearchPanel } from "./HeroSearchPanel";
import { UrgentCard } from "./UrgentCard";

const AVATARS = [
  { initials: "NI", bg: "bg-[#fbe9eb]" },
  { initials: "TH", bg: "bg-[#e5f1ea]" },
  { initials: "MK", bg: "bg-[#dce3e8]" },
  { initials: "SA", bg: "bg-[#fff4e5]" },
];

export function Hero({ urgent }: { urgent: PublicBloodRequest[] }) {
  return (
    <section className="bg-paper">
      <div className="relative">
        <Image src="/home/hero-photo.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,32,42,0.9)_0%,rgba(23,32,42,0.55)_45%,rgba(23,32,42,0.1)_70%,rgba(23,32,42,0.25)_100%)] max-lg:bg-[rgba(23,32,42,0.75)]"
        />
        <Container className="relative grid gap-10 pt-12 pb-[130px] lg:grid-cols-[640px_400px] lg:justify-between lg:pt-[72px]">
          <div className="flex flex-col items-start gap-6 lg:pt-4">
            <p className="flex items-center gap-2 rounded-full bg-white/14 px-3.5 py-2 text-xs font-semibold tracking-[0.06em] text-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/home/hero-fav.svg" alt="" width={20} height={20} />
              FREE · NONPROFIT · BANGLADESH
            </p>
            <h1 className="font-display text-5xl leading-[52px] font-bold tracking-[-0.02em] text-white sm:text-[72px] sm:leading-[76px]">
             Save lives through blood donation.
              <br />
              <span className="text-[#b91c32]">100% free, always.</span>
            </h1>
            <p className="max-w-[560px] text-lg leading-7 text-[#dce3e8]">
              Connecting donors | saving lives | building hope.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href={routes.eligibility} className="flex h-14 items-center justify-center rounded-sm bg-white px-6 text-base font-semibold text-ink hover:bg-paper">
                Can I donate today?
              </Link>
              <Link href={routes.donate} className="flex h-14 items-center justify-center gap-2 rounded-sm border-2 border-white px-6 text-base font-semibold text-white hover:bg-white/10">
                Become a donor
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/home/hero-give.svg" alt="" width={20} height={20} />
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex" aria-hidden="true">
                {AVATARS.map((avatar) => (
                  <span key={avatar.initials} className={`-mr-3 grid size-11 place-items-center rounded-full border-2 border-white text-sm font-bold text-ink last:mr-0 ${avatar.bg}`}>
                    {avatar.initials}
                  </span>
                ))}
              </div>
              <p className="text-sm leading-5 font-medium text-white">
                Every donor is phone-verified
                <br />
                and can turn alerts off any time.
              </p>
            </div>
          </div>
          <UrgentCard requests={urgent} tone="glass" />
        </Container>
      </div>
      <Container className="relative -mt-[95px] pb-[26px]">
        <HeroSearchPanel />
      </Container>
    </section>
  );
}

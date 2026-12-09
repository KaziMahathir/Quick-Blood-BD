import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { routes } from "@/config/site";
import { BD_GROUP_SHARE } from "@/lib/blood/blood-groups";

const SEGMENT_COLORS: Record<string, string> = {
  "B+": "#4a2830",
  "O+": "#5e2c36",
  "A+": "#74303c",
  "AB+": "#8a3542",
};

/** Dark band: what share of Bangladesh has each group, as one proportional bar. */
export function BloodGroupShare() {
  const segments = BD_GROUP_SHARE.rows.map((row) => ({ ...row, rounded: Math.round(row.percent) }));
  const rh = { ...BD_GROUP_SHARE.rhNegative, rounded: Math.round(BD_GROUP_SHARE.rhNegative.percent) };

  return (
    <section aria-labelledby="groups" className="bg-ink">
      <Container className="flex flex-col gap-6 py-20 lg:py-[120px]">
        <div className="flex flex-col gap-6 pb-10 lg:flex-row">
          <div className="flex flex-col gap-4 lg:w-[424px]">
            <p className="text-xs leading-4 font-semibold tracking-[0.08em] text-[#a9b4be]">KNOW YOUR GROUP</p>
            <h2 id="groups" className="font-display text-[32px] leading-9 font-semibold tracking-[-0.02em] text-white lg:text-[40px] lg:leading-[44px]">
              B+ is the most common group in Bangladesh. Rh− is rare.
            </h2>
          </div>
          <p className="text-lg leading-7 text-[#a9b4be] lg:w-[424px] lg:pt-8">
            Rh-negative groups are about 4% of people. If you are Rh−, register now: you may be the only match nearby.
          </p>
          <div className="flex flex-col items-start gap-6 lg:w-[424px] lg:pt-8">
            <p className="text-lg leading-7 text-[#a9b4be]">
              Knowing your group takes one blood test. Add it to your donor profile and only matching requests reach you.
            </p>
            <Link href={routes.donate} className="flex h-12 items-center justify-center rounded-sm bg-paper px-6 text-base font-semibold text-ink hover:bg-white">
              Become a donor
            </Link>
          </div>
        </div>

        <div className="flex h-16 overflow-hidden rounded-xl" role="img" aria-label={segments.map((s) => `${s.label} about ${s.rounded}%`).concat(`Rh negative about ${rh.rounded}%`).join(", ")}>
          {segments.map((segment) => (
            <div key={segment.label} className="flex min-w-0 items-center pl-3 sm:pl-5" style={{ flex: `${segment.percent} 1 0`, background: SEGMENT_COLORS[segment.label] }}>
              <span className="font-display text-base font-semibold text-white sm:text-xl">{segment.label}</span>
            </div>
          ))}
          <div className="flex min-w-[42px] items-center justify-center bg-[#e23a4c] sm:min-w-[54px]" style={{ flex: `${rh.percent} 1 0` }}>
            <span className="font-display text-sm font-semibold text-white sm:text-base">Rh−</span>
          </div>
        </div>

        <div className="flex pb-4" aria-hidden="true">
          {segments.map((segment, index) => (
            <div key={segment.label} className="flex min-w-0 flex-col gap-1 border-l-2 border-[#3a4652] py-1 pl-2 sm:pl-5" style={{ flex: `${segment.percent} 1 0` }}>
              <span className="text-sm font-semibold whitespace-nowrap text-white sm:text-xl">≈ {segment.rounded}%</span>
              {index === 0 && <span className="text-sm text-[#a9b4be]">Most common</span>}
            </div>
          ))}
          <div className="flex min-w-[42px] flex-col border-l-2 border-[#e23a4c] py-1 pl-2 sm:min-w-[54px]" style={{ flex: `${rh.percent} 1 0` }}>
            <span className="text-xs font-semibold whitespace-nowrap text-[#ff8a96] sm:text-base">≈ {rh.rounded}%</span>
          </div>
        </div>

        <p className="text-xs text-[#7d8893]">Source: KYAMC Journal, Gazipur hospital study (n = 3,561). Rounded.</p>
      </Container>
    </section>
  );
}

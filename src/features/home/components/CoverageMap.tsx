import { Container } from "@/components/layout/Container";

const PHASES = [
  {
    marker: "/home/map/marker-live.svg",
    title: "Phase 1 · Dhaka division",
    body: "Pilot in Dhaka, Gazipur, Narayanganj, Tangail and Faridpur, where hospital demand and Facebook requests are highest.",
  },
  {
    marker: "/home/map/marker-phase2.svg",
    title: "Phase 2 · All 8 divisional cities",
    body: "Chattogram, Rajshahi, Khulna, Sylhet, Barishal, Rangpur and Mymensingh, each with its licensed blood banks listed.",
  },
  {
    marker: "/home/map/marker-phase3.svg",
    title: "Phase 3 · District towns",
    body: "Then district hospitals, starting where rare-group requests most often go unmet.",
  },
];

/**
 * Division shapes from the Figma map, positioned as percentages of the 483.84 × 679.32 map box.
 * `bleed` is the SVG's stroke overflow beyond its box (top/right/bottom/left = vertical/horizontal).
 * `dot` and `label` are the city marker and name, also as box percentages (top, right, bottom, left).
 */
const DIVISIONS: Array<{ name: string; file: string; box: string; bleed: [number, number]; dot?: string; label?: string }> = [
  { name: "Barishal", file: "barishal", box: "59.68% 36.42% 20.46% 39.7%", bleed: [0.74, 0.87], dot: "69.77% 52.33% 28.98% 45.83%", label: "66.88% 47.76% 30.77% 41.08%" },
  { name: "Chattogram", file: "chattogram", box: "40.59% 0% 2.23% 54.73%", bleed: [0.26, 0.46], dot: "63.31% 19.17% 35.44% 79%", label: "60.42% 12.09% 37.22% 71.58%" },
  { name: "Dhaka", file: "dhaka", box: "31.82% 30.7% 36.98% 26.43%", bleed: [0.47, 0.48] },
  { name: "Khulna", file: "khulna", box: "41.49% 58.02% 17.89% 11.47%", bleed: [0.36, 0.68], dot: "62.44% 71.23% 36.31% 26.93%", label: "59.55% 67.7% 38.1% 22.79%" },
  { name: "Mymensingh", file: "mymensingh", box: "22.18% 30.65% 60% 35.13%", bleed: [0.83, 0.6], dot: "31.39% 47.72% 67.36% 50.45%", label: "28.5% 39.86% 69.15% 42.37%" },
  { name: "Rajshahi", file: "rajshahi", box: "24.09% 61.52% 51.68% 0%", bleed: [0.61, 0.54], dot: "33.79% 79.2% 64.96% 18.97%", label: "30.89% 74.46% 66.75% 13.97%" },
  { name: "Rangpur", file: "rangpur", box: "2.21% 60.13% 71.99% 1.22%", bleed: [0.57, 0.53], dot: "12.1% 77.38% 86.66% 20.78%", label: "9.2% 72.64% 88.44% 15.78%" },
  { name: "Sylhet", file: "sylhet", box: "24.99% 4.3% 55.37% 63.08%", bleed: [0.75, 0.63], dot: "33.97% 21.45% 64.78% 76.72%", label: "31.08% 18.19% 66.57% 73.13%" },
];

function BangladeshCoverage() {
  return (
    // Stage is 872 × 720 in the design; everything inside is placed in percentages of it.
    <div className="relative aspect-[872/720] w-full max-w-[872px]" role="img" aria-label="Map of Bangladesh's eight divisions. Dhaka division is live first.">
      <div className="absolute top-[2.78%] left-[22.32%] h-[94.35%] w-[55.49%]">
        {DIVISIONS.map((division) => (
          <div key={division.name}>
            <div className="absolute" style={{ inset: division.box }}>
              <div className="absolute" style={{ inset: `-${division.bleed[0]}% -${division.bleed[1]}%` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/home/map/${division.file}.svg`} alt="" className="block size-full max-w-none" />
              </div>
            </div>
            {division.dot && (
              <div className="absolute" style={{ inset: division.dot }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/home/map/dot-a.svg" alt="" className="absolute inset-0 block size-full" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/home/map/dot-b.svg" alt="" className="absolute inset-0 block size-full" />
              </div>
            )}
            {division.label && (
              <p className="absolute flex justify-center text-center text-[9px] font-bold whitespace-nowrap text-ink-muted sm:text-[13.4px]" style={{ inset: division.label }}>
                {division.name}
              </p>
            )}
          </div>
        ))}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/home/map/marker-dhaka.svg" alt="" className="absolute top-[42.5%] left-[45.41%] w-[6.42%]" />
      <span className="absolute top-[51.39%] left-[42.09%] rounded-md bg-ink px-2.5 py-1.5 text-[10px] font-semibold whitespace-nowrap text-white sm:text-xs">
        Dhaka · live first
      </span>
    </div>
  );
}

export function CoverageMap() {
  return (
    <section aria-labelledby="coverage" className="bg-white">
      <Container className="flex flex-col items-center gap-6 py-20 lg:flex-row lg:py-[120px] lg:pr-[43px] lg:pl-[77px]">
        <div className="flex w-full flex-col gap-10 lg:w-[424px] lg:shrink-0">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-semibold tracking-[0.08em] text-ink-muted">WHERE WE WORK</p>
            <h2 id="coverage" className="font-display text-[32px] leading-9 font-semibold tracking-[-0.02em] text-ink lg:text-[40px] lg:leading-[44px]">
              Starting in Dhaka. Growing district by district.
            </h2>
          </div>
          <ol className="flex flex-col gap-10">
            {PHASES.map((phase) => (
              <li key={phase.title} className="flex items-start gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={phase.marker} alt="" width={24} height={24} className="shrink-0" />
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-[22px] leading-7 font-bold tracking-[-0.01em] text-ink">{phase.title}</h3>
                  <p className="max-w-[384px] text-base leading-6 text-ink-muted">{phase.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex w-full justify-center lg:flex-1">
          <BangladeshCoverage />
        </div>
      </Container>
    </section>
  );
}

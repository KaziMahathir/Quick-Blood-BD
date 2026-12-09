import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { FraudTip } from "@/components/ui/FraudTip";
import { routes } from "@/config/site";

const STEPS = [
  "You ask a donor. They see your request, never your number.",
  "They say yes or no, usually within 15 minutes.",
  "When they say yes, you both see each other’s number and call.",
];

interface ResultsAsideProps {
  requestHref: string;
  district: string;
  /** "B− & O−" — the groups an urgent request would alert. */
  groups: string;
  /** Short hospital or district name for the mobile copy, e.g. "DMCH". */
  near: string;
}

/**
 * Right column on results: fraud warning, how asking works, and the fallback to an urgent request.
 * On mobile (M-A2) only the fallback card shows, retitled "Need more options?".
 */
export function ResultsAside({ requestHref, district, groups, near }: ResultsAsideProps) {
  return (
    <aside className="flex flex-col gap-6">
      <div className="hidden sm:block">
        <FraudTip />
      </div>
      <section className="hidden flex-col gap-4 rounded-md border border-line bg-white p-6 sm:flex">
        <h2 className="text-lg leading-7 font-semibold text-ink">How asking works</h2>
        <ol className="flex flex-col gap-4">
          {STEPS.map((step, i) => (
            <li key={step} className="flex items-start gap-3">
              <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-paper text-sm leading-5 font-medium text-ink">
                {i + 1}
              </span>
              <span className="text-sm leading-5 text-ink-2">{step}</span>
            </li>
          ))}
        </ol>
      </section>
      <section className="flex flex-col gap-4 rounded-md border border-line bg-white p-4 sm:p-6">
        <h2 className="text-lg leading-7 font-semibold text-ink">
          <span className="sm:hidden">Need more options?</span>
          <span className="hidden sm:inline">Not the right donor?</span>
        </h2>
        <p className="text-sm leading-5 text-ink-muted">
          <span className="sm:hidden">
            Post once to alert all {groups} donors near {near} at the same time.
          </span>
          <span className="hidden sm:inline">Post an urgent request and we’ll alert every matching donor near the hospital.</span>
        </p>
        <ButtonLink href={requestHref} variant="line">
          Post an urgent request
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ui/arrow-ink.svg" alt="" width={20} height={20} />
        </ButtonLink>
        <Link href={`${routes.bloodBanks}?district=${encodeURIComponent(district)}`} className="text-sm leading-5 font-medium text-ink-2 hover:text-ink hover:underline">
          Licensed blood banks in {district} →
        </Link>
      </section>
    </aside>
  );
}

import Link from "next/link";
import { routes } from "@/config/site";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { formatDate } from "@/lib/format/date";

interface NextEligibleCardProps {
  eligibleNow: boolean;
  nextEligible: Date | null;
  daysLeft: number;
  recovery: number;
}

export function NextEligibleCard({ eligibleNow, nextEligible, daysLeft, recovery }: NextEligibleCardProps) {
  return (
    <div className="space-y-3">
      {!eligibleNow && nextEligible && (
        <>
          <p className="text-sm font-medium">Next donation · {formatDate(nextEligible)}</p>
          <ProgressBar value={recovery} label="Time since last donation" />
          <p className="text-xs text-slate-600">{daysLeft} {daysLeft === 1 ? "day" : "days"} left in your waiting period</p>
        </>
      )}
      <Link href={routes.eligibility} className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#0F172A] px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-700">
        Check my eligibility
      </Link>
    </div>
  );
}

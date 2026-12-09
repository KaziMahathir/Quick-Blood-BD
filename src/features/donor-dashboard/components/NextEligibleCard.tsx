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
    <div className="flex flex-col gap-2.5 rounded-[24px] bg-ink p-6 text-white">
      <span className="type-eyebrow !text-night-accent">{eligibleNow ? "You can donate" : "Next eligible date"}</span>
      <span className="font-display text-[32px] leading-10 font-extrabold sm:text-4xl">
        {eligibleNow || !nextEligible ? "Today" : formatDate(nextEligible)}
      </span>
      <ProgressBar value={recovery} label="Recovery since last donation" tone="night" />
      <span className="type-cap !text-night-muted">
        {eligibleNow ? "You'll get alerts for compatible requests nearby." : `${daysLeft} days to go. Alerts are paused until then.`}
      </span>
    </div>
  );
}

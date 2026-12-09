import { cn } from "@/lib/cn";

interface FraudTipProps {
  title?: string;
  body?: string;
  className?: string;
}

/** QBBD v3 "Fraud tip" card: red alert icon in a blush circle, title and one-line guidance. */
export function FraudTip({
  title = "Never send money in advance",
  body = "Donors give for free. If anyone asks for bKash, Nagad or Rocket money, stop and report them.",
  className,
}: FraudTipProps) {
  return (
    <aside className={cn("flex items-start gap-4 rounded-md border border-line bg-white p-6", className)}>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blush">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/ui/alert.svg" alt="" width={24} height={24} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-base leading-6 font-semibold text-ink">{title}</p>
        <p className="text-sm leading-5 text-ink-muted">{body}</p>
      </div>
    </aside>
  );
}

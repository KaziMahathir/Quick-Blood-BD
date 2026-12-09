import { cn } from "@/lib/cn";

export type StepState = "done" | "current" | "upcoming";

export interface Step {
  title: string;
  detail: string;
  state: StepState;
}

/** QBBD v3 "Progress step" list: green check when done, ringed dot when current, empty ring when upcoming. */
export function ProgressSteps({ steps, className }: { steps: Step[]; className?: string }) {
  return (
    <ol className={cn("flex flex-col gap-6", className)}>
      {steps.map((step) => (
        <li key={step.title} className="flex items-start gap-4" aria-current={step.state === "current" ? "step" : undefined}>
          {step.state === "done" ? (
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-forest">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/ui/step-check.svg" alt="" width={20} height={20} />
            </span>
          ) : step.state === "current" ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/ui/step-current.svg" alt="" width={32} height={32} className="shrink-0" />
          ) : (
            <span className="size-8 shrink-0 rounded-full border-2 border-line bg-white" />
          )}
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <span className={cn("text-base leading-6 font-semibold", step.state === "upcoming" ? "text-ink-4" : "text-ink")}>
              <span className="sr-only">{step.state === "done" ? "Done: " : step.state === "current" ? "Now: " : "Next: "}</span>
              {step.title}
            </span>
            <span className="text-sm leading-5 text-ink-muted">{step.detail}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

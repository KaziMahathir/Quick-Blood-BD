"use client";

import { useState } from "react";
import { routes } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip, chipBase } from "@/components/ui/Chip";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/cn";
import { ELIGIBILITY_QUESTIONS, evaluateEligibility, type EligibilityAnswers } from "../lib/eligibility-check";

function AnswerButton({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(chipBase, "h-10 min-w-16 justify-center", selected ? "bg-brand-soft text-brand-strong" : "bg-subtle text-ink hover:bg-line")}
    >
      {children}
    </button>
  );
}

/** Six yes/no screening questions with a live result panel. Answers never leave the browser. */
export function EligibilityQuiz() {
  const [answers, setAnswers] = useState<EligibilityAnswers>({});
  const result = evaluateEligibility(answers);
  const answer = (id: string, value: boolean) => setAnswers((a) => ({ ...a, [id]: value }));

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-8">
      <ol className="grid gap-3 sm:grid-cols-2">
        {ELIGIBILITY_QUESTIONS.map((q) => (
          <li key={q.id}>
            <Card className="flex h-full flex-col gap-3 p-[18px]">
              <span id={`q-${q.id}`} className="type-small">
                {q.text}
              </span>
              <div role="group" aria-labelledby={`q-${q.id}`} className="mt-auto flex gap-1.5">
                <AnswerButton selected={answers[q.id] === true} onClick={() => answer(q.id, true)}>
                  Yes
                </AnswerButton>
                <AnswerButton selected={answers[q.id] === false} onClick={() => answer(q.id, false)}>
                  No
                </AnswerButton>
              </div>
            </Card>
          </li>
        ))}
      </ol>

      <div aria-live="polite" className="lg:sticky lg:top-28">
        {result.state === "incomplete" && (
          <Card className="flex flex-col gap-2 p-7">
            <span className="type-h3">
              {result.answered} of {result.total} answered
            </span>
            <ProgressBar value={result.answered / result.total} label="Questions answered" />
            <span className="type-small text-ink-muted">Answer all six to see your result.</span>
          </Card>
        )}
        {result.state === "eligible" && (
          <Card className="flex flex-col gap-2.5 border-2 border-success p-7">
            <Chip tone="ok" dot className="self-start">
              You can donate
            </Chip>
            <p className="type-h3">Great, you&apos;re eligible today</p>
            <p className="type-small text-ink-muted">We&apos;ll alert you only for compatible requests within your travel distance.</p>
            <ButtonLink href={routes.dashboard}>Finish and go to my dashboard</ButtonLink>
          </Card>
        )}
        {result.state === "not-yet" && (
          <Card className="flex flex-col gap-2.5 border-2 border-pending-line p-7">
            <Chip tone="pending" dot className="self-start">
              Not right now
            </Chip>
            <p className="type-h3">Thanks for checking</p>
            <p className="type-small text-ink-muted">
              One answer means you should wait. Register anyway, and we&apos;ll remind you when you can give.
            </p>
            <ButtonLink href={routes.dashboard} variant="secondary">
              Register and remind me
            </ButtonLink>
          </Card>
        )}
      </div>
    </div>
  );
}

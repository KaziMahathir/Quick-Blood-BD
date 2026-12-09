export interface EligibilityQuestion {
  id: string;
  text: string;
  /** The answer that allows donating today. */
  passingAnswer: boolean;
}

/** The six screening questions from the prototype. The blood bank does the final check. */
export const ELIGIBILITY_QUESTIONS: readonly EligibilityQuestion[] = [
  { id: "age", text: "Are you between 18 and 60 years old?", passingAnswer: true },
  { id: "weight", text: "Do you weigh at least 50 kg?", passingAnswer: true },
  { id: "interval", text: "Has it been 4 months or more since you last gave blood?", passingAnswer: true },
  { id: "illness", text: "Fever or antibiotics in the last 2 weeks?", passingAnswer: false },
  { id: "pregnancy", text: "Are you pregnant or breastfeeding?", passingAnswer: false },
  { id: "tattoo", text: "A tattoo or piercing in the last 6 months?", passingAnswer: false },
];

export type EligibilityAnswers = Partial<Record<string, boolean>>;

export type EligibilityResult =
  | { state: "incomplete"; answered: number; total: number }
  | { state: "eligible" }
  | { state: "not-yet" };

export function evaluateEligibility(answers: EligibilityAnswers, questions = ELIGIBILITY_QUESTIONS): EligibilityResult {
  const answered = questions.filter((q) => answers[q.id] !== undefined).length;
  if (answered < questions.length) return { state: "incomplete", answered, total: questions.length };
  return questions.every((q) => answers[q.id] === q.passingAnswer) ? { state: "eligible" } : { state: "not-yet" };
}

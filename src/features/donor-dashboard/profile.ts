export const steps = [
  ["district", "Which district are you in?"],
  ["area", "Which neighbourhood are you near?"],
  ["usuallyFree", "When are you usually free?"],
  ["travelKm", "How far can you travel in km?"],
  ["lastDonation", "When did you last donate?"],
] as const;

export type Answers = Record<typeof steps[number][0], string>;
export const times = ["Any time", "Mornings", "Afternoons", "Evenings", "Weekends"];

export function completeness(done: string[]) {
  return 50 + steps.filter(([key]) => done.includes(key)).length * 10;
}

import { describe, expect, it } from "vitest";
import { ELIGIBILITY_QUESTIONS, evaluateEligibility } from "./eligibility-check";

const passing = Object.fromEntries(ELIGIBILITY_QUESTIONS.map((q) => [q.id, q.passingAnswer]));

describe("evaluateEligibility", () => {
  it("is incomplete until all six are answered", () => {
    expect(evaluateEligibility({ age: true })).toEqual({ state: "incomplete", answered: 1, total: 6 });
  });

  it("passes when every answer is the safe one", () => {
    expect(evaluateEligibility(passing)).toEqual({ state: "eligible" });
  });

  it("asks to wait if any answer fails", () => {
    expect(evaluateEligibility({ ...passing, tattoo: true })).toEqual({ state: "not-yet" });
    expect(evaluateEligibility({ ...passing, weight: false })).toEqual({ state: "not-yet" });
  });
});

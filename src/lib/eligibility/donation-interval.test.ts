import { describe, expect, it } from "vitest";
import { daysUntilEligible, isEligibleOn, nextEligibleDate, recoveryProgress } from "./donation-interval";

const today = new Date("2026-12-03T10:00:00Z");
const daysAgo = (n: number) => new Date(today.getTime() - n * 24 * 60 * 60 * 1000);

describe("donation interval", () => {
  it("first-time donors are eligible", () => {
    expect(isEligibleOn(null, today)).toBe(true);
    expect(nextEligibleDate(null)).toBeNull();
    expect(recoveryProgress(null, today)).toBe(1);
  });

  it("requires 120 days between donations", () => {
    expect(isEligibleOn(daysAgo(119), today)).toBe(false);
    expect(isEligibleOn(daysAgo(120), today)).toBe(true);
  });

  it("counts the days left", () => {
    expect(daysUntilEligible(daysAgo(80), today)).toBe(40);
    expect(daysUntilEligible(daysAgo(200), today)).toBe(0);
  });

  it("reports progress through the waiting period", () => {
    expect(recoveryProgress(daysAgo(60), today)).toBeCloseTo(0.5);
  });
});

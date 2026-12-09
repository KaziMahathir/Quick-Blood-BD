/**
 * Whole-blood donors must wait this long between donations. The design's copy says
 * "4 months", and Bangladeshi blood banks commonly use 120 days.
 */
export const DONATION_INTERVAL_DAYS = 120;

const DAY_MS = 24 * 60 * 60 * 1000;

export function nextEligibleDate(lastDonation: Date | null): Date | null {
  if (!lastDonation) return null;
  return new Date(lastDonation.getTime() + DONATION_INTERVAL_DAYS * DAY_MS);
}

/** A donor who never gave, or whose last donation is at least 120 days ago, can give today. */
export function isEligibleOn(lastDonation: Date | null, today: Date = new Date()): boolean {
  const next = nextEligibleDate(lastDonation);
  return next === null || next.getTime() <= today.getTime();
}

export function daysUntilEligible(lastDonation: Date | null, today: Date = new Date()): number {
  const next = nextEligibleDate(lastDonation);
  if (!next) return 0;
  return Math.max(0, Math.ceil((next.getTime() - today.getTime()) / DAY_MS));
}

/** Share of the waiting period already served, 0–1. */
export function recoveryProgress(lastDonation: Date | null, today: Date = new Date()): number {
  if (!lastDonation) return 1;
  const served = (today.getTime() - lastDonation.getTime()) / (DONATION_INTERVAL_DAYS * DAY_MS);
  return Math.min(1, Math.max(0, served));
}

export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

export type BloodGroup = (typeof BLOOD_GROUPS)[number];

export function isBloodGroup(value: unknown): value is BloodGroup {
  return typeof value === "string" && (BLOOD_GROUPS as readonly string[]).includes(value);
}

export function isRhNegative(group: BloodGroup): boolean {
  return group.endsWith("-");
}

/**
 * Blood-group distribution in Bangladesh, from the hospital study the design cites
 * (KYAMC Journal, n = 3,561). Rh-negative groups are reported together.
 */
export const BD_GROUP_SHARE = {
  source: "KYAMC Journal, hospital study (n = 3,561)",
  rows: [
    { label: "B+", percent: 32.9 },
    { label: "O+", percent: 30.4 },
    { label: "A+", percent: 24.0 },
    { label: "AB+", percent: 8.8 },
  ],
  rhNegative: { label: "All Rh−", percent: 3.9 },
} as const;

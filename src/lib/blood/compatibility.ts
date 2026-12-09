import { BLOOD_GROUPS, type BloodGroup } from "./blood-groups";

/**
 * Red-cell compatibility: which donor groups a patient of each group can receive.
 * Order matters — the patient's own group first, then the most common substitutes.
 */
const RECEIVES_FROM: Record<BloodGroup, readonly BloodGroup[]> = {
  "A+": ["A+", "A-", "O+", "O-"],
  "A-": ["A-", "O-"],
  "B+": ["B+", "B-", "O+", "O-"],
  "B-": ["B-", "O-"],
  "AB+": ["AB+", "AB-", "A+", "A-", "B+", "B-", "O+", "O-"],
  "AB-": ["AB-", "A-", "B-", "O-"],
  "O+": ["O+", "O-"],
  "O-": ["O-"],
};

/** Donor groups that can give red cells to a patient with `patient` group. */
export function compatibleDonorGroups(patient: BloodGroup): readonly BloodGroup[] {
  return RECEIVES_FROM[patient];
}

/** Patient groups a donor with `donor` group can give to. */
export function recipientGroupsFor(donor: BloodGroup): BloodGroup[] {
  return BLOOD_GROUPS.filter((patient) => RECEIVES_FROM[patient].includes(donor));
}

export function canDonate(donor: BloodGroup, patient: BloodGroup): boolean {
  return RECEIVES_FROM[patient].includes(donor);
}

/** Human summary used under the group picker, e.g. "B-, O-" or "all groups". */
export function describeCompatibleGroups(patient: BloodGroup): string {
  const groups = RECEIVES_FROM[patient];
  if (groups.length === BLOOD_GROUPS.length) return "all groups";
  if (groups.length === 1) return `${groups[0]} only`;
  return groups.join(", ");
}

/** Short phrasing for sentences, e.g. "B- and O-" or "A+, A-, O+, O-". */
export function describeCompatibleGroupsInline(patient: BloodGroup): string {
  const groups = RECEIVES_FROM[patient];
  if (groups.length === BLOOD_GROUPS.length) return "all groups";
  if (groups.length === 1) return `${groups[0]} only`;
  if (groups.length === 2) return `${groups[0]} and ${groups[1]}`;
  return groups.join(", ");
}

export const DIVISIONS = [
  "Dhaka",
  "Chattogram",
  "Rajshahi",
  "Khulna",
  "Barishal",
  "Sylhet",
  "Rangpur",
  "Mymensingh",
] as const;

export type Division = (typeof DIVISIONS)[number];

/** The 64 districts, grouped by division. Each division has a district of the same name. */
export const DISTRICTS_BY_DIVISION: Record<Division, readonly string[]> = {
  Dhaka: ["Dhaka", "Faridpur", "Gazipur", "Gopalganj", "Kishoreganj", "Madaripur", "Manikganj", "Munshiganj", "Narayanganj", "Narsingdi", "Rajbari", "Shariatpur", "Tangail"],
  Chattogram: ["Chattogram", "Bandarban", "Brahmanbaria", "Chandpur", "Cox's Bazar", "Cumilla", "Feni", "Khagrachhari", "Lakshmipur", "Noakhali", "Rangamati"],
  Rajshahi: ["Rajshahi", "Bogura", "Chapainawabganj", "Joypurhat", "Naogaon", "Natore", "Pabna", "Sirajganj"],
  Khulna: ["Khulna", "Bagerhat", "Chuadanga", "Jashore", "Jhenaidah", "Kushtia", "Magura", "Meherpur", "Narail", "Satkhira"],
  Barishal: ["Barishal", "Barguna", "Bhola", "Jhalokati", "Patuakhali", "Pirojpur"],
  Sylhet: ["Sylhet", "Habiganj", "Moulvibazar", "Sunamganj"],
  Rangpur: ["Rangpur", "Dinajpur", "Gaibandha", "Kurigram", "Lalmonirhat", "Nilphamari", "Panchagarh", "Thakurgaon"],
  Mymensingh: ["Mymensingh", "Jamalpur", "Netrokona", "Sherpur"],
};

/** Every district, busiest divisional cities first so the default select order is useful. */
export const ALL_DISTRICTS: readonly string[] = [
  ...DIVISIONS,
  ...DIVISIONS.flatMap((division) => DISTRICTS_BY_DIVISION[division].filter((d) => d !== division)).sort(),
];

export function isDistrict(value: unknown): value is string {
  return typeof value === "string" && ALL_DISTRICTS.includes(value);
}

export function divisionOf(district: string): Division | undefined {
  return DIVISIONS.find((division) => DISTRICTS_BY_DIVISION[division].includes(district));
}

/** Other districts in the same division, used to widen a search that found nobody. */
export function neighbouringDistricts(district: string, limit = 2): string[] {
  const division = divisionOf(district);
  if (!division) return [];
  return DISTRICTS_BY_DIVISION[division].filter((d) => d !== district).slice(0, limit);
}

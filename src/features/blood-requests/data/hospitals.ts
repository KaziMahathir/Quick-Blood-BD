export interface KnownHospital {
  name: string;
  short: string;
  area: string;
  district: string;
}

/** Hospitals the request form can recognise, to show a short name and area. */
export const KNOWN_HOSPITALS: readonly KnownHospital[] = [
  { name: "Dhaka Medical College Hospital", short: "DMCH", area: "Shahbag", district: "Dhaka" },
  { name: "Bangabandhu Sheikh Mujib Medical University", short: "BSMMU", area: "Shahbag", district: "Dhaka" },
  { name: "BIRDEM General Hospital", short: "BIRDEM", area: "Shahbag", district: "Dhaka" },
  { name: "Square Hospital", short: "Square Hospital", area: "Panthapath", district: "Dhaka" },
  { name: "Sir Salimullah Medical College Mitford Hospital", short: "Mitford", area: "Mitford", district: "Dhaka" },
  { name: "Chattogram Medical College Hospital", short: "CMCH", area: "Panchlaish", district: "Chattogram" },
  { name: "Rajshahi Medical College Hospital", short: "RMCH", area: "Laxmipur", district: "Rajshahi" },
  { name: "Khulna Medical College Hospital", short: "KMCH", area: "Boyra", district: "Khulna" },
  { name: "Sylhet MAG Osmani Medical College Hospital", short: "Osmani MCH", area: "Kajalshah", district: "Sylhet" },
];

export function findHospital(query: string): KnownHospital | undefined {
  const q = query.trim().toLowerCase();
  if (!q) return undefined;
  return KNOWN_HOSPITALS.find((h) => h.name.toLowerCase() === q || h.short.toLowerCase() === q || h.name.toLowerCase().includes(q));
}

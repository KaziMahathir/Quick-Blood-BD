import type { Donor } from "@/features/donors/types";
import type { BloodGroup } from "@/lib/blood/blood-groups";
import { getStore } from "@/server/db/memory-store";
import { getSupabase, isSupabaseConfigured, toDate, toIso, toOptionalDate, unwrap } from "@/server/db/supabase";

type DonorFilter = { district?: string; bloodGroups?: readonly string[]; availableOnly?: boolean };
type DonorPatch = Partial<Omit<Donor, "id">>;

const memoryDonorRepository = {
  async findMany(filter: DonorFilter = {}): Promise<Donor[]> {
    return getStore().donors.filter(
      (donor) =>
        (!filter.district || donor.district === filter.district) &&
        (!filter.bloodGroups || filter.bloodGroups.includes(donor.bloodGroup)) &&
        (!filter.availableOnly || donor.available),
    );
  },

  async findById(id: string): Promise<Donor | null> {
    return getStore().donors.find((donor) => donor.id === id) ?? null;
  },

  async create(donor: Donor): Promise<Donor> {
    getStore().donors.push(donor);
    return donor;
  },

  async update(id: string, patch: DonorPatch): Promise<Donor | null> {
    const donor = getStore().donors.find((d) => d.id === id);
    if (!donor) return null;
    Object.assign(donor, patch);
    return donor;
  },
};

interface DonorRow {
  id: string;
  name: string;
  blood_group: BloodGroup;
  district: string;
  area: string;
  distance_km: number | string;
  last_donation: string | null;
  donation_count: number;
  phone_verified: boolean;
  verified: boolean;
  available: boolean;
  usually_free: string;
  travel_km: number;
  profile_steps: string[];
  reply_minutes: number | null;
  phone_verified_at: string | null;
  eligibility_checked_at: string | null;
  available_since: string | null;
}

function fromRow(row: DonorRow): Donor {
  const donor: Donor = {
    id: row.id,
    name: row.name,
    bloodGroup: row.blood_group,
    district: row.district,
    area: row.area,
    distanceKm: Number(row.distance_km),
    lastDonation: toDate(row.last_donation),
    donationCount: row.donation_count,
    phoneVerified: row.phone_verified,
    verified: row.verified,
    available: row.available,
    usuallyFree: row.usually_free,
    travelKm: row.travel_km,
    profileSteps: row.profile_steps ?? [],
  };
  if (row.reply_minutes !== null) donor.replyMinutes = row.reply_minutes;
  if (row.phone_verified_at) donor.phoneVerifiedAt = toOptionalDate(row.phone_verified_at);
  if (row.eligibility_checked_at) donor.eligibilityCheckedAt = toOptionalDate(row.eligibility_checked_at);
  if (row.available_since) donor.availableSince = toOptionalDate(row.available_since);
  return donor;
}

/** Maps the fields present on a (partial) donor to columns, so a patch only touches what it names. */
export function donorToRow(donor: DonorPatch & { id?: string }): Partial<DonorRow> {
  const row: Partial<DonorRow> = {};
  if (donor.id !== undefined) row.id = donor.id;
  if (donor.name !== undefined) row.name = donor.name;
  if (donor.bloodGroup !== undefined) row.blood_group = donor.bloodGroup;
  if (donor.district !== undefined) row.district = donor.district;
  if (donor.area !== undefined) row.area = donor.area;
  if (donor.distanceKm !== undefined) row.distance_km = donor.distanceKm;
  if (donor.lastDonation !== undefined) row.last_donation = toIso(donor.lastDonation);
  if (donor.donationCount !== undefined) row.donation_count = donor.donationCount;
  if (donor.phoneVerified !== undefined) row.phone_verified = donor.phoneVerified;
  if (donor.verified !== undefined) row.verified = donor.verified;
  if (donor.available !== undefined) row.available = donor.available;
  if (donor.usuallyFree !== undefined) row.usually_free = donor.usuallyFree;
  if (donor.travelKm !== undefined) row.travel_km = donor.travelKm;
  if (donor.replyMinutes !== undefined) row.reply_minutes = donor.replyMinutes;
  if (donor.phoneVerifiedAt !== undefined) row.phone_verified_at = toIso(donor.phoneVerifiedAt);
  if (donor.eligibilityCheckedAt !== undefined) row.eligibility_checked_at = toIso(donor.eligibilityCheckedAt);
  if (donor.availableSince !== undefined) row.available_since = toIso(donor.availableSince);
  if (donor.profileSteps) row.profile_steps = donor.profileSteps;
  return row;
}

const supabaseDonorRepository: typeof memoryDonorRepository = {
  async findMany(filter = {}) {
    let query = getSupabase().from("donors").select("*");
    if (filter.district) query = query.eq("district", filter.district);
    if (filter.bloodGroups) query = query.in("blood_group", [...filter.bloodGroups]);
    if (filter.availableOnly) query = query.eq("available", true);
    return unwrap<DonorRow[]>(await query).map(fromRow);
  },

  async findById(id) {
    const row = unwrap<DonorRow | null>(await getSupabase().from("donors").select("*").eq("id", id).maybeSingle());
    return row ? fromRow(row) : null;
  },

  async create(donor) {
    return fromRow(unwrap<DonorRow>(await getSupabase().from("donors").insert(donorToRow(donor)).select().single()));
  },

  async update(id, patch) {
    const row = unwrap<DonorRow | null>(
      await getSupabase().from("donors").update(donorToRow(patch)).eq("id", id).select().maybeSingle(),
    );
    return row ? fromRow(row) : null;
  },
};

/** Data access for donors. The only module (with its siblings) that touches storage. */
export const donorRepository = isSupabaseConfigured ? supabaseDonorRepository : memoryDonorRepository;

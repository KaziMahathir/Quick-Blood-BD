// Loads the prototype sample data (src/server/db/seed.ts) into Supabase.
// Usage: npm run db:seed   (reads SUPABASE_URL and SUPABASE_SECRET_KEY from .env.local)
// Safe to re-run: rows are upserted by id, and dates are recomputed relative to now.

import { createClient } from "@supabase/supabase-js";
import { buildSeed } from "../src/server/db/seed.ts";

const url = process.env.SUPABASE_URL?.trim();
const key = process.env.SUPABASE_SECRET_KEY?.trim() || process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
if (!url || !key) {
  console.error("Set SUPABASE_URL and SUPABASE_SECRET_KEY in .env.local first.");
  process.exit(1);
}

const supabase = createClient(url, key, { auth: { persistSession: false } });
const iso = (d) => (d ? d.toISOString() : null);
const { donors, requests, bloodBanks, donations, donorPhones } = buildSeed();

const tables = {
  donors: donors.map((d) => ({
    id: d.id, name: d.name, blood_group: d.bloodGroup, district: d.district, area: d.area,
    distance_km: d.distanceKm, last_donation: iso(d.lastDonation), donation_count: d.donationCount,
    phone_verified: d.phoneVerified, verified: d.verified, available: d.available, usually_free: d.usuallyFree,
    travel_km: d.travelKm, reply_minutes: d.replyMinutes ?? null, phone_verified_at: iso(d.phoneVerifiedAt),
    eligibility_checked_at: iso(d.eligibilityCheckedAt), available_since: iso(d.availableSince),
  })),
  donor_phones: Object.entries(donorPhones).map(([donor_id, phone]) => ({ donor_id, phone })),
  blood_requests: requests.map((r) => ({
    id: r.id, kind: r.kind, code: r.code, blood_group: r.bloodGroup, units: r.units, hospital: r.hospital,
    hospital_short: r.hospitalShort, area: r.area, district: r.district, reason: r.reason, ward: r.ward,
    details: r.details, urgency: r.urgency, needed_by: iso(r.neededBy), created_at: iso(r.createdAt),
    alerted_count: r.alertedCount, view_count: r.viewCount, status: r.status, closed_at: iso(r.closedAt),
    owner_id: r.ownerId, contact_phone: r.contactPhone,
    responses: r.responses.map(({ askedAt, respondedAt, ...rest }) => ({
      ...rest, ...(askedAt && { askedAt: iso(askedAt) }), ...(respondedAt && { respondedAt: iso(respondedAt) }),
    })),
  })),
  donations: donations.map((d) => ({ id: d.id, donor_id: d.donorId, place: d.place, date: iso(d.date), purpose: d.purpose })),
  blood_banks: bloodBanks.map((b) => ({
    id: b.id, name: b.name, kind: b.kind, district: b.district, address: b.address, hours: b.hours,
    phone: b.phone, placeholder: b.placeholder ?? false,
  })),
};

const conflictKey = { donor_phones: "donor_id" };
for (const [table, rows] of Object.entries(tables)) {
  if (rows.length === 0) continue;
  const { error } = await supabase.from(table).upsert(rows, { onConflict: conflictKey[table] ?? "id" });
  if (error) {
    console.error(`✗ ${table}: ${error.message}`);
    process.exit(1);
  }
  console.log(`✓ ${table}: ${rows.length} rows`);
}

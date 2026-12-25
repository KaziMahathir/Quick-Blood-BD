import type { Donation } from "@/features/donor-dashboard/types";
import { getStore } from "@/server/db/memory-store";
import { getSupabase, isSupabaseConfigured, unwrap } from "@/server/db/supabase";

const memoryDonationRepository = {
  async findByDonor(donorId: string): Promise<Donation[]> {
    return getStore()
      .donations.filter((donation) => donation.donorId === donorId)
      .sort((a, b) => b.date.getTime() - a.date.getTime());
  },
};

interface DonationRow {
  id: string;
  donor_id: string;
  place: string;
  date: string;
  purpose: string;
}

const supabaseDonationRepository: typeof memoryDonationRepository = {
  async findByDonor(donorId) {
    const rows = unwrap<DonationRow[]>(
      await getSupabase().from("donations").select("*").eq("donor_id", donorId).order("date", { ascending: false }),
    );
    return rows.map((row) => ({ id: row.id, donorId: row.donor_id, place: row.place, date: new Date(row.date), purpose: row.purpose }));
  },
};

export const donationRepository = isSupabaseConfigured ? supabaseDonationRepository : memoryDonationRepository;

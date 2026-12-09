import type { Donation } from "@/features/donor-dashboard/types";
import { getStore } from "@/server/db/memory-store";

export const donationRepository = {
  async findByDonor(donorId: string): Promise<Donation[]> {
    return getStore()
      .donations.filter((donation) => donation.donorId === donorId)
      .sort((a, b) => b.date.getTime() - a.date.getTime());
  },
};

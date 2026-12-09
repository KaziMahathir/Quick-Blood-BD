import type { BloodBank } from "@/features/blood-banks/types";
import { getStore } from "@/server/db/memory-store";

export const bloodBankRepository = {
  async findMany(filter: { district?: string } = {}): Promise<BloodBank[]> {
    return getStore().bloodBanks.filter((bank) => !filter.district || bank.district === filter.district);
  },
};

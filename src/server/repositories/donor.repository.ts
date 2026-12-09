import type { Donor } from "@/features/donors/types";
import { getStore } from "@/server/db/memory-store";

/** Data access for donors. The only module (with its siblings) that touches storage. */
export const donorRepository = {
  async findMany(filter: { district?: string; bloodGroups?: readonly string[]; availableOnly?: boolean } = {}): Promise<Donor[]> {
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

  async update(id: string, patch: Partial<Omit<Donor, "id">>): Promise<Donor | null> {
    const donor = getStore().donors.find((d) => d.id === id);
    if (!donor) return null;
    Object.assign(donor, patch);
    return donor;
  },
};

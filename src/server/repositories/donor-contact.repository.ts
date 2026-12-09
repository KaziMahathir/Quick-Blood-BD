import { getStore } from "@/server/db/memory-store";

/**
 * Donor phone numbers. Callers must check consent first: a number may only be shown to the
 * owner of a request the donor has said yes to (see donor-ask.service).
 */
export const donorContactRepository = {
  async phoneFor(donorId: string): Promise<string | null> {
    return getStore().donorPhones[donorId] ?? null;
  },

  async setPhone(donorId: string, phone: string): Promise<void> {
    getStore().donorPhones[donorId] = phone;
  },
};

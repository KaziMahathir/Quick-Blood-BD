import { getStore } from "@/server/db/memory-store";
import { getSupabase, isSupabaseConfigured, unwrap } from "@/server/db/supabase";

type Contact = { phone: string; hidden: boolean };

export const donorContactRepository = {
  async privateContact(donorId: string): Promise<Contact | null> {
    if (isSupabaseConfigured) {
      return unwrap<Contact | null>(await getSupabase().from("donor_phones")
        .select("phone,hidden").eq("donor_id", donorId).maybeSingle());
    }
    const store = getStore();
    const phone = store.donorPhones[donorId];
    return phone ? { phone, hidden: store.hiddenPhones?.has(donorId) ?? false } : null;
  },

  // Only for the owner of an open request after the donor has agreed.
  async phoneFor(donorId: string) {
    const contact = await this.privateContact(donorId);
    return contact && !contact.hidden ? contact.phone : null;
  },

  async setPhone(donorId: string, phone: string) {
    if (isSupabaseConfigured) {
      unwrap(await getSupabase().from("donor_phones").upsert({ donor_id: donorId, phone, hidden: true }));
    } else {
      const store = getStore();
      (store.hiddenPhones ??= new Set()).add(donorId);
      store.donorPhones[donorId] = phone;
    }
  },

  async setHidden(donorId: string, hidden: boolean) {
    if (isSupabaseConfigured) {
      unwrap(await getSupabase().from("donor_phones").update({ hidden }).eq("donor_id", donorId).select("donor_id").single());
    } else {
      const ids = getStore().hiddenPhones ??= new Set<string>();
      if (hidden) ids.add(donorId);
      else ids.delete(donorId);
    }
  },
};

import { getStore, type ContactMessage } from "@/server/db/memory-store";
import { getSupabase, isSupabaseConfigured, unwrap } from "@/server/db/supabase";

type NewContactMessage = Omit<ContactMessage, "id" | "createdAt">;

const memoryContactMessageRepository = {
  async create(message: NewContactMessage): Promise<ContactMessage> {
    const saved: ContactMessage = { ...message, id: crypto.randomUUID(), createdAt: new Date() };
    getStore().contactMessages.push(saved);
    return saved;
  },
};

const supabaseContactMessageRepository: typeof memoryContactMessageRepository = {
  async create(message) {
    const row = unwrap<{ id: string; created_at: string }>(
      await getSupabase().from("contact_messages").insert(message).select("id, created_at").single(),
    );
    return { ...message, id: row.id, createdAt: new Date(row.created_at) };
  },
};

export const contactMessageRepository = isSupabaseConfigured ? supabaseContactMessageRepository : memoryContactMessageRepository;

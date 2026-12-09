import { getStore, type ContactMessage } from "@/server/db/memory-store";

export const contactMessageRepository = {
  async create(message: Omit<ContactMessage, "id" | "createdAt">): Promise<ContactMessage> {
    const saved: ContactMessage = { ...message, id: crypto.randomUUID(), createdAt: new Date() };
    getStore().contactMessages.push(saved);
    return saved;
  },
};

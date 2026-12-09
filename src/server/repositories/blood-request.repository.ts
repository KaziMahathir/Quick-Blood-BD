import type { BloodRequest } from "@/features/blood-requests/types";
import { getStore } from "@/server/db/memory-store";

export const bloodRequestRepository = {
  async findMany(filter: { status?: BloodRequest["status"]; ownerId?: string } = {}): Promise<BloodRequest[]> {
    return getStore()
      .requests.filter(
        (request) => (!filter.status || request.status === filter.status) && (!filter.ownerId || request.ownerId === filter.ownerId),
      )
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  },

  async findByCode(code: string): Promise<BloodRequest | null> {
    const normalized = code.toUpperCase();
    return getStore().requests.find((request) => request.code === normalized) ?? null;
  },

  async codeExists(code: string): Promise<boolean> {
    return getStore().requests.some((request) => request.code === code);
  },

  async create(request: BloodRequest): Promise<BloodRequest> {
    getStore().requests.push(request);
    return request;
  },

  async update(id: string, patch: Partial<Omit<BloodRequest, "id">>): Promise<BloodRequest | null> {
    const request = getStore().requests.find((r) => r.id === id);
    if (!request) return null;
    Object.assign(request, patch);
    return request;
  },
};

import { countAlertableDonors } from "@/features/donors/services/donor.service";
import { bloodRequestRepository } from "@/server/repositories/blood-request.repository";
import { findHospital } from "../data/hospitals";
import type { CreateBloodRequestInput } from "../schemas/blood-request.schema";
import type { BloodRequest, PublicBloodRequest, Urgency } from "../types";

/** Strip fields that must never reach the browser. */
export function toPublic({ contactPhone: _phone, ownerId: _owner, ...rest }: BloodRequest): PublicBloodRequest {
  return rest;
}

/** Open requests that still need blood, soonest deadline first. */
export async function listUrgentRequests(limit: number, now = new Date()): Promise<PublicBloodRequest[]> {
  const open = await bloodRequestRepository.findMany({ status: "open" });
  return open
    .filter((request) => request.neededBy.getTime() > now.getTime())
    .sort((a, b) => a.neededBy.getTime() - b.neededBy.getTime())
    .slice(0, limit)
    .map(toPublic);
}

export async function getRequestByCode(code: string, viewerId?: string): Promise<{ request: PublicBloodRequest; isOwner: boolean } | null> {
  const request = await bloodRequestRepository.findByCode(code);
  if (!request) return null;
  return { request: toPublic(request), isOwner: viewerId !== undefined && request.ownerId === viewerId };
}

export async function listRequestsByOwner(ownerId: string): Promise<{ active: PublicBloodRequest[]; past: PublicBloodRequest[] }> {
  const mine = await bloodRequestRepository.findMany({ ownerId });
  return {
    active: mine.filter((r) => r.status === "open").map(toPublic),
    past: mine.filter((r) => r.status !== "open").map(toPublic),
  };
}

/** Turns the form's "needed by" choice into a deadline (Bangladesh time, UTC+6). */
export function deadlineFor(urgency: Urgency, now = new Date()): Date {
  switch (urgency) {
    case "Within 3 hours":
      return new Date(now.getTime() + 3 * 60 * 60 * 1000);
    case "Today": {
      const endOfDay = new Date(now);
      endOfDay.setUTCHours(23 - 6, 59, 0, 0);
      return endOfDay.getTime() > now.getTime() ? endOfDay : new Date(now.getTime() + 6 * 60 * 60 * 1000);
    }
    case "By 8 AM tomorrow": {
      const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
      tomorrow.setUTCHours(8 - 6, 0, 0, 0);
      return tomorrow;
    }
  }
}

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no I, O, 0, 1

export async function generateCode(bloodGroupLetter: string): Promise<string> {
  for (let attempt = 0; attempt < 20; attempt++) {
    let code = bloodGroupLetter;
    for (let i = 0; i < 3; i++) code += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
    if (!(await bloodRequestRepository.codeExists(code))) return code;
  }
  throw new Error("Could not allocate a request code");
}

export async function createBloodRequest(input: CreateBloodRequestInput, ownerId: string, now = new Date()): Promise<PublicBloodRequest> {
  const hospital = findHospital(input.hospital);
  const district = hospital?.district ?? "Dhaka"; // TODO: ask for district when the hospital isn't recognised
  const code = await generateCode(input.bloodGroup.charAt(0));

  const request = await bloodRequestRepository.create({
    id: `req-${code.toLowerCase()}`,
    kind: "broadcast",
    code,
    bloodGroup: input.bloodGroup,
    units: input.units,
    hospital: hospital?.name ?? input.hospital,
    hospitalShort: hospital?.short ?? input.hospital,
    area: hospital?.area ?? district,
    district,
    reason: null,
    ward: null,
    details: input.details,
    urgency: input.urgency,
    neededBy: deadlineFor(input.urgency, now),
    createdAt: now,
    alertedCount: await countAlertableDonors(input.bloodGroup, district, now),
    viewCount: 0,
    status: "open",
    closedAt: null,
    ownerId,
    contactPhone: input.phone,
    responses: [],
  });
  return toPublic(request);
}

export type CloseOutcome = "fulfilled" | "cancelled";

/** Only the person who posted a request may close it. */
export async function closeBloodRequest(code: string, actorId: string, outcome: CloseOutcome): Promise<{ ok: true } | { ok: false; reason: string }> {
  const request = await bloodRequestRepository.findByCode(code);
  if (!request) return { ok: false, reason: "Request not found." };
  if (request.ownerId !== actorId) return { ok: false, reason: "Only the person who posted this request can close it." };
  if (request.status !== "open") return { ok: false, reason: "This request is already closed." };
  await bloodRequestRepository.update(request.id, { status: outcome, closedAt: new Date() });
  return { ok: true };
}

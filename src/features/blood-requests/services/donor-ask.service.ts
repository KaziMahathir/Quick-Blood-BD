import { countAlertableDonors, getDonor, searchEligibleDonors } from "@/features/donors/services/donor.service";
import type { Donor } from "@/features/donors/types";
import type { BloodGroup } from "@/lib/blood/blood-groups";
import { compatibleDonorGroups } from "@/lib/blood/compatibility";
import { isEligibleOn } from "@/lib/eligibility/donation-interval";
import { bloodRequestRepository } from "@/server/repositories/blood-request.repository";
import { donorContactRepository } from "@/server/repositories/donor-contact.repository";
import { findHospital } from "../data/hospitals";
import { COMMITTED_STATUSES, type BloodRequest, type DonorResponse, type PublicBloodRequest, type Urgency } from "../types";
import { deadlineFor, generateCode, toPublic } from "./blood-request.service";

/**
 * Flow A: a seeker asks named donors from the search results (a "direct" request).
 *
 * Privacy rule (the core promise of the product): a donor sees the request but not the
 * seeker's number; the seeker sees the donor's number only after that donor says yes,
 * and only while the request is open.
 */

export interface AskDonorInput {
  donorId: string;
  /** The patient's group (from the search), which may differ from a compatible donor's. */
  bloodGroup: BloodGroup;
  units: number;
  urgency: Urgency;
  hospital: string;
}

export type AskResult = { ok: true; code: string } | { ok: false; reason: string };

function canGiveToday(donor: Donor, now: Date): boolean {
  return donor.available && isEligibleOn(donor.lastDonation, now);
}

function askedResponse(donor: Donor, now: Date): DonorResponse {
  return { donorId: donor.id, donorName: donor.name, bloodGroup: donor.bloodGroup, distanceKm: donor.distanceKm, status: "asked", askedAt: now };
}

export async function askDonor(input: AskDonorInput, owner: { id: string; phone: string }, now = new Date()): Promise<AskResult> {
  const donor = await getDonor(input.donorId);
  if (!donor || !canGiveToday(donor, now)) return { ok: false, reason: "This donor can’t donate today. Try the next donor in the list." };
  if (!compatibleDonorGroups(input.bloodGroup).includes(donor.bloodGroup)) {
    return { ok: false, reason: `${donor.bloodGroup} can’t give to ${input.bloodGroup}.` };
  }

  const hospital = findHospital(input.hospital);
  const code = await generateCode(input.bloodGroup.charAt(0));
  await bloodRequestRepository.create({
    id: `req-${code.toLowerCase()}`,
    kind: "direct",
    code,
    bloodGroup: input.bloodGroup,
    units: input.units,
    hospital: hospital?.name ?? input.hospital,
    hospitalShort: hospital?.short ?? input.hospital,
    area: hospital?.area ?? donor.district,
    district: hospital?.district ?? donor.district,
    reason: null,
    ward: null,
    details: null,
    urgency: input.urgency,
    neededBy: deadlineFor(input.urgency, now),
    createdAt: now,
    alertedCount: 1,
    viewCount: 0,
    status: "open",
    closedAt: null,
    ownerId: owner.id,
    contactPhone: owner.phone,
    responses: [askedResponse(donor, now)],
  });
  return { ok: true, code };
}

/** Ask more donors on the same request; the first to say yes is connected. */
export async function askMoreDonors(code: string, ownerId: string, donorIds: readonly string[], now = new Date()): Promise<AskResult> {
  const request = await bloodRequestRepository.findByCode(code);
  if (!request || request.ownerId !== ownerId) return { ok: false, reason: "Request not found." };
  if (request.status !== "open") return { ok: false, reason: "This request is closed." };

  const already = new Set(request.responses.map((r) => r.donorId));
  const added: DonorResponse[] = [];
  for (const id of donorIds) {
    if (already.has(id)) continue;
    const donor = await getDonor(id);
    if (donor && canGiveToday(donor, now) && compatibleDonorGroups(request.bloodGroup).includes(donor.bloodGroup)) {
      added.push(askedResponse(donor, now));
    }
  }
  if (added.length === 0) return { ok: false, reason: "Those donors were already asked or can’t donate today." };
  await bloodRequestRepository.update(request.id, { responses: [...request.responses, ...added], alertedCount: request.alertedCount + added.length });
  return { ok: true, code: request.code };
}

/** A donor answers a direct ask. Called from the donor's side (C4) or the dev simulator. */
export async function respondToAsk(code: string, donorId: string, accept: boolean, now = new Date()): Promise<AskResult> {
  const request = await bloodRequestRepository.findByCode(code);
  if (!request || request.neededBy <= now || request.status !== "open") return { ok: false, reason: "This request is no longer open." };
  const response = request.responses.find((r) => r.donorId === donorId);
  if (!response || response.status !== "asked") return { ok: false, reason: "There is nothing to answer." };
  const responses = request.responses.map((r) =>
    r.donorId === donorId ? { ...r, status: accept ? ("confirmed" as const) : ("declined" as const), respondedAt: now } : r,
  );
  await bloodRequestRepository.update(request.id, { responses });
  return { ok: true, code: request.code };
}

export interface AcceptedDonor {
  response: DonorResponse;
  donor: Donor;
  /** Present only for the owner of an open request. */
  phone: string | null;
}

export interface DirectAskView {
  request: PublicBloodRequest;
  isOwner: boolean;
  /** The donor asked first (the one named in the headline). */
  primary: DonorResponse;
  /** Donors who said yes, with their numbers when the viewer may see them. */
  accepted: AcceptedDonor[];
  /** Still waiting on these donors. */
  waiting: DonorResponse[];
  /** Everyone asked has declined. */
  allDeclined: boolean;
  /** Nearest eligible donors not yet asked, for "ask more" and the declined state. */
  alternatives: Donor[];
  /** Every compatible donor who could be alerted in the district right now. */
  alertableCount: number;
  /** The waiting donor's usual reply time, when known. */
  waitingReplyMinutes: number | null;
}

function hasCommitted(r: DonorResponse): boolean {
  return COMMITTED_STATUSES.includes(r.status);
}

export async function getDirectAskView(code: string, viewerId: string, now = new Date()): Promise<DirectAskView | null> {
  const request: BloodRequest | null = await bloodRequestRepository.findByCode(code);
  if (!request || request.kind !== "direct" || request.responses.length === 0) return null;
  const isOwner = request.ownerId === viewerId;
  const open = request.status === "open" && request.neededBy > now;

  const accepted: AcceptedDonor[] = [];
  for (const response of request.responses.filter(hasCommitted)) {
    const donor = await getDonor(response.donorId);
    if (!donor) continue;
    const phone = isOwner && open ? await donorContactRepository.phoneFor(donor.id) : null;
    accepted.push({ response, donor, phone });
  }

  const asked = new Set(request.responses.map((r) => r.donorId));
  const { donors } = await searchEligibleDonors({ group: request.bloodGroup, district: request.district, sort: "Nearest first" }, now);

  const waiting = request.responses.filter((r) => r.status === "asked");
  const waitingDonor = waiting[0] ? await getDonor(waiting[0].donorId) : null;

  return {
    request: toPublic(request),
    isOwner,
    primary: request.responses[0]!,
    accepted,
    waiting,
    allDeclined: request.responses.every((r) => r.status === "declined"),
    alternatives: donors.filter((d) => !asked.has(d.id)),
    alertableCount: await countAlertableDonors(request.bloodGroup, request.district, now),
    waitingReplyMinutes: waitingDonor?.replyMinutes ?? null,
  };
}

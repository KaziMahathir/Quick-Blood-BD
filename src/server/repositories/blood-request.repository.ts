import type { BloodRequest, DonorResponse } from "@/features/blood-requests/types";
import { getStore } from "@/server/db/memory-store";
import { getSupabase, isSupabaseConfigured, toDate, toIso, unwrap } from "@/server/db/supabase";

type RequestFilter = { bloodGroup?: string; status?: BloodRequest["status"]; ownerId?: string };
type RequestPatch = Partial<Omit<BloodRequest, "id">>;

const memoryBloodRequestRepository = {
  async findMany(filter: RequestFilter = {}): Promise<BloodRequest[]> {
    return getStore()
      .requests.filter(
        (request) => (!filter.bloodGroup || request.bloodGroup === filter.bloodGroup) && (!filter.status || request.status === filter.status) && (!filter.ownerId || request.ownerId === filter.ownerId),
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

  async update(id: string, patch: RequestPatch): Promise<BloodRequest | null> {
    const request = getStore().requests.find((r) => r.id === id);
    if (!request) return null;
    Object.assign(request, patch);
    return request;
  },
};

/** Responses as stored in the jsonb column: same shape, dates as ISO strings. */
type ResponseJson = Omit<DonorResponse, "askedAt" | "respondedAt"> & { askedAt?: string; respondedAt?: string };

interface RequestRow {
  id: string;
  kind: BloodRequest["kind"];
  code: string;
  blood_group: BloodRequest["bloodGroup"];
  units: number;
  hospital: string;
  hospital_short: string;
  area: string;
  district: string;
  reason: string | null;
  ward: string | null;
  details: string | null;
  urgency: BloodRequest["urgency"];
  needed_by: string;
  created_at: string;
  alerted_count: number;
  view_count: number;
  status: BloodRequest["status"];
  closed_at: string | null;
  owner_id: string;
  contact_phone: string;
  responses: ResponseJson[];
}

function responseFromJson({ askedAt, respondedAt, ...rest }: ResponseJson): DonorResponse {
  const response: DonorResponse = { ...rest };
  if (askedAt) response.askedAt = new Date(askedAt);
  if (respondedAt) response.respondedAt = new Date(respondedAt);
  return response;
}

function responseToJson({ askedAt, respondedAt, ...rest }: DonorResponse): ResponseJson {
  const json: ResponseJson = { ...rest };
  if (askedAt) json.askedAt = askedAt.toISOString();
  if (respondedAt) json.respondedAt = respondedAt.toISOString();
  return json;
}

function fromRow(row: RequestRow): BloodRequest {
  return {
    id: row.id,
    kind: row.kind,
    code: row.code,
    bloodGroup: row.blood_group,
    units: row.units,
    hospital: row.hospital,
    hospitalShort: row.hospital_short,
    area: row.area,
    district: row.district,
    reason: row.reason,
    ward: row.ward,
    details: row.details,
    urgency: row.urgency,
    neededBy: new Date(row.needed_by),
    createdAt: new Date(row.created_at),
    alertedCount: row.alerted_count,
    viewCount: row.view_count,
    status: row.status,
    closedAt: toDate(row.closed_at),
    ownerId: row.owner_id,
    contactPhone: row.contact_phone,
    responses: (row.responses ?? []).map(responseFromJson),
  };
}

/** Maps the fields present on a (partial) request to columns, so a patch only touches what it names. */
export function requestToRow(request: RequestPatch & { id?: string }): Partial<RequestRow> {
  const row: Partial<RequestRow> = {};
  if (request.id !== undefined) row.id = request.id;
  if (request.kind !== undefined) row.kind = request.kind;
  if (request.code !== undefined) row.code = request.code;
  if (request.bloodGroup !== undefined) row.blood_group = request.bloodGroup;
  if (request.units !== undefined) row.units = request.units;
  if (request.hospital !== undefined) row.hospital = request.hospital;
  if (request.hospitalShort !== undefined) row.hospital_short = request.hospitalShort;
  if (request.area !== undefined) row.area = request.area;
  if (request.district !== undefined) row.district = request.district;
  if (request.reason !== undefined) row.reason = request.reason;
  if (request.ward !== undefined) row.ward = request.ward;
  if (request.details !== undefined) row.details = request.details;
  if (request.urgency !== undefined) row.urgency = request.urgency;
  if (request.neededBy !== undefined) row.needed_by = request.neededBy.toISOString();
  if (request.createdAt !== undefined) row.created_at = request.createdAt.toISOString();
  if (request.alertedCount !== undefined) row.alerted_count = request.alertedCount;
  if (request.viewCount !== undefined) row.view_count = request.viewCount;
  if (request.status !== undefined) row.status = request.status;
  if (request.closedAt !== undefined) row.closed_at = toIso(request.closedAt);
  if (request.ownerId !== undefined) row.owner_id = request.ownerId;
  if (request.contactPhone !== undefined) row.contact_phone = request.contactPhone;
  if (request.responses !== undefined) row.responses = request.responses.map(responseToJson);
  return row;
}

const supabaseBloodRequestRepository: typeof memoryBloodRequestRepository = {
  async findMany(filter = {}) {
    let query = getSupabase().from("blood_requests").select("*");
    if (filter.bloodGroup) query = query.eq("blood_group", filter.bloodGroup);
    if (filter.status) query = query.eq("status", filter.status);
    if (filter.ownerId) query = query.eq("owner_id", filter.ownerId);
    return unwrap<RequestRow[]>(await query.order("created_at", { ascending: false })).map(fromRow);
  },

  async findByCode(code) {
    const row = unwrap<RequestRow | null>(
      await getSupabase().from("blood_requests").select("*").eq("code", code.toUpperCase()).maybeSingle(),
    );
    return row ? fromRow(row) : null;
  },

  async codeExists(code) {
    const { count, error } = await getSupabase()
      .from("blood_requests")
      .select("id", { count: "exact", head: true })
      .eq("code", code);
    if (error) throw new Error(`Supabase: ${error.message}`);
    return (count ?? 0) > 0;
  },

  async create(request) {
    return fromRow(
      unwrap<RequestRow>(await getSupabase().from("blood_requests").insert(requestToRow(request)).select().single()),
    );
  },

  async update(id, patch) {
    const row = unwrap<RequestRow | null>(
      await getSupabase().from("blood_requests").update(requestToRow(patch)).eq("id", id).select().maybeSingle(),
    );
    return row ? fromRow(row) : null;
  },
};

export const bloodRequestRepository = isSupabaseConfigured ? supabaseBloodRequestRepository : memoryBloodRequestRepository;

import type { BloodBank } from "@/features/blood-banks/types";
import { getStore } from "@/server/db/memory-store";
import { getSupabase, isSupabaseConfigured, unwrap } from "@/server/db/supabase";

const memoryBloodBankRepository = {
  async findMany(filter: { district?: string } = {}): Promise<BloodBank[]> {
    return getStore().bloodBanks.filter((bank) => !filter.district || bank.district === filter.district);
  },
};

interface BloodBankRow {
  id: string;
  name: string;
  kind: BloodBank["kind"];
  district: string;
  address: string;
  hours: string;
  phone: string | null;
  placeholder: boolean;
}

function fromRow(row: BloodBankRow): BloodBank {
  const bank: BloodBank = {
    id: row.id,
    name: row.name,
    kind: row.kind,
    district: row.district,
    address: row.address,
    hours: row.hours,
    phone: row.phone,
  };
  if (row.placeholder) bank.placeholder = true;
  return bank;
}

const supabaseBloodBankRepository: typeof memoryBloodBankRepository = {
  async findMany(filter = {}) {
    let query = getSupabase().from("blood_banks").select("*");
    if (filter.district) query = query.eq("district", filter.district);
    return unwrap<BloodBankRow[]>(await query.order("name")).map(fromRow);
  },
};

export const bloodBankRepository = isSupabaseConfigured ? supabaseBloodBankRepository : memoryBloodBankRepository;

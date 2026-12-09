export type BloodBankKind = "licensed" | "voluntary";

export interface BloodBank {
  id: string;
  name: string;
  kind: BloodBankKind;
  district: string;
  address: string;
  hours: string;
  /** Null until the verified directory is loaded. */
  phone: string | null;
  /** Placeholder slot from the prototype, to be replaced with a verified listing. */
  placeholder?: boolean;
}

export type BloodBankFilter = "All" | "Blood banks" | "Voluntary";
export const BLOOD_BANK_FILTERS: readonly BloodBankFilter[] = ["All", "Blood banks", "Voluntary"];

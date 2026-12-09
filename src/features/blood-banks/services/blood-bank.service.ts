import { bloodBankRepository } from "@/server/repositories/blood-bank.repository";
import type { BloodBank } from "../types";

export async function listBloodBanks(district?: string): Promise<BloodBank[]> {
  return bloodBankRepository.findMany({ district });
}

/** Licensed banks and voluntary groups in a district, for the "no match" page. */
export async function findBloodSources(district: string): Promise<{ licensed: BloodBank[]; voluntary: BloodBank[] }> {
  const banks = await bloodBankRepository.findMany({ district });
  return {
    licensed: banks.filter((b) => b.kind === "licensed"),
    voluntary: banks.filter((b) => b.kind === "voluntary"),
  };
}

export function directionsUrl(bank: Pick<BloodBank, "name" | "address">): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${bank.name}, ${bank.address}`)}`;
}

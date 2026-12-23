import type { BloodBank } from "../types";

/** Google Maps search link for a bank. Pure, so client components can use it. */
export function directionsUrl(bank: Pick<BloodBank, "name" | "address">): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${bank.name}, ${bank.address}`)}`;
}

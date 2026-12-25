import type { BloodBank } from "@/features/blood-banks/types";
import type { BloodRequest } from "@/features/blood-requests/types";
import type { Donation } from "@/features/donor-dashboard/types";
import type { Donor } from "@/features/donors/types";

export function buildSeed(_now: Date = new Date()) {
  const donors: Donor[] = [];
  const requests: BloodRequest[] = [];

  const bloodBanks: BloodBank[] = [
    { id: "bb-dmch", name: "Dhaka Medical College Hospital Blood Bank", kind: "licensed", district: "Dhaka", address: "Shahbag, Dhaka", hours: "Open 24 h", phone: null },
    { id: "bb-sandhani-dmc", name: "Sandhani, DMC unit", kind: "voluntary", district: "Dhaka", address: "Dhaka Medical College campus", hours: "9 AM – 9 PM", phone: null },
    { id: "bb-red-crescent", name: "Bangladesh Red Crescent Blood Centre", kind: "voluntary", district: "Dhaka", address: "Mohammadpur, Dhaka", hours: "8 AM – 8 PM", phone: null },
    { id: "bb-dhaka-placeholder", name: "[Licensed blood bank]", kind: "licensed", district: "Dhaka", address: "[Address]", hours: "[Hours]", phone: null, placeholder: true },
    { id: "bb-rmch", name: "Rajshahi Medical College Hospital Blood Bank", kind: "licensed", district: "Rajshahi", address: "Laxmipur, Rajshahi", hours: "Open 24 h", phone: null },
    { id: "bb-sandhani-rmch", name: "Sandhani, Rajshahi unit", kind: "voluntary", district: "Rajshahi", address: "RMCH campus", hours: "9 AM – 9 PM", phone: null },
    { id: "bb-cmch", name: "Chattogram Medical College Hospital Blood Bank", kind: "licensed", district: "Chattogram", address: "Panchlaish, Chattogram", hours: "Open 24 h", phone: null },
  ];

  const donations: Donation[] = [];
  const donorPhones: Record<string, string> = {};
  return { donors, requests, bloodBanks, donations, donorPhones };
}

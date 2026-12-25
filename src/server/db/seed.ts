import type { BloodBank } from "@/features/blood-banks/types";
import type { BloodRequest } from "@/features/blood-requests/types";
import type { Donation } from "@/features/donor-dashboard/types";
import type { Donor } from "@/features/donors/types";

/**
 * Sample data that mirrors the design prototype, so every screen has realistic
 * content before the database is connected. People and numbers are fictional.
 */

export const DEMO_USER_ID = "donor-rafi";

const DAY = 24 * 60 * 60 * 1000;
const MIN = 60 * 1000;

export function buildSeed(now: Date = new Date()) {
  const daysAgo = (n: number) => new Date(now.getTime() - n * DAY);
  const minutesAgo = (n: number) => new Date(now.getTime() - n * MIN);
  const tomorrowAt = (hour: number) => {
    const d = new Date(now.getTime() + DAY);
    d.setUTCHours(hour - 6, 0, 0, 0); // Bangladesh is UTC+6
    return d;
  };

  const donors: Donor[] = [
    { id: "donor-tanvir", name: "Tanvir H.", bloodGroup: "B-", district: "Dhaka", area: "Shahbag", distanceKm: 1.2, lastDonation: daysAgo(213), donationCount: 4, phoneVerified: true, verified: true, available: true, usuallyFree: "Evenings, Fri", travelKm: 15 },
    { id: "donor-nusrat", name: "Nusrat A.", bloodGroup: "O-", district: "Dhaka", area: "Dhanmondi", distanceKm: 3.4, lastDonation: daysAgo(152), donationCount: 6, phoneVerified: true, verified: true, available: true, usuallyFree: "Weekends", travelKm: 10 },
    { id: "donor-mahbub", name: "Mahbub R.", bloodGroup: "B-", district: "Dhaka", area: "Mirpur 10", distanceKm: 9.8, lastDonation: null, donationCount: 0, phoneVerified: true, verified: false, available: true, usuallyFree: "Any time", travelKm: 20 },
    { id: "donor-farhana", name: "Farhana K.", bloodGroup: "A+", district: "Dhaka", area: "Uttara", distanceKm: 14.5, lastDonation: daysAgo(300), donationCount: 3, phoneVerified: true, verified: true, available: true, usuallyFree: "Mornings", travelKm: 15 },
    { id: "donor-sabbir", name: "Sabbir M.", bloodGroup: "B+", district: "Dhaka", area: "Mohammadpur", distanceKm: 5.1, lastDonation: daysAgo(140), donationCount: 2, phoneVerified: true, verified: true, available: true, usuallyFree: "Evenings", travelKm: 12 },
    { id: "donor-ayesha", name: "Ayesha S.", bloodGroup: "AB+", district: "Dhaka", area: "Gulshan", distanceKm: 8.0, lastDonation: daysAgo(400), donationCount: 5, phoneVerified: true, verified: true, available: true, usuallyFree: "Fri, Sat", travelKm: 10 },
    { id: "donor-imran", name: "Imran H.", bloodGroup: "O+", district: "Dhaka", area: "Badda", distanceKm: 7.3, lastDonation: daysAgo(60), donationCount: 7, phoneVerified: true, verified: true, available: true, usuallyFree: "Evenings", travelKm: 15 },
    { id: "donor-rumana", name: "Rumana P.", bloodGroup: "A-", district: "Dhaka", area: "Dhanmondi", distanceKm: 3.0, lastDonation: daysAgo(190), donationCount: 2, phoneVerified: true, verified: true, available: true, usuallyFree: "Weekends", travelKm: 8 },
    { id: "donor-shakil", name: "Shakil A.", bloodGroup: "O+", district: "Dhaka", area: "Malibagh", distanceKm: 4.6, lastDonation: daysAgo(170), donationCount: 1, phoneVerified: false, verified: false, available: true, usuallyFree: "Any time", travelKm: 10 },
    { id: "donor-tania", name: "Tania I.", bloodGroup: "B-", district: "Dhaka", area: "Lalbagh", distanceKm: 2.4, lastDonation: daysAgo(30), donationCount: 3, phoneVerified: true, verified: true, available: true, usuallyFree: "Evenings", travelKm: 10 },
    { id: "donor-hasan", name: "Hasan M.", bloodGroup: "O-", district: "Dhaka", area: "Banani", distanceKm: 9.1, lastDonation: daysAgo(500), donationCount: 9, phoneVerified: true, verified: true, available: false, usuallyFree: "Weekends", travelKm: 20 },
    { id: "donor-arif", name: "Arif C.", bloodGroup: "B+", district: "Chattogram", area: "Panchlaish", distanceKm: 1.8, lastDonation: daysAgo(260), donationCount: 4, phoneVerified: true, verified: true, available: true, usuallyFree: "Evenings", travelKm: 15 },
    { id: "donor-moushumi", name: "Moushumi D.", bloodGroup: "O+", district: "Chattogram", area: "Agrabad", distanceKm: 4.2, lastDonation: null, donationCount: 0, phoneVerified: true, verified: false, available: true, usuallyFree: "Mornings", travelKm: 10 },
    { id: "donor-jamil", name: "Jamil U.", bloodGroup: "A+", district: "Gazipur", area: "Tongi", distanceKm: 6.5, lastDonation: daysAgo(180), donationCount: 2, phoneVerified: true, verified: true, available: true, usuallyFree: "Fri", travelKm: 25 },
    { id: "donor-sumaiya", name: "Sumaiya R.", bloodGroup: "B+", district: "Rajshahi", area: "Laxmipur", distanceKm: 1.1, lastDonation: daysAgo(220), donationCount: 3, phoneVerified: true, verified: true, available: true, usuallyFree: "Evenings", travelKm: 10 },
    { id: "donor-rakib", name: "Rakib H.", bloodGroup: "O+", district: "Khulna", area: "Sonadanga", distanceKm: 2.9, lastDonation: daysAgo(130), donationCount: 1, phoneVerified: true, verified: false, available: true, usuallyFree: "Any time", travelKm: 15 },
    { id: "donor-nabila", name: "Nabila T.", bloodGroup: "A+", district: "Sylhet", area: "Zindabazar", distanceKm: 1.5, lastDonation: daysAgo(400), donationCount: 2, phoneVerified: true, verified: true, available: true, usuallyFree: "Weekends", travelKm: 10 },
    { id: "donor-polash", name: "Polash B.", bloodGroup: "B+", district: "Barishal", area: "Sadar Road", distanceKm: 2.2, lastDonation: daysAgo(150), donationCount: 2, phoneVerified: true, verified: true, available: true, usuallyFree: "Evenings", travelKm: 10 },
    { id: "donor-mitu", name: "Mitu S.", bloodGroup: "O+", district: "Rangpur", area: "Jahaj Company More", distanceKm: 1.9, lastDonation: null, donationCount: 0, phoneVerified: true, verified: false, available: true, usuallyFree: "Mornings", travelKm: 10 },
    { id: "donor-kamrul", name: "Kamrul I.", bloodGroup: "A-", district: "Mymensingh", area: "Charpara", distanceKm: 1.4, lastDonation: daysAgo(210), donationCount: 3, phoneVerified: true, verified: true, available: true, usuallyFree: "Fri", travelKm: 15 },
    // The signed-in demo donor ("Hi Rafi" on the dashboard). Gave recently, so alerts are paused.
    { id: DEMO_USER_ID, name: "Rafi Ahmed", bloodGroup: "O+", district: "Dhaka", area: "Shahbag", distanceKm: 1.0, lastDonation: daysAgo(82), donationCount: 3, phoneVerified: true, verified: true, available: true, usuallyFree: "Evenings and Fridays", travelKm: 15 },
  ];

  // Trust details shown on donor profiles ("What we checked").
  for (const donor of donors) {
    if (!donor.phoneVerified) continue;
    donor.phoneVerifiedAt = daysAgo(90 + donor.donationCount * 60);
    donor.eligibilityCheckedAt = daysAgo(7);
    donor.availableSince = minutesAgo(95);
    if (donor.donationCount > 0) donor.replyMinutes = 8 + (donor.donationCount * 7) % 20;
  }

  const requests: BloodRequest[] = [
    {
      id: "req-b7k2", kind: "broadcast", code: "B7K2", bloodGroup: "B-", units: 2, hospital: "Dhaka Medical College Hospital", hospitalShort: "DMCH",
      area: "Shahbag", district: "Dhaka", reason: "Surgery", ward: "Ward 3", details: null, urgency: "By 8 AM tomorrow",
      neededBy: tomorrowAt(8), createdAt: minutesAgo(12), alertedCount: 38, viewCount: 3, status: "open", closedAt: null,
      ownerId: DEMO_USER_ID, contactPhone: "01712345678",
      responses: [{ donorId: "donor-tanvir", donorName: "Tanvir H.", bloodGroup: "B-", distanceKm: 1.2, status: "on-the-way" }],
    },
    {
      id: "req-o4p9", kind: "broadcast", code: "O4P9", bloodGroup: "O+", units: 1, hospital: "Square Hospital", hospitalShort: "Square Hospital",
      area: "Panthapath", district: "Dhaka", reason: "Thalassemia", ward: null, details: null, urgency: "Today",
      neededBy: new Date(now.getTime() + 24 * 60 * MIN), createdAt: minutesAgo(40), alertedCount: 24, viewCount: 5, status: "open", closedAt: null,
      ownerId: "user-other-1", contactPhone: "01811111111", responses: [],
    },
    {
      id: "req-a3m6", kind: "broadcast", code: "A3M6", bloodGroup: "A+", units: 3, hospital: "Bangabandhu Sheikh Mujib Medical University", hospitalShort: "BSMMU",
      area: "Shahbag", district: "Dhaka", reason: "Delivery", ward: null, details: null, urgency: "By 8 AM tomorrow",
      neededBy: tomorrowAt(10), createdAt: minutesAgo(64), alertedCount: 51, viewCount: 9, status: "open", closedAt: null,
      ownerId: "user-other-2", contactPhone: "01911111111",
      responses: [{ donorId: "donor-farhana", donorName: "Farhana K.", bloodGroup: "A+", distanceKm: 14.5, status: "confirmed" }],
    },
    {
      id: "req-b2q8", kind: "broadcast", code: "B2Q8", bloodGroup: "B-", units: 1, hospital: "Square Hospital", hospitalShort: "Square Hospital",
      area: "Panthapath", district: "Dhaka", reason: "Surgery", ward: null, details: null, urgency: "Today",
      neededBy: daysAgo(51), createdAt: daysAgo(52), alertedCount: 17, viewCount: 6, status: "fulfilled", closedAt: daysAgo(52),
      ownerId: DEMO_USER_ID, contactPhone: "01712345678",
      responses: [{ donorId: "donor-nusrat", donorName: "Nusrat A.", bloodGroup: "O-", distanceKm: 3.4, status: "donated" }],
    },
    {
      id: "req-o8x1", kind: "broadcast", code: "O8X1", bloodGroup: "O+", units: 1, hospital: "BIRDEM General Hospital", hospitalShort: "BIRDEM",
      area: "Shahbag", district: "Dhaka", reason: null, ward: null, details: null, urgency: "Today",
      neededBy: daysAgo(121), createdAt: daysAgo(122), alertedCount: 20, viewCount: 2, status: "cancelled", closedAt: daysAgo(122),
      ownerId: DEMO_USER_ID, contactPhone: "01712345678", responses: [],
    },
  ];

  const bloodBanks: BloodBank[] = [
    { id: "bb-dmch", name: "Dhaka Medical College Hospital Blood Bank", kind: "licensed", district: "Dhaka", address: "Shahbag, Dhaka", hours: "Open 24 h", phone: null },
    { id: "bb-sandhani-dmc", name: "Sandhani, DMC unit", kind: "voluntary", district: "Dhaka", address: "Dhaka Medical College campus", hours: "9 AM – 9 PM", phone: null },
    { id: "bb-red-crescent", name: "Bangladesh Red Crescent Blood Centre", kind: "voluntary", district: "Dhaka", address: "Mohammadpur, Dhaka", hours: "8 AM – 8 PM", phone: null },
    { id: "bb-dhaka-placeholder", name: "[Licensed blood bank]", kind: "licensed", district: "Dhaka", address: "[Address]", hours: "[Hours]", phone: null, placeholder: true },
    { id: "bb-rmch", name: "Rajshahi Medical College Hospital Blood Bank", kind: "licensed", district: "Rajshahi", address: "Laxmipur, Rajshahi", hours: "Open 24 h", phone: null },
    { id: "bb-sandhani-rmch", name: "Sandhani, Rajshahi unit", kind: "voluntary", district: "Rajshahi", address: "RMCH campus", hours: "9 AM – 9 PM", phone: null },
    { id: "bb-cmch", name: "Chattogram Medical College Hospital Blood Bank", kind: "licensed", district: "Chattogram", address: "Panchlaish, Chattogram", hours: "Open 24 h", phone: null },
  ];

  const donations: Donation[] = [
    { id: "don-1", donorId: DEMO_USER_ID, place: "DMCH, Dhaka", date: daysAgo(82), purpose: "for a surgery" },
    { id: "don-2", donorId: DEMO_USER_ID, place: "Sandhani, DMC unit", date: daysAgo(245), purpose: "voluntary" },
    { id: "don-3", donorId: DEMO_USER_ID, place: "Square Hospital", date: daysAgo(378), purpose: "thalassemia" },
  ];

  /**
   * Donor mobile numbers, kept apart from donor records so they can't reach a page by accident.
   * Only donor-contact.repository reads this, and only to show a number after the donor says yes.
   * Fictional numbers in the 01700-000xxx block.
   */
  const donorPhones: Record<string, string> = Object.fromEntries(
    donors.map((donor, i) => [donor.id, `01700000${String(400 + i * 9).padStart(3, "0")}`]),
  );
  donorPhones["donor-tanvir"] = "01700000418";

  return { donors, requests, bloodBanks, donations, donorPhones };
}

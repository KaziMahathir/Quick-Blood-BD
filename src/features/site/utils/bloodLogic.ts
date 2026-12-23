import { isEligibleOn } from '@/lib/eligibility/donation-interval';
import type {
  BloodGroup,
  Donor,
  DonorSearchQuery,
} from '../types/blood';

/**
 * Red blood cell compatibility: maps a patient's needed blood group
 * to the list of donor blood groups that can safely donate to them.
 */
export const COMPATIBLE_DONORS: Record<BloodGroup, BloodGroup[]> = {
  'O-': ['O-'],
  'O+': ['O+', 'O-'],
  'A-': ['A-', 'O-'],
  'A+': ['A+', 'A-', 'O+', 'O-'],
  'B-': ['B-', 'O-'],
  'B+': ['B+', 'B-', 'O+', 'O-'],
  'AB-': ['AB-', 'A-', 'B-', 'O-'],
  'AB+': ['AB+', 'AB-', 'A+', 'A-', 'B+', 'B-', 'O+', 'O-'],
};

export const ALL_BLOOD_GROUPS: BloodGroup[] = [
  'B+',
  'O+',
  'A+',
  'AB+',
  'O-',
  'B-',
  'A-',
  'AB-',
];

export const DHAKA_AREAS: string[] = [
  'All Dhaka',
  'Dhanmondi',
  'Shahbagh',
  'Uttara',
  'Mirpur',
  'Gulshan',
  'Banani',
  'Mohammadpur',
  'Bashundhara',
  'Motijheel',
  'Badda',
];

export function getCompatibleDonorGroups(neededGroup: BloodGroup): BloodGroup[] {
  return COMPATIBLE_DONORS[neededGroup];
}

export function isEligibleByLastDonation(date: string | null, today = new Date()) {
  return isEligibleOn(date ? new Date(date) : null, today);
}

export function filterDonors(
  donors: Donor[],
  query: DonorSearchQuery,
  referenceDate: Date = new Date()
): Donor[] {
  const includeCompatible = query.includeCompatible ?? true;
  const allowedGroups: BloodGroup[] | null =
    query.bloodGroup === 'All'
      ? null
      : includeCompatible
        ? getCompatibleDonorGroups(query.bloodGroup)
        : [query.bloodGroup];

  const normalizedArea = query.area.trim().toLowerCase();
  const matchAnyArea = !normalizedArea || normalizedArea === 'all dhaka' || normalizedArea === 'all';

  return donors
    .filter((donor) => {
      if (!donor.availableNow) return false;
      if (!isEligibleByLastDonation(donor.lastDonationDate, referenceDate)) return false;
      if (allowedGroups && !allowedGroups.includes(donor.bloodGroup)) return false;
      if (!matchAnyArea && donor.area.toLowerCase() !== normalizedArea) return false;
      return true;
    })
    .sort((a, b) => {
      // Exact blood group match first, then higher total verified donations
      if (query.bloodGroup !== 'All') {
        const aExact = a.bloodGroup === query.bloodGroup ? 1 : 0;
        const bExact = b.bloodGroup === query.bloodGroup ? 1 : 0;
        if (aExact !== bExact) return bExact - aExact;
      }
      return b.totalDonations - a.totalDonations;
    });
}

export function formatRelativeMinutes(minutesAgo: number): string {
  if (minutesAgo < 1) return 'Just now';
  if (minutesAgo === 1) return '1 min ago';
  if (minutesAgo < 60) return `${minutesAgo} mins ago`;
  const hours = Math.floor(minutesAgo / 60);
  return hours === 1 ? '1 hour ago' : `${hours} hours ago`;
}

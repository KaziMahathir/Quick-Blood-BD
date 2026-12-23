export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'O+' | 'O-' | 'AB+' | 'AB-';

export type NeedByOption = 'Today (Urgent)' | 'Within 24 hours' | 'This week' | 'Any time';

export type SearchTab = 'find' | 'request' | 'banks';

export type StoryFilter = 'All' | 'Recipients' | 'Donors' | 'Emergencies';

export interface Donor {
  id: string;
  name: string;
  bloodGroup: BloodGroup;
  area: string;
  verified: boolean;
  availableNow: boolean;
  lastDonationDate: string | null; // ISO YYYY-MM-DD or null if first-time donor
  totalDonations: number;
  responseNote: string;
}

export interface UrgentRequest {
  id: string;
  bloodGroup: BloodGroup;
  hospital: string;
  area: string;
  bags: number;
  minutesAgo: number;
  needBy: NeedByOption;
  contactName: string;
  notes?: string;
  responsesCount: number;
}

export interface CommunityStory {
  id: string;
  category: Exclude<StoryFilter, 'All'>;
  tagLabel: string;
  location: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  authorName: string;
  authorRole: string;
  readTime: string;
  fullStory: string[];
}

export interface BloodStatSegment {
  id: string;
  label: string;
  percentage: number;
  displayPercent: string;
  note?: string;
  canDonateTo: string;
  canReceiveFrom: string;
  dhakaDemandNote: string;
  colorClass: string;
}

export interface DonorSearchQuery {
  bloodGroup: BloodGroup | 'All';
  area: string;
  needBy: NeedByOption;
  includeCompatible?: boolean;
}

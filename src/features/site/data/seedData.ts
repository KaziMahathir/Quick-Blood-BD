import type {
  BloodStatSegment,
  CommunityStory,
} from '../types/blood';

export const HERO_IMAGE_PATH = '/assets/aistudio/restored_ai-daylight_2752x1536_a6920d0d.png';

export const BASE_DONOR_COUNT = 1200;

export const COMMUNITY_STORIES: CommunityStory[] = [
  {
    id: 'story-emergency-square',
    category: 'Emergencies',
    tagLabel: 'Emergency',
    location: 'Square Hospital, Dhaka',
    title: '2 bags of A- found in 25 minutes',
    excerpt:
      'How a midnight post reached a donor two kilometers from Square Hospital.',
    image: '/images/story_emergency_hospital_1797445577850.jpg',
    imageAlt: 'Two relieved Bangladeshi family members standing outside a Dhaka hospital entrance at night',
    authorName: 'Imtiaz Karim',
    authorRole: 'Patient family • Panthapath',
    readTime: '2 min read',
    fullStory: [
      'At 11:40 PM, doctors at Square Hospital asked our family to arrange two bags of A- blood before an emergency abdominal procedure. Calling numbers from old social media posts led only to switched-off phones and two middlemen demanding money upfront.',
      'We posted an urgent request on QuickBlood BD specifying A- at Panthapath. Because the directory only alerts verified donors whose last donation date was over three months ago, our request went straight to people who could actually walk in that night.',
      'Within 25 minutes, two voluntary donors living less than two kilometers away in Dhanmondi and Kalabagan responded directly—no agents, no brokerage, no wasted calls. Both arrived at the transfusion desk before 1:00 AM, and the surgery went ahead safely.',
    ],
  },
  {
    id: 'story-donor-dhanmondi',
    category: 'Donors',
    tagLabel: 'Donor',
    location: 'Dhanmondi, Dhaka',
    title: 'My 10th donation in Dhanmondi',
    excerpt:
      "Why university students are keeping Dhaka's rarest blood groups active.",
    image: '/images/story_student_donor_1797445578822.jpg',
    imageAlt: 'Smiling Bangladeshi university student resting after voluntary blood donation in a sunlit Dhanmondi clinic',
    authorName: 'Mehedi Hasan',
    authorRole: 'Voluntary A- Donor • Dhanmondi',
    readTime: '3 min read',
    fullStory: [
      'I registered my A- blood group during my second year of university because I kept seeing panicked relatives outside Dhaka Medical and Dhanmondi clinics.',
      'Before QuickBlood BD, my phone number floated around public spreadsheets and I would get calls just two weeks after donating—when it was not even safe for me to give again. Now I log my donation date once and pause alerts automatically during recovery.',
      'Last Tuesday marked my 10th voluntary donation. Half our department has signed up too. When students know their privacy is respected and zero brokers are involved, stepping up for a neighbor takes less than an hour.',
    ],
  },
  {
    id: 'story-family-uttara',
    category: 'Recipients',
    tagLabel: 'Family',
    location: 'Uttara, Dhaka',
    title: 'No brokers, just real help',
    excerpt:
      "Finding safe, voluntary O+ blood for a father's surgery in Uttara.",
    image: '/images/story_family_uttara_1797445576830.jpg',
    imageAlt: 'Bangladeshi son sitting beside his smiling recovering father in a sunlit Dhaka hospital garden',
    authorName: 'Sajjad Hossain',
    authorRole: 'Patient son • Uttara Sector 7',
    readTime: '2 min read',
    fullStory: [
      'When my father was scheduled for cardiac bypass surgery in Uttara, we needed three fresh bags of voluntary O+ blood screened at the hospital bank. As a small family, we were overwhelmed and worried about unsafe commercial blood.',
      'Filtering QuickBlood BD by Uttara and O+ showed us verified local donors who lived just sectors away. Every person we contacted spoke directly with us, refused any travel money or payment, and came purely to help an elder recover.',
      'Today my father is back taking morning walks in the courtyard. Voluntary donation only works when families can trust the network—and we saw that trust in action.',
    ],
  },
];

export const BLOOD_GROUP_STATS: BloodStatSegment[] = [
  {
    id: 'b-pos',
    label: 'B+',
    percentage: 33,
    displayPercent: '~33%',
    note: 'Most common',
    canDonateTo: 'B+, AB+',
    canReceiveFrom: 'B+, B-, O+, O-',
    dhakaDemandNote: 'Highest volume of daily surgical and emergency requests in Dhaka.',
    colorClass: 'bg-[#4B1D24]',
  },
  {
    id: 'o-pos',
    label: 'O+',
    percentage: 30,
    displayPercent: '~30%',
    canDonateTo: 'O+, A+, B+, AB+',
    canReceiveFrom: 'O+, O-',
    dhakaDemandNote: 'Most versatile positive donor group—constantly needed in trauma wards.',
    colorClass: 'bg-[#63222B]',
  },
  {
    id: 'a-pos',
    label: 'A+',
    percentage: 24,
    displayPercent: '~24%',
    canDonateTo: 'A+, AB+',
    canReceiveFrom: 'A+, A-, O+, O-',
    dhakaDemandNote: 'Steady hospital demand for oncology, maternity, and cardiac care.',
    colorClass: 'bg-[#7D2631]',
  },
  {
    id: 'ab-pos',
    label: 'AB+',
    percentage: 9,
    displayPercent: '~9%',
    canDonateTo: 'AB+ (Universal Plasma Donor)',
    canReceiveFrom: 'All 8 blood groups',
    dhakaDemandNote: 'Critical for plasma transfusions across major Dhaka ICUs.',
    colorClass: 'bg-[#992B37]',
  },
  {
    id: 'rh-neg',
    label: 'Rh-',
    percentage: 4,
    displayPercent: '<4%',
    note: 'Rare (O-, B-, A-, AB-)',
    canDonateTo: 'Corresponding Rh- & Rh+ groups (O- is universal)',
    canReceiveFrom: 'Rh- groups only',
    dhakaDemandNote: 'Rarest in Bangladesh—AB- is under 0.5%. One verified registration saves lives.',
    colorClass: 'bg-[#C81E2B]',
  },
];

export const COVERAGE_PHASES = [
  {
    id: 'phase-1',
    badge: 'Active',
    title: 'Phase 1 — Dhaka Division (Active)',
    description: 'Verified donors across major hospitals and thanas.',
    regions: ['Dhaka'],
    stats: 'Phone-verified voluntary donors • All major Dhaka thanas',
  },
  {
    id: 'phase-2',
    badge: 'Next',
    title: 'Phase 2 — Major Cities (Next)',
    description: 'Rolling out to Chattogram, Sylhet, and Rajshahi.',
    regions: ['Chattogram', 'Sylhet', 'Rajshahi'],
    stats: 'Hospital partnerships & university donor chapters onboarding',
  },
  {
    id: 'phase-3',
    badge: 'Nationwide',
    title: 'Phase 3 — All 64 Districts',
    description: 'One free, direct network for all of Bangladesh.',
    regions: ['Rangpur', 'Mymensingh', 'Khulna', 'Barishal', 'Dhaka', 'Chattogram', 'Sylhet', 'Rajshahi'],
    stats: 'District Sadar hospital coverage where rare groups are hardest to find',
  },
] as const;

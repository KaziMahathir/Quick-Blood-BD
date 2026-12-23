import type { StoryFilter } from '../types/blood';

export type Language = 'en' | 'bn';

export interface HomepageCopy {
  nav: {
    notice: string;
    findBlood: string;
    donate: string;
    bloodBanks: string;
    requestBlood: string;
    stories: string;
    about: string;
    signIn: string;
  };
  hero: {
    eyebrowBadge: string;
    headlineLine1: string;
    headlineLine2: string;
    headlineAccent: string;
    subheadlineParts: [string, string, string];
    primaryCta: string;
    secondaryCta: string;
    urgentHeader: string;
    urgentSubtitle: string;
    urgentActiveSuffix: string;
    urgentNeededSuffix: string;
    urgentButton: string;
    searchTabs: {
      find: string;
      request: string;
      banks: string;
    };
    fields: {
      bloodGroup: string;
      allGroups: string;
      area: string;
      needBy: string;
    };
    searchButtons: {
      find: string;
      request: string;
      banks: string;
    };
    helperBefore: string;
    helperLink: string;
    helperAfter: string;
    includeCompatibleLabel: string;
    closeResults: string;
    contactDonor: string;
    voluntaryTag: string;
  };
  quickActions: {
    heading: string;
    cards: Array<{
      id: 'can-i-donate' | 'post-request' | 'blood-banks' | 'join-donors' | 'report-scam';
      title: string;
      subtitle: string;
      linkLabel: string;
      imageAlt: string;
    }>;
  };
  coverage: {
    eyebrow: string;
    headline: string;
    mapDhakaBadge: string;
    mapHint: string;
    phases: Array<{
      id: string;
      title: string;
      description: string;
      stats: string;
      regions: readonly string[];
    }>;
  };
  valueProp: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    cards: Array<{
      kicker: string;
      title: string;
      description: string;
    }>;
  };
  stories: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    readStory: string;
    filters: Record<StoryFilter, string>;
    items: Record<
      string,
      {
        tagLabel: string;
        location: string;
        title: string;
        excerpt: string;
      }
    >;
  };
  bloodStats: {
    eyebrow: string;
    headline: string;
    body: string;
    cta: string;
    caption: string;
    selectedGroupLabel: string;
    compatibilityLabel: string;
    donatesToPrefix: string;
    dhakaContextLabel: string;
    mostCommonNote: string;
    rareNote: string;
  };
  safety: {
    eyebrow: string;
    headline: string;
    cards: Array<{
      title: string;
      body: string;
      actionLabel?: string;
    }>;
    trustPills: string[];
  };
  bottomCta: {
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
    subtext: string;
    button: string;
    microText: string;
    urgentTitle: string;
    viewAll: string;
  };
  footer: {
    tagline: string;
    columns: {
      findBlood: string;
      donate: string;
      safety: string;
      language: string;
    };
    links: {
      findDonors: string;
      postRequest: string;
      urgentRequests: string;
      bloodBanks: string;
      becomeDonor: string;
      canIDonate: string;
      stories: string;
      howWeKeepSafe: string;
      reportMisuse: string;
      privacyControl: string;
      zeroBrokerPolicy: string;
    };
    disclaimer: string;
    copyright: string;
  };
}

export const HOMEPAGE_COPY: Record<Language, HomepageCopy> = {
  en: {
    nav: {
      notice: '100% free blood donation network • Verified donors across Dhaka • Zero middlemen',
      findBlood: 'Find Blood',
      donate: 'Requests',
      bloodBanks: 'Blood Banks',
      requestBlood: 'Post a request',
      stories: 'Stories',
      about: 'About',
      signIn: 'Sign In',
    },
    hero: {
      eyebrowBadge: 'NONPROFIT · 24/7 BLOOD NETWORK',
      headlineLine1: 'Save lives through',
      headlineLine2: 'blood donation.',
      headlineAccent: '100% free, always.',
      subheadlineParts: ['Connecting donors', 'saving lives', 'building hope.'],
      primaryCta: 'Find blood',
      secondaryCta: 'Become a donor',
      urgentHeader: 'Urgent right now',
      urgentSubtitle: 'Verified Dhaka hospital requests needing voluntary donors',
      urgentActiveSuffix: 'active',
      urgentNeededSuffix: 'Needed',
      urgentButton: 'View All Urgent Requests',
      searchTabs: {
        find: 'Find Donors',
        request: 'Post Request',
        banks: 'Blood Banks',
      },
      fields: {
        bloodGroup: 'Blood Group',
        allGroups: 'All Groups',
        area: 'Area / Thana',
        needBy: 'Need By',
      },
      searchButtons: {
        find: 'Search Donors',
        request: 'Create Request',
        banks: 'View Blood Banks',
      },
      helperBefore: 'Direct donor contact. Never pay for blood—',
      helperLink: 'report any payment request immediately',
      helperAfter: '.',
      includeCompatibleLabel: 'Include compatible',
      closeResults: 'Close results',
      contactDonor: 'Contact Donor',
      voluntaryTag: '100% voluntary',
    },
    quickActions: {
      heading: 'Quick tasks',
      cards: [
        {
          id: 'can-i-donate',
          title: 'Can I donate today?',
          subtitle: '6 questions · 1 min',
          linkLabel: 'Check eligibility',
          imageAlt: 'Doctor checking blood pressure of a prospective voluntary blood donor in a bright Dhaka clinic',
        },
        {
          id: 'post-request',
          title: 'Post an urgent request',
          subtitle: 'Alerts compatible donors',
          linkLabel: 'Post a request',
          imageAlt: 'Family member making an urgent phone call to find a compatible voluntary blood donor',
        },
        {
          id: 'blood-banks',
          title: 'Find a blood bank',
          subtitle: 'Licensed, by district',
          linkLabel: 'Find a blood bank',
          imageAlt: 'Sealed and labeled A+, B+, and O+ blood bags arranged neatly at a licensed blood bank',
        },
        {
          id: 'join-donors',
          title: 'Become a donor',
          subtitle: '2 minutes, free',
          linkLabel: 'Sign up',
          imageAlt: 'Voluntary blood donor resting comfortably on a clinic chair squeezing a yellow stress ball',
        },
        {
          id: 'report-scam',
          title: 'Report a scam',
          subtitle: 'Reviewed within hours',
          linkLabel: 'Report a scam',
          imageAlt: 'Person examining a suspicious message on a smartphone before reporting a blood broker scam',
        },
      ],
    },
    coverage: {
      eyebrow: 'OUR COVERAGE',
      headline: 'Starting with Dhaka. Built for all of Bangladesh.',
      mapDhakaBadge: 'Dhaka — Live Now',
      mapHint: 'Click phases to preview',
      phases: [
        {
          id: 'phase-1',
          title: 'Phase 1: Dhaka',
          description: 'Active donors across major hospitals and thanas.',
          stats: 'Phone-verified voluntary donors • All major Dhaka thanas',
          regions: ['Dhaka'],
        },
        {
          id: 'phase-2',
          title: 'Phase 2: Divisional Cities',
          description: 'Expanding next to Chattogram, Sylhet & Rajshahi.',
          stats: 'Hospital partnerships & university donor chapters onboarding',
          regions: ['Chattogram', 'Sylhet', 'Rajshahi'],
        },
        {
          id: 'phase-3',
          title: 'Phase 3: 64 Districts',
          description: 'One free network for every family in Bangladesh.',
          stats: 'District Sadar hospital coverage where rare groups are hardest to find',
          regions: [
            'Rangpur',
            'Mymensingh',
            'Khulna',
            'Barishal',
            'Dhaka',
            'Chattogram',
            'Sylhet',
            'Rajshahi',
          ],
        },
      ],
    },
    valueProp: {
      eyebrow: 'WHY QUICKBLOOD BD',
      headline: 'Built on trust, not middlemen.',
      subheadline: 'No brokers, no wasted calls when every minute counts.',
      cards: [
        {
          kicker: '01',
          title: 'Direct Call',
          description: 'Talk straight to the donor when every minute matters.',
        },
        {
          kicker: '02',
          title: 'Zero Brokers',
          description: 'Strictly voluntary. Never pay a single taka for blood.',
        },
        {
          kicker: '03',
          title: 'Ready Donors',
          description: 'We track last donation dates so you only call available donors.',
        },
        {
          kicker: '04',
          title: 'Nearby Help',
          description: 'Search by your exact area and hospital.',
        },
      ],
    },
    stories: {
      eyebrow: 'REAL IMPACT',
      headline: "Every request is someone's family.",
      subheadline: 'Real stories of kindness from across Bangladesh.',
      readStory: 'Read story',
      filters: {
        All: 'All',
        Recipients: 'Recipients',
        Donors: 'Donors',
        Emergencies: 'Emergencies',
      },
      items: {
        'story-emergency-square': {
          tagLabel: 'Emergency',
          location: 'Square Hospital, Dhaka',
          title: '2 bags of A- found in 25 minutes',
          excerpt: 'How a midnight post reached a donor two kilometers from Square Hospital.',
        },
        'story-donor-dhanmondi': {
          tagLabel: 'Donor',
          location: 'Dhanmondi, Dhaka',
          title: 'My 10th donation in Dhanmondi',
          excerpt: "Why university students are keeping Dhaka's rarest blood groups active.",
        },
        'story-family-uttara': {
          tagLabel: 'Family',
          location: 'Uttara, Dhaka',
          title: 'No brokers, just real help',
          excerpt: "Finding safe, voluntary O+ blood for a father's surgery in Uttara.",
        },
      },
    },
    bloodStats: {
      eyebrow: 'BLOOD GROUPS IN BANGLADESH',
      headline: 'Some blood is common. Some is rare. Every drop helps.',
      body: 'Very few people have negative blood. If you do, signing up can save a life!',
      cta: 'Add My Blood Group',
      caption: 'How common each blood group is in Bangladesh.',
      selectedGroupLabel: 'You picked',
      compatibilityLabel: 'Who it can help',
      donatesToPrefix: 'Helps',
      dhakaContextLabel: 'Why it matters',
      mostCommonNote: 'Very common',
      rareNote: 'Very rare',
    },
    safety: {
      eyebrow: 'YOUR SAFETY',
      headline: 'Safe for donors. Safe for families.',
      cards: [
        {
          title: 'Zero-Money Rule',
          body: 'Any payment demand gets permanently banned.',
        },
        {
          title: 'Your Privacy',
          body: 'Pause requests anytime after you donate.',
        },
        {
          title: 'Real People',
          body: 'Phone verification keeps fake accounts out.',
        },
        {
          title: 'Fast Support',
          body: 'Report any issue in one tap.',
          actionLabel: 'Report an issue',
        },
      ],
      trustPills: ['Phone Verified', 'Zero Brokers', 'Privacy First', 'Voluntary Only'],
    },
    bottomCta: {
      headlineBefore: "Be someone's ",
      headlineAccent: 'hero',
      headlineAfter: ' today.',
      subtext: '60 seconds to join. A lifetime of gratitude.',
      button: 'Become a Donor',
      microText: 'Free forever • Pause anytime',
      urgentTitle: 'Urgent right now',
      viewAll: 'View all',
    },
    footer: {
      tagline:
        'QuickBlood BD — Connecting voluntary blood donors with families across Bangladesh. 100% free, always.',
      columns: {
        findBlood: 'Find Blood',
        donate: 'Donate',
        safety: 'Safety',
        language: 'Language',
      },
      links: {
        findDonors: 'Find Donors',
        postRequest: 'Urgent Request',
        urgentRequests: 'Urgent Requests',
        bloodBanks: 'Blood Banks',
        becomeDonor: 'Become a Donor',
        canIDonate: 'Can I Donate?',
        stories: 'Community Stories',
        howWeKeepSafe: 'Safe for Everyone',
        reportMisuse: 'Report an Issue',
        privacyControl: 'Your Privacy',
        zeroBrokerPolicy: 'Zero-Money Rule',
      },
      disclaimer:
        'QuickBlood BD is a voluntary donor directory, not a medical facility. Always verify blood screening at a licensed hospital or blood bank.',
      copyright: '© 2026 QuickBlood BD. All rights reserved.',
    },
  },
  bn: {
    nav: {
      notice: '১০০% ফ্রি স্বেচ্ছায় রক্তদান নেটওয়ার্ক • ঢাকার যাচাইকৃত ডোনার • কোনো দালাল নয়',
      findBlood: 'রক্ত খুঁজুন',
      donate: 'রক্তদান',
      bloodBanks: 'ব্লাড ব্যাংক',
      requestBlood: 'রক্তের আবেদন',
      stories: 'বাস্তব গল্প',
      about: 'আমাদের সম্পর্কে',
      signIn: 'সাইন ইন',
    },
    hero: {
      eyebrowBadge: 'অলাভজনক · ২৪/৭ রক্তের নেটওয়ার্ক',
      headlineLine1: 'স্বেচ্ছায় রক্তদানে',
      headlineLine2: 'বাঁচান অমূল্য জীবন।',
      headlineAccent: 'সম্পূর্ণ বিনামূল্যে, সবসময়।',
      subheadlineParts: ['রক্তদাতার সাথে সংযোগ', 'জীবন রক্ষা', 'আশার আলো।'],
      primaryCta: 'রক্ত খুঁজুন',
      secondaryCta: 'রক্তদাতা হোন',
      urgentHeader: 'এখনই জরুরি',
      urgentSubtitle: 'ঢাকার হাসপাতালে এখনই স্বেচ্ছায় রক্তদাতা প্রয়োজন',
      urgentActiveSuffix: 'টি সক্রিয়',
      urgentNeededSuffix: 'প্রয়োজন',
      urgentButton: 'সব জরুরি আবেদন দেখুন',
      searchTabs: {
        find: 'রক্তদাতা খুঁজুন',
        request: 'জরুরি আবেদন',
        banks: 'ব্লাড ব্যাংক',
      },
      fields: {
        bloodGroup: 'রক্তের গ্রুপ',
        allGroups: 'সব গ্রুপ',
        area: 'এলাকা / থানা',
        needBy: 'কখন প্রয়োজন',
      },
      searchButtons: {
        find: 'রক্তদাতা খুঁজুন',
        request: 'আবেদন করুন',
        banks: 'ব্লাড ব্যাংক দেখুন',
      },
      helperBefore: 'ডোনারের সাথে সরাসরি যোগাযোগ। রক্তের জন্য কখনো টাকা দেবেন না—',
      helperLink: 'কেউ টাকা চাইলে সাথে সাথে রিপোর্ট করুন',
      helperAfter: '।',
      includeCompatibleLabel: 'ম্যাচিং গ্রুপ সহ দেখুন',
      closeResults: 'তালিকা বন্ধ করুন',
      contactDonor: 'যোগাযোগ করুন',
      voluntaryTag: 'সম্পূর্ণ বিনামূল্যে',
    },
    quickActions: {
      heading: 'দ্রুত সেবা',
      cards: [
        {
          id: 'can-i-donate',
          title: 'আজ রক্ত দিতে পারব?',
          subtitle: '৬টি প্রশ্ন · ১ মিনিট',
          linkLabel: 'যোগ্যতা যাচাই করুন',
          imageAlt: 'চিকিৎসক ক্লিনিকে রক্তদাতার রক্তচাপ পরীক্ষা করছেন',
        },
        {
          id: 'post-request',
          title: 'জরুরি আবেদন করুন',
          subtitle: 'ম্যাচিং ডোনারদের বার্তা যায়',
          linkLabel: 'আবেদন পোস্ট করুন',
          imageAlt: 'জরুরি রক্তের জন্য ফোনে কথা বলছেন এক পরিবারের সদস্য',
        },
        {
          id: 'blood-banks',
          title: 'ব্লাড ব্যাংক খুঁজুন',
          subtitle: 'অনুমোদিত, জেলা অনুযায়ী',
          linkLabel: 'ব্লাড ব্যাংক খুঁজুন',
          imageAlt: 'অনুমোদিত ব্লাড ব্যাংকে সংরক্ষিত লেবেলযুক্ত রক্তের ব্যাগ',
        },
        {
          id: 'join-donors',
          title: 'রক্তদাতা হোন',
          subtitle: '২ মিনিট, সম্পূর্ণ ফ্রি',
          linkLabel: 'নিবন্ধন করুন',
          imageAlt: 'স্বেচ্ছায় রক্তদাতা ক্লিনিকের চেয়ারে বিশ্রাম নিয়ে রক্ত দিচ্ছেন',
        },
        {
          id: 'report-scam',
          title: 'প্রতারণা রিপোর্ট করুন',
          subtitle: 'কয়েক ঘণ্টার মধ্যে যাচাই',
          linkLabel: 'রিপোর্ট করুন',
          imageAlt: 'সন্দেহজনক বার্তা যাচাই করে প্রতারণা রিপোর্ট করছেন এক ব্যবহারকারী',
        },
      ],
    },
    coverage: {
      eyebrow: 'আমাদের নেটওয়ার্ক',
      headline: 'শুরুটা ঢাকা থেকে। লক্ষ্য পুরো বাংলাদেশ।',
      mapDhakaBadge: 'ঢাকা — সক্রিয়',
      mapHint: 'ধাপ দেখতে ক্লিক করুন',
      phases: [
        {
          id: 'phase-1',
          title: 'ধাপ ১: ঢাকা',
          description: 'সব প্রধান হাসপাতাল ও থানায় সক্রিয় ডোনার।',
          stats: 'ফোন-যাচাইকৃত স্বেচ্ছায় রক্তদাতা • ঢাকার সব প্রধান থানা',
          regions: ['Dhaka'],
        },
        {
          id: 'phase-2',
          title: 'ধাপ ২: বিভাগীয় শহর',
          description: 'শীঘ্রই চট্টগ্রাম, সিলেট ও রাজশাহীতে।',
          stats: 'হাসপাতাল ও বিশ্ববিদ্যালয়ের রক্তদান সংগঠনের সাথে যুক্ত হচ্ছে',
          regions: ['Chattogram', 'Sylhet', 'Rajshahi'],
        },
        {
          id: 'phase-3',
          title: 'ধাপ ৩: ৬৪ জেলা',
          description: 'পুরো দেশের মানুষের জন্য একটি ফ্রি নেটওয়ার্ক।',
          stats: 'জেলা সদর হাসপাতাল পর্যন্ত বিরল রক্তের গ্রুপের দ্রুত সহায়তা',
          regions: [
            'Rangpur',
            'Mymensingh',
            'Khulna',
            'Barishal',
            'Dhaka',
            'Chattogram',
            'Sylhet',
            'Rajshahi',
          ],
        },
      ],
    },
    valueProp: {
      eyebrow: 'কেন কুইকব্লাড বিডি',
      headline: 'কোনো দালাল নয়, শুধুই মানবতা।',
      subheadline: 'জরুরি মুহূর্তে কোনো ঝামেলা ছাড়াই দ্রুত ও নিরাপদ সহায়তা।',
      cards: [
        {
          kicker: '১',
          title: 'সরাসরি যোগাযোগ',
          description: 'জরুরি মুহূর্তে কোনো মাধ্যম ছাড়াই ডোনারকে কল করুন।',
        },
        {
          kicker: '২',
          title: 'সম্পূর্ণ বিনামূল্যে',
          description: 'রক্ত কেনাবেচা নিষিদ্ধ। স্বেচ্ছায় রক্তদানই আমাদের লক্ষ্য।',
        },
        {
          kicker: '৩',
          title: 'সক্রিয় ডোনার',
          description: 'শেষ রক্তদানের তারিখ দেখেই সঠিক ডোনারকে কল করুন।',
        },
        {
          kicker: '৪',
          title: 'আপনার এলাকাতেই',
          description: 'থানা ও হাসপাতাল অনুযায়ী কাছের ডোনার খুঁজুন।',
        },
      ],
    },
    stories: {
      eyebrow: 'মানবতার গল্প',
      headline: 'প্রতিটি আবেদন মানেই কারো প্রিয়জন।',
      subheadline: 'মানুষের পাশে মানুষের দাঁড়ানোর কিছু বাস্তব গল্প।',
      readStory: 'পুরো গল্প পড়ুন',
      filters: {
        All: 'সব গল্প',
        Recipients: 'রোগীর পরিবার',
        Donors: 'রক্তদাতা',
        Emergencies: 'জরুরি মুহূর্ত',
      },
      items: {
        'story-emergency-square': {
          tagLabel: 'জরুরি মুহূর্ত',
          location: 'স্কয়ার হাসপাতাল, ঢাকা',
          title: '২৫ মিনিটেই মিললো ২ ব্যাগ A- রক্ত',
          excerpt: 'রাত বারোটার আবেদনে মাত্র দুই কিলোমিটার দূর থেকেই ছুটে এলেন স্বেচ্ছায় রক্তদাতা।',
        },
        'story-donor-dhanmondi': {
          tagLabel: 'রক্তদাতা',
          location: 'ধানমন্ডি, ঢাকা',
          title: 'ধানমন্ডিতে আমার ১০ম রক্তদান',
          excerpt: 'বিশ্ববিদ্যালয়ের শিক্ষার্থীরা যেভাবে ঢাকার বিরল রক্তের গ্রুপগুলো সক্রিয় রাখছেন।',
        },
        'story-family-uttara': {
          tagLabel: 'রোগীর পরিবার',
          location: 'উত্তরা, ঢাকা',
          title: 'কোনো দালাল নয়, শুধুই মানুষের ভালোবাসা',
          excerpt: 'উত্তরায় বাবার অপারেশনের জন্য নিরাপদ ও স্বেচ্ছায় O+ রক্ত পাওয়ার গল্প।',
        },
      },
    },
    bloodStats: {
      eyebrow: 'বাংলাদেশে রক্তের গ্রুপের তথ্য',
      headline: 'B+ সহজলভ্য, কিন্তু AB- বিরল। প্রতিটি ফোঁটাই অমূল্য।',
      body: 'বাংলাদেশে নেগেটিভ রক্তের গ্রুপ ৪%-এরও কম। আপনার গ্রুপ যদি বিরল হয়, তবে আপনার একটি রেজিস্ট্রেশনই হতে পারে কারো বেঁচে থাকার একমাত্র আশা।',
      cta: 'আপনার গ্রুপ যুক্ত করুন',
      caption: 'বাংলাদেশে রক্তের গ্রুপের আনুমানিক বণ্টন।',
      selectedGroupLabel: 'নির্বাচিত গ্রুপ',
      compatibilityLabel: 'রক্তদানের সামঞ্জস্যতা',
      donatesToPrefix: 'দিতে পারবেন:',
      dhakaContextLabel: 'ঢাকার হাসপাতালের চাহিদা',
      mostCommonNote: 'সবচেয়ে বেশি',
      rareNote: 'বিরল (O-, B-, A-, AB-)',
    },
    safety: {
      eyebrow: 'আপনার নিরাপত্তা',
      headline: 'ডোনার ও রোগী—সবার জন্যই নিরাপদ।',
      cards: [
        {
          title: 'টাকার লেনদেন নিষিদ্ধ',
          body: 'কেউ টাকা চাইলে সাথে সাথেই অ্যাকাউন্ট বাতিল।',
        },
        {
          title: 'ব্যক্তিগত গোপনীয়তা',
          body: 'রক্তদানের পর চাইলে যেকোনো সময় নম্বর লুকিয়ে রাখুন।',
        },
        {
          title: 'যাচাইকৃত প্রোফাইল',
          body: 'ফোন ভেরিফিকেশনের মাধ্যমে ভুয়া অ্যাকাউন্ট মুক্ত।',
        },
        {
          title: 'দ্রুত রিপোর্ট',
          body: 'কোনো অনিয়ম দেখলেই এক ক্লিকে আমাদের জানান।',
          actionLabel: 'অভিযোগ জানান',
        },
      ],
      trustPills: ['ফোন যাচাইকৃত', 'দালাল মুক্ত', 'গোপনীয়তা সুরক্ষিত', 'সম্পূর্ণ স্বেচ্ছাসেবী'],
    },
    bottomCta: {
      headlineBefore: 'আজই হতে পারেন কারো ',
      headlineAccent: 'বেঁচে থাকার কারণ',
      headlineAfter: '।',
      subtext: 'রেজিস্ট্রেশন করতে লাগবে মাত্র ১ মিনিট।',
      button: 'রক্তদাতা হিসেবে যুক্ত হোন',
      microText: 'চিরদিন ফ্রি • যেকোনো সময় বিরতি নিন',
      urgentTitle: 'এখনই জরুরি',
      viewAll: 'সব দেখুন',
    },
    footer: {
      tagline:
        'QuickBlood BD — বাংলাদেশের প্রতিটি পরিবারের জন্য স্বেচ্ছায় রক্তদাতাদের সরাসরি নেটওয়ার্ক। সম্পূর্ণ বিনামূল্যে, সবসময়।',
      columns: {
        findBlood: 'রক্ত খুঁজুন',
        donate: 'রক্তদান',
        safety: 'নিরাপত্তা',
        language: 'ভাষা',
      },
      links: {
        findDonors: 'রক্তদাতা খুঁজুন',
        postRequest: 'জরুরি আবেদন',
        urgentRequests: 'এখনই জরুরি',
        bloodBanks: 'ব্লাড ব্যাংক',
        becomeDonor: 'রক্তদাতা হোন',
        canIDonate: 'রক্ত দিতে পারবেন?',
        stories: 'মানবতার গল্প',
        howWeKeepSafe: 'সবার জন্য নিরাপত্তা',
        reportMisuse: 'দ্রুত রিপোর্ট',
        privacyControl: 'ব্যক্তিগত গোপনীয়তা',
        zeroBrokerPolicy: 'টাকার লেনদেন নিষিদ্ধ',
      },
      disclaimer:
        'QuickBlood BD একটি স্বেচ্ছাসেবী রক্তদাতা ডিরেক্টরি, কোনো চিকিৎসা প্রতিষ্ঠান নয়। রক্ত গ্রহণের আগে অবশ্যই অনুমোদিত হাসপাতাল বা ব্লাড ব্যাংকে স্ক্রিনিং যাচাই করুন।',
      copyright: '© ২০২৬ QuickBlood BD। সর্বস্বত্ব সংরক্ষিত।',
    },
  },
};

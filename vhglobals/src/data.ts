export interface NavLinkItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Why VHGLOBALS', href: '#why' },
  { label: 'Compare', href: '#compare' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Privacy Policy', href: '#privacy' },
  { label: 'Contact Us', href: '#contact' },
];

export interface DivisionItem {
  id: string;
  title: string;
  url: string;
  tag: string;
  description: string;
  specs: string[];
  ctaText: string;
}

export const DIVISIONS: DivisionItem[] = [
  {
    id: 'video',
    title: 'High-Retention Video Editing',
    url: 'https://video.vhglobals.com',
    tag: 'CONVERT CONTENT INTO CASH',
    description:
      'Dedicated elite video pods crafting high-converting long-form and short-form assets for founders, venture-backed leaders, enterprise brands, and YouTubers.',
    specs: [
      'Dedicated Senior Video editor and quality checker',
      'Algorithm-tested hooks & retention pacing',
      'Dedicated Slack / WhatsApp sync',
    ],
    ctaText: 'Explore Video Division',
  },
];

export interface WhyPillar {
  title: string;
  description: string;
  tag: string;
}

export const WHY_VHGLOBALS_LIST: WhyPillar[] = [
  {
    title: 'Uncompromising Quality in High-Barrier Niches',
    tag: 'Elite Specialization',
    description:
      'We focus exclusively on complex, high-ticket domains like SaaS explainers, real estate showcases, GeoLayers 3 3D map animations, and documentaries that standard low-cost agencies cannot execute.',
  },
  {
    title: 'Lightning-Fast Elite Fulfillment',
    tag: 'under 24hours to 48hours',
    description:
      'Our video editing pipeline guarantees short-form turnarounds under 24hours to 48hours, keeping your publishing cadence aggressive and consistent.',
  },
  {
    title: 'Proven High-Ticket Expertise',
    tag: 'Engineered for ROI',
    description:
      'We do not waste time on generic templates; every video asset is engineered specifically for high-conversion B2B growth and maximum ROI.',
  },
];

export interface ComparisonItem {
  metric: string;
  vhglobals: boolean;
  otherVideoAgency: boolean;
}

export const COMPARISON_ROWS: ComparisonItem[] = [
  {
    metric: 'High-Barrier Specialization (SaaS, GeoLayers 3, Real Estate)',
    vhglobals: true,
    otherVideoAgency: false,
  },
  {
    metric: 'Lightning-Fast Turnaround (under 24hours to 48hours)',
    vhglobals: true,
    otherVideoAgency: false,
  },
  {
    metric: 'Strict Data Confidentiality & Zero Third-Party Sharing',
    vhglobals: true,
    otherVideoAgency: false,
  },
  {
    metric: 'Zero Setup Overhead for Clients',
    vhglobals: true,
    otherVideoAgency: false,
  },
  {
    metric: 'Dedicated Senior Editor & Quality Checker',
    vhglobals: true,
    otherVideoAgency: false,
  },
  {
    metric: 'Dedicated Creative Direction & Strategy',
    vhglobals: true,
    otherVideoAgency: true,
  },
];

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  category: 'Overview' | 'Video Retainers' | 'Privacy & Tech';
}

export const FAQ_LIST: FaqItem[] = [
  {
    id: 1,
    question: 'What is VHGLOBALS and what do you do?',
    answer:
      'VHGLOBALS is a high-ticket agency specializing in elite short and long-form video editing retainers for founders, brands, and creators.',
    category: 'Overview',
  },
  {
    id: 2,
    question: 'How do your video editing retainers work?',
    answer:
      'We provide dedicated creative direction, high-retention talking heads, documentaries, and advanced motion graphics, GeoLayers 3 mapping, custom build saas videos, real estate videos on a predictable monthly retainer model.',
    category: 'Video Retainers',
  },
  {
    id: 3,
    question: 'Do you share my client or business data with third parties?',
    answer:
      'No. All client project assets, raw footage, and operational data remain strictly confidential with zero third-party sharing.',
    category: 'Privacy & Tech',
  },
  {
    id: 4,
    question: 'Are there tracking cookies or login accounts on the main site?',
    answer:
      'No. Our public marketing hub features no cookies, trackers, or public account sign-up requirements.',
    category: 'Privacy & Tech',
  },
  {
    id: 5,
    question: 'How can I start working with VHGLOBALS?',
    answer:
      'You can click the Book Consultation button to schedule a call directly on our calendar or email us at harsha@vhglobals.com or contact us on whatsapp.',
    category: 'Overview',
  },
  {
    id: 6,
    question: 'What specific video editing styles and formats do you support?',
    answer:
      'We focus exclusively on premium video formats including SaaS product explainers, real estate showcases, GeoLayers 3 map animations, documentaries, motion graphics, and high-retention talking heads.',
    category: 'Video Retainers',
  },
  {
    id: 7,
    question: 'What kind of turnaround time can I expect for video editing retainers?',
    answer:
      'We pride ourselves on lightning-fast, elite fulfillment speeds designed to keep your publishing pipeline consistently active without sacrificing creative quality. Shortform videos are usually delivered under 24hours to 48hours.',
    category: 'Video Retainers',
  },
  {
    id: 8,
    question: 'What is the onboarding process after booking a consultation?',
    answer:
      'We conduct a brief creative audit to map out your specific content requirements, align on your brand guidelines, and launch your video editing pipeline immediately.',
    category: 'Overview',
  },
  {
    id: 9,
    question: 'What happens after I submit a project brief for video editing?',
    answer:
      'Our dedicated editing team reviews your brand guidelines and raw assets, initiates production, and delivers drafts directly through your designated portal or review link.',
    category: 'Video Retainers',
  },
];

export const CALENDLY_URL = 'https://calendly.com/vhstudios-global/30min';

export const CONTACT_INFO = {
  company: 'VHGLOBALS',
  phoneNumber: '+91 8125692258',
  email: 'harsha@vhglobals.com',
  services: 'High-Retention Video Editing Retainers',
  calendlyUrl: CALENDLY_URL,
};

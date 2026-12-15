import { publishedInsights } from '@/lib/insights';

export type ServiceItem = {
  icon: string;
  title: string;
  description: string;
  slug: string;
};

export type PracticeArea = {
  slug: string;
  title: string;
  icon: string;
};

export type Associate = {
  slug: string;
  name: string;
  title: string;
  bio: string;
  initials: string;
  linkedin?: string;
  qualifications?: string;
  enrolmentNumber?: string;
  enrolmentDate?: string;
  stateBarCouncil?: string;
  barAssociations?: string;
};

export type Accreditation = {
  label: string;
  icon: string;
};

export type Office = {
  city: string;
  label: string;
  address: string;
  phones: string[];
  mapQuery: string;
};

export const services: ServiceItem[] = [
  {
    slug: 'banking-financial',
    icon: 'Landmark',
    title: 'Banking & Financial Services',
    description:
      'Advice and representation on banking and financial services matters under the Indian regulatory framework.',
  },
  {
    slug: 'construction-real-estate',
    icon: 'Building2',
    title: 'Construction & Real Estate',
    description:
      'Assisting stakeholders on all aspects of Indian real estate projects, including financial investments, land sales, leasing, construction management, debt restructuring and litigation.',
  },
  {
    slug: 'insurance',
    icon: 'ShieldCheck',
    title: 'Insurance',
    description:
      'Legal, transactional, regulatory and commercial issues affecting the Indian insurance industry.',
  },
  {
    slug: 'investment',
    icon: 'TrendingUp',
    title: 'Investment',
    description:
      'Legal advice on Indian and international investments, including transaction structure and documentation.',
  },
  {
    slug: 'education',
    icon: 'GraduationCap',
    title: 'Education',
    description:
      'Assisting education stakeholders with complex legal concerns, including investment structure, regulatory compliance, management strategies, litigation management, dispute resolution, due diligence, financial and tax needs, M&A, joint ventures and legal audits.',
  },
  {
    slug: 'power-resources',
    icon: 'Zap',
    title: 'Power and Resources',
    description:
      'Legal work in the power and resources sector, including energy coverage, renewable energy technologies and stakeholder engagement.',
  },
  {
    slug: 'information-technology',
    icon: 'Cpu',
    title: 'Information Technology',
    description:
      'Advice on cyber law and information technology matters, including the protection of digital assets.',
  },
  {
    slug: 'media-telecommunication',
    icon: 'Radio',
    title: 'Media & Telecommunication',
    description:
      'Regulatory and commercial matters in media and telecommunications.',
  },
  {
    slug: 'healthcare-pharmaceuticals',
    icon: 'HeartPulse',
    title: 'Healthcare & Pharmaceuticals',
    description:
      'Advising domestic and foreign clients on market entry, business development, financial investments and regulatory matters.',
  },
  {
    slug: 'ngo-self-help',
    icon: 'Users',
    title: 'NGO & Self Help Groups',
    description:
      'Legal support for NGOs and self-help groups, including legal compliance, contract drafting, governance matters and dispute resolution.',
  },
  {
    slug: 'transportation-logistics',
    icon: 'Truck',
    title: 'Transportation & Logistics',
    description:
      'Regulatory matters in transportation and logistics operations, and the drafting and negotiation of transport and logistics contracts.',
  },
  {
    slug: 'travel-hospitality',
    icon: 'Plane',
    title: 'Travel & Hospitality',
    description:
      'Legal services for travel and hospitality, covering management services, property development agreements, compliance with applicable laws and due diligence.',
  },
];

export const practiceAreas: PracticeArea[] = [
  { slug: 'family-law', title: 'Family Law', icon: 'HeartPulse' },
  { slug: 'business-law', title: 'Business Law', icon: 'Briefcase' },
  { slug: 'insurance-law', title: 'Insurance Law', icon: 'ShieldCheck' },
  { slug: 'criminal-law', title: 'Criminal Law', icon: 'Gavel' },
  { slug: 'drug-offenses', title: 'NDPS Matters', icon: 'Pill' },
  { slug: 'fire-accident', title: 'Fire Accident', icon: 'Flame' },
  { slug: 'employment-law', title: 'Employment Law', icon: 'Users' },
  { slug: 'property-law', title: 'Property Law', icon: 'Building2' },
  { slug: 'economic-offences', title: 'Economic Offences', icon: 'Coins' },
  { slug: 'arbitration', title: 'Arbitration', icon: 'Handshake' },
  { slug: 'service-matters', title: 'Service Matters', icon: 'FileText' },
  { slug: 'taxation', title: 'Taxation', icon: 'Receipt' },
  { slug: 'intellectual-property', title: 'Intellectual Property', icon: 'Copyright' },
  { slug: 'constitutional-matters', title: 'Constitutional Matters', icon: 'Scale' },
  { slug: 'debt-recovery', title: 'Debt Recovery', icon: 'Landmark' },
  { slug: 'oppression-and-mismanagement', title: 'Oppression & Mismanagement', icon: 'ShieldAlert' },
  { slug: 'insolvency-and-company-law', title: 'Insolvency & Company Law', icon: 'Building2' },
];

export const associates: Associate[] = [
  {
    slug: 'bhoopesh-panday',
    name: 'Bhoopesh Panday',
    title: 'Founding Partner',
    bio: 'Practises in criminal litigation including serious fraud matters; advises on public policy and government schemes; member of SCBA, DHCBA and other Bar associations.',
    initials: 'BP',
  },
  {
    slug: 'vinod-kumar-tiwari',
    name: 'Dr. Vinod Kumar Tiwari',
    title: 'Senior Partner',
    bio: '30+ years in legal practice; Advocate-on-Record, Supreme Court of India; regularly appears before Delhi HC and Allahabad HC.',
    initials: 'VT',
  },
  {
    slug: 'savitri-pandey',
    name: 'Savitri Pandey',
    title: 'Senior Partner',
    bio: '20+ years in civil & commercial litigation since 1994; panel counsel for Government of India & UP before the Supreme Court; senior standing counsel for NBCC and Food Corporation of India.',
    initials: 'SP',
  },
  {
    slug: 'harshita-pandey',
    name: 'Harshita Pandey',
    title: 'Partner',
    bio: 'Founding & managing partner; focuses on domestic/international trade, investment transactions, and corporate regulatory compliance.',
    initials: 'HP',
  },
  {
    slug: 'yashveer-sangwan',
    name: 'Yashveer Sangwan',
    title: 'Associate Partner',
    bio: 'Practises in international trade and business matters; has worked with lawmakers/parliamentarians on policy formulation; advises firms on securing funding.',
    initials: 'YS',
  },
  {
    slug: 'abhinav-deshwal',
    name: 'Abhinav Deshwal',
    title: 'Senior Associate',
    bio: 'Graduate, O.P. Jindal Global University; member, Supreme Court & High Court Bar Association.',
    initials: 'AD',
  },
  {
    slug: 'kanishk',
    name: 'Kanishk',
    title: 'Senior Associate',
    bio: 'Graduate, RMNLU Lucknow; practises in criminal, matrimonial, and consumer disputes before the Supreme Court, High Courts, District Courts, and Tribunals.',
    initials: 'K',
  },
  {
    slug: 'kirti-ranjan',
    name: 'Kirti Ranjan',
    title: 'Associate',
    bio: 'Practises in civil & commercial disputes and IP matters; registered trademark attorney; handles patent, trademark, copyright, and design registrations.',
    initials: 'KR',
  },
  {
    slug: 'priyanka-tomar',
    name: 'Priyanka Tomar',
    title: 'Associate',
    bio: 'Graduate, Dr. Ram Manohar Lohiya National Law University, Lucknow (2015); practices criminal, civil, matrimonial, consumer, DRT, electricity court and finance-related matters before the High Court, all District Courts, National Commission, District Forums, NCLT, NCLAT, APMLA and other tribunals.',
    initials: 'PT',
  },
  {
    slug: 'mayank-punia',
    name: 'Mayank Punia',
    title: 'Associate',
    bio: 'Graduate, Dr. Ram Manohar Lohiya National Law University, Lucknow (2016); practices criminal, civil, matrimonial, consumer and finance-related matters before the Supreme Court of India, High Courts, all District Courts, National Commission, DRT, NCLT, NCLAT, District Forums and other tribunals.',
    initials: 'MP',
  },
  {
    slug: 'abhishek-singh',
    name: 'Abhishek Singh',
    title: 'Associate',
    bio: 'Graduate, Allahabad University (2015); practices criminal and civil matters before the Supreme Court of India, High Courts, all District Courts, NGT and CAT.',
    initials: 'AS',
  },
  {
    slug: 'bhanupriya-singh',
    name: 'Bhanupriya Singh',
    title: 'Associate',
    bio: 'Graduate, Punjab University (2013); LLM, NUJS Kolkata (2015); practices criminal, civil, matrimonial, consumer, DRT, electricity court and finance-related matters before the High Court, all District Courts, National Commission, District Forums, NCLT, NCLAT, APMLA and other tribunals.',
    initials: 'BS',
  },
];

export const accreditations: Accreditation[] = [
  {
    label: 'Supreme Court Bar Association (SCBA)',
    icon: 'Scale',
  },
  {
    label: 'Delhi High Court Bar Association (DHCBA)',
    icon: 'Gavel',
  },
  {
    label: 'Advocate-on-Record, Supreme Court of India',
    icon: 'ScrollText',
  },
  {
    label: 'Registered Trademark Attorney (IP Office)',
    icon: 'Copyright',
  },
  {
    label: 'Panel Counsel — Government of India & Uttar Pradesh',
    icon: 'Landmark',
  },
  {
    label: 'Senior Standing Counsel — NBCC & Food Corporation of India',
    icon: 'ShieldCheck',
  },
];

export const offices: Office[] = [
  {
    city: 'Delhi',
    label: 'Delhi Office',
    address:
      'Golf Apartments, 29 LGF, Maharshi Raman Marg, Sujan Singh Park, New Delhi, Delhi 110003',
    phones: ['+91 9555549457', '+91 8299360247'],
    mapQuery: 'Sujan Singh Park, New Delhi, Delhi 110003',
  },
  {
    city: 'Noida',
    label: 'Noida Office',
    address: 'B-23/C1, Sector 62, Noida, UP 201309',
    phones: ['0120-4234429'],
    mapQuery: 'B-23, Sector 62, Noida, UP 201309',
  },
  {
    city: 'Mumbai',
    label: 'Mumbai Office',
    address:
      '507, Dheeraj Heritage, 5th Floor, S.V. Road, Santacruz (W), Mumbai 400054',
    phones: ['+91-22-6724 7777'],
    mapQuery: 'Dheeraj Heritage, S.V. Road, Santacruz West, Mumbai 400054',
  },
];

export const contactEmail = 'admin@hblaws.com';

// WhatsApp number in international format, digits only (no + or spaces).
// TODO: confirm with client that this number is on WhatsApp.
export const whatsappNumber = '919555549457';

// Opening hours used by the "Open now" indicator (Asia/Kolkata time).
// Key = day of week (0 = Sunday ... 6 = Saturday), value = [openHour, closeHour] in 24h, or null if closed.
// Keep in sync with businessHours below.
export const weeklySchedule: Record<number, [number, number] | null> = {
  0: null,
  1: [9, 20],
  2: [9, 20],
  3: [9, 20],
  4: [9, 20],
  5: [9, 20],
  6: [9, 17],
};

export const businessHours = [
  { day: 'Monday – Friday', hours: '9:00 AM – 8:00 PM' },
  { day: 'Saturday', hours: '9:00 AM – 5:00 PM' },
  { day: 'Sunday & Holidays', hours: 'Closed' },
];

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/practice-areas', label: 'Practice Areas' },
  { href: '/sectors', label: 'Sectors' },
  ...(publishedInsights.length > 0 ? [{ href: '/insights', label: 'Insights' }] : []),
  { href: '/attorneys', label: 'Attorneys' },
  { href: '/contact', label: 'Contact' },
];

export const footerLinks = [
  ...navLinks,
  { href: '/careers', label: 'Careers' },
  { href: '/accreditations', label: 'Accreditations' },
];

export const whySelectUs = [
  {
    icon: 'Briefcase',
    title: 'Civil, Corporate & Commercial Disputes',
    description:
      'Debt recovery, taxation, insolvency law, Negotiable Instruments Act — covering both original and appellate jurisdiction.',
  },
  {
    icon: 'ShieldAlert',
    title: 'Criminal Matters Including White-Collar Crime',
    description:
      'Defence and prosecution in economic offences and organised crime, at trial and on appeal.',
  },
  {
    icon: 'Handshake',
    title: 'Alternate Dispute Resolution',
    description:
      'Arbitration, mediation and conciliation, and documentation intended to reduce the risk of disputes.',
  },
];

// Counted from the lists above, so the numbers always match the website.
export const stats = [
  { value: String(practiceAreas.length), label: 'Practice Areas' },
  { value: String(associates.length), label: 'Attorneys' },
  { value: String(offices.length), label: 'Offices' },
];

export const faqs = [
  {
    question: 'Do I need a lawyer to file a consumer complaint in India?',
    answer:
      'No. A consumer may file and present a complaint before a Consumer Commission in person, without engaging an advocate. Some consumers choose to be represented where the matter involves detailed evidence, valuation of loss or an appeal.',
  },
  {
    question: 'What is the difference between litigation and arbitration?',
    answer:
      'Litigation involves resolving disputes through the public court system with a judge, following formal procedural rules. Arbitration is a private dispute resolution process where an impartial arbitrator renders a binding decision, called an award. Parties usually agree to arbitration in their contract.',
  },
  {
    question: 'How long does a civil recovery suit typically take?',
    answer:
      'There is no fixed period. The time depends on the court, the evidence, the number of parties and any appeals. Some claims by banks and financial institutions are heard by Debts Recovery Tribunals, which follow a separate procedure.',
  },
  {
    question: 'What does an Advocate-on-Record do at the Supreme Court?',
    answer:
      'An Advocate-on-Record (AOR) is an advocate registered with the Supreme Court of India who is entitled to file cases and documents there on behalf of a party. Other advocates may argue a matter on the instructions of an AOR. Registration requires passing an examination conducted by the Supreme Court.',
  },
];
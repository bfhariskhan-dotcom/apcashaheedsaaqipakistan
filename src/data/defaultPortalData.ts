import type {
  BlogPost,
  BreakingNewsItem,
  FaqItem,
  OfficeBearer,
  OfficialCircular,
  OrganizationEvent,
  SiteSettings,
} from '../types';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  phoneHelpline: '03313401806',
  whatsappNumber: '+92 331 3401806',
  whatsappChannelUrl: 'https://chat.whatsapp.com/LDfLl35kPzR14GxMRI1gnL?s=cl&p=a&iam=2',
  facebookPageUrl: 'https://www.facebook.com/share/19pWWy2dXg/',
  officialEmail: 'apcashahedsaqisindh@gmail.com',
  domainName: 'www.apcashaheedsaaqipakistan.com',
  imgbbApiKey: '',
};

export const DEFAULT_OFFICE_BEARERS: OfficeBearer[] = [
  {
    id: 'ob-001',
    name: 'Sajjad Saraiki',
    designation: 'Central Chairman (Pakistan)',
    wing: 'Pakistan Central',
    phone: '+92 300 9383068',
    email: 'chairman@apcashaheedsaaqipakistan.com',
    sortOrder: 1,
  },
  {
    id: 'ob-002',
    name: 'Shakeel Hasham Khail',
    designation: 'Central President / Sadr (Pakistan)',
    wing: 'Pakistan Central',
    phone: '+92 321 9011990',
    email: 'president@apcashaheedsaaqipakistan.com',
    sortOrder: 2,
  },
  {
    id: 'ob-003',
    name: 'Shahbaz',
    designation: 'Central General Secretary (Pakistan)',
    wing: 'Pakistan Central',
    phone: '+92 300 9668290',
    email: 'secretary@apcashaheedsaaqipakistan.com',
    sortOrder: 3,
  },
  {
    id: 'ob-004',
    name: 'Provincial Chairman (Sindh)',
    designation: 'Chairman Sindh Province',
    wing: 'Sindh Provincial',
    phone: '0331 3401806',
    email: 'apcashahedsaqisindh@gmail.com',
    sortOrder: 4,
  },
];

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: 'faq-001',
    question: 'How do I complete the Membership Form online?',
    answer:
      'Enter your CNIC, District, Province, and columns 01–11 in the Membership Form section, accept the declaration, and click Save on Website or Send on WhatsApp.',
    sortOrder: 1,
  },
  {
    id: 'faq-002',
    question: 'Who can join APCA Shaheed Saaqi?',
    answer:
      'Serving government clerical and ministerial staff (Junior Clerks, Senior Clerks, Assistants, and allied cadres) across Sindh and Pakistan are eligible.',
    sortOrder: 2,
  },
  {
    id: 'faq-003',
    question: 'How do I get my Membership Number?',
    answer:
      'After submission you receive an Application Ref (e.g. APCA-2026-0001). Admin verifies your CNIC and issues your 6-digit Membership Number.',
    sortOrder: 3,
  },
  {
    id: 'faq-004',
    question: 'How can I contact the Secretariat?',
    answer:
      'Use the WhatsApp button, call 03313401806, join our WhatsApp Channel, or email apcashahedsaqisindh@gmail.com.',
    sortOrder: 4,
  },
];

export const DEFAULT_NEWS: BreakingNewsItem[] = [
  {
    id: 'news-001',
    headline: 'Online Membership Registration Open Across All Districts of Sindh & Pakistan',
    summary:
      'Government clerical employees across Sindh and federal/provincial departments may now submit their official APCA Shaheed Saaqi Membership Form online with CNIC copy and photograph.',
    wing: 'Pakistan Central',
    urgent: true,
    active: true,
    publishedAt: '2026-12-02',
  },
  {
    id: 'news-002',
    headline: 'Sindh Provincial Secretariat Meeting on Time-Scale Promotion & Upgradation Charter',
    summary:
      'District Presidents and General Secretaries of APCA Shaheed Saaqi Sindh are requested to submit departmental seniority & upgradation grievances to the Provincial Secretariat.',
    wing: 'Sindh Provincial',
    urgent: true,
    active: true,
    publishedAt: '2026-11-28',
  },
  {
    id: 'news-003',
    headline: 'Over 30 Years of Struggle Since Recognition Letter No. 17/7/75-F-I (09-04-1974)',
    summary:
      'All Pakistan Clerks Association (APCA) Shaheed Saaqi continues over three decades of constitutional advocacy under Article 17(1) of the Constitution of the Islamic Republic of Pakistan.',
    wing: 'Pakistan Central',
    urgent: false,
    active: true,
    publishedAt: '2026-11-20',
  },
];

export const DEFAULT_CIRCULARS: OfficialCircular[] = [
  {
    id: 'circ-001',
    referenceNo: 'APCA/SS/SINDH/2026/104',
    category: 'Notification',
    wing: 'Sindh Provincial',
    issueDate: '2026-12-01',
    issuedBy: 'Provincial Secretariat, APCA Shaheed Saaqi Sindh',
    subject: 'Digital Membership Drive & Issuance of Verified Association Cards (2026–2027)',
    body: `In continuation of the Central Executive Council resolution, all District Units of All Pakistan Clerks Association (APCA) Shaheed Saaqi Sindh are hereby informed that the digital membership registration portal is now active at www.apcashaheedsaaqipakistan.com.

All willing clerical personnel serving in Provincial and Federal departments are advised to:
1. Complete the official Membership Form online using accurate CNIC (13 digits), Date of Appointment, and Posting Address.
2. Attach a clear copy of their valid National Identity Card (CNIC) and recent passport-size photograph.
3. Retain the printed/generated Membership Form copy bearing your Application Reference for verification by the District President / Secretary General.

For coordination and verification inquiries, contact the Provincial Secretariat Helpline at 03313401806 or email apcashahedsaqisindh@gmail.com.`,
    createdAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'circ-002',
    referenceNo: 'APCA/SS/PAK/2026/089',
    category: 'Official Letter',
    wing: 'Pakistan Central',
    issueDate: '2026-11-24',
    issuedBy: 'President / Secretary General, APCA Shaheed Saaqi Pakistan',
    subject: 'Charter of Demands: Pay Scale Anomaly Removal, Secretariat Allowance & Group Insurance',
    body: `Respected Colleagues & Office Bearers,

With reference to the Cabinet Secretariat Establishment Division recognition vide Letter No. 17/7/75-F-I dated 09-04-1974 under Article 17(1) of the Constitution of the Islamic Republic of Pakistan, APCA Shaheed Saaqi Pakistan formally reiterates its longstanding demands for clerical staff welfare:

• Immediate upgradation of Junior Clerks, Senior Clerks, and Assistants in parity with federal secretariat scales.
• Revision of House Rent, Conveyance, and Medical Allowances in proportion to current living costs.
• Timely release of benevolent fund grants, pension commutation protections, and departmental promotion committee (DPC) meetings.

All District Committees are directed to compile verified department-wise dossiers and forward them through official channels before the upcoming Provincial Executive Session.`,
    createdAt: '2026-11-24T11:30:00.000Z',
  },
  {
    id: 'circ-003',
    referenceNo: 'APCA/SS/SINDH/2026/072',
    category: 'Circular',
    wing: 'Sindh Provincial',
    issueDate: '2026-11-12',
    issuedBy: 'Office of the Secretary General, APCA Shaheed Saaqi Sindh',
    subject: 'Instructions for District Units Regarding Legal Aid & Service Tribunal Facilitation',
    body: `All District Presidents and General Secretaries across Sindh are notified that a dedicated Legal & Service Matters Desk has been activated to assist verified members facing unlawful transfers, delayed time-scale promotions, or pension stoppages.

Affected members must submit:
- Copy of Service Book / Appointment Order
- Copy of APCA Shaheed Saaqi Membership Form / Membership Number
- Written statement addressed to the Provincial Secretariat

Submissions may be sent via WhatsApp at 03313401806 or emailed to apcashahedsaqisindh@gmail.com.`,
    createdAt: '2026-11-12T08:15:00.000Z',
  },
];

export const DEFAULT_BLOGS: BlogPost[] = [
  {
    id: 'blog-001',
    title: 'Three Decades of Clerical Unity: Understanding Our Recognition Under Article 17(1)',
    category: 'Institutional History',
    author: 'Central Editorial Desk, APCA Shaheed Saaqi',
    publishedAt: '2026-11-30',
    excerpt:
      'How the 1974 Cabinet Secretariat recognition letter established a lasting constitutional foundation for ministerial employees across Pakistan.',
    content: `For more than thirty years, the All Pakistan Clerks Association (APCA) Shaheed Saaqi has stood as an organized, peaceful, and constitutionally grounded platform for clerical staff across federal and provincial departments.

Rooted in Article 17 (1) of the Constitution of the Islamic Republic of Pakistan and officially recognized by the Cabinet Secretariat Establishment Division vide Letter No. 17/7/75-F-I dated 09-04-1974, the association has bridged district offices across Sindh and Pakistan.

Through changing administrative structures and economic pressures, our core mandate remains constant: protecting seniority rights, securing timely Departmental Promotion Committees (DPCs), defending pension benefits, and ensuring dignified working conditions for every Junior Clerk, Senior Clerk, and Assistant.`,
  },
  {
    id: 'blog-002',
    title: 'Time-Scale Promotion & Pay Parity: A Practical Guide for Sindh Government Clerks',
    category: 'Service Rules',
    author: 'Provincial Legal & Service Cell',
    publishedAt: '2026-11-18',
    excerpt:
      'Key documentation every clerical employee should maintain in their Service Book to avoid promotion delays and pay-scale anomalies.',
    content: `Delayed promotions and pay-fixation anomalies remain one of the most frequent challenges faced by ministerial staff at the district and taluka levels.

To safeguard your service progression:
1. Keep verified copies of your initial Appointment Order, joining report, and annual confidential reports (ACRs/PERs).
2. Confirm that your date of appointment and departmental seniority number are accurately updated in the district seniority list.
3. Retain a verified APCA Shaheed Saaqi Membership Number so your District Unit can represent your case before the Departmental Promotion Committee or Service Tribunal when required.

Members needing assistance with service documentation may reach our Provincial Helpline at 03313401806.`,
  },
  {
    id: 'blog-003',
    title: 'Digitizing District Records: Why Verified CNIC Membership Matters in 2026',
    category: 'Organization Update',
    author: 'Sindh Provincial Secretariat',
    publishedAt: '2026-11-05',
    excerpt:
      'Transitioning from manual paper registers to verifiable digital forms makes district coordination and welfare support faster.',
    content: `With thousands of clerical colleagues serving across education, health, revenue, irrigation, and local government offices, maintaining an accurate membership directory is essential.

Our official online portal at www.apcashaheedsaaqipakistan.com brings the exact 11-column APCA Shaheed Saaqi Membership Form online while preserving the printable paper format used by District Presidents and Secretaries General.

Once submitted, applications are assigned a unique tracking reference and reviewed by the Secretariat for issuance of an official 6-digit Membership Number.`,
  },
];

export const DEFAULT_EVENTS: OrganizationEvent[] = [
  {
    id: 'evt-001',
    title: 'Sindh Provincial Executive Council & District Presidents Convention',
    date: '2026-12-18',
    time: '11:00 AM',
    location: 'Hyderabad Secretariat & Regional Press Hall, Sindh',
    wing: 'Sindh Provincial',
    description:
      'Annual provincial review covering district membership verification, pay-parity charter, and departmental promotion committee follow-ups.',
  },
  {
    id: 'evt-002',
    title: 'Karachi Division Clerical Staff Membership & Legal Guidance Camp',
    date: '2026-12-24',
    time: '10:30 AM',
    location: 'Civic Centre Ministerial Facilitation Desk, Karachi',
    wing: 'Sindh Provincial',
    description:
      'On-site assistance for filling official membership forms, CNIC record verification, and pension/service book consultation.',
  },
  {
    id: 'evt-003',
    title: 'All Pakistan Central Coordination & Charter of Demands Conference',
    date: '2027-01-10',
    time: '02:00 PM',
    location: 'Central Coordination Hall, Islamabad / Online Broadcast',
    wing: 'Pakistan Central',
    description:
      'Joint session of provincial delegations reviewing nationwide clerical welfare proposals for federal and provincial budget recommendations.',
  },
];

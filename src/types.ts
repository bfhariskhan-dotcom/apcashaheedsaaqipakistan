export type CircularCategory = 'Notification' | 'Official Letter' | 'Circular' | 'Press Release';

export type OrganizationWing = 'Pakistan Central' | 'Sindh Provincial';

export type PageView = 'home' | 'about' | 'privacy' | 'terms';

export interface BreakingNewsItem {
  id: string;
  headline: string;
  summary: string;
  wing: OrganizationWing;
  urgent: boolean;
  active: boolean;
  publishedAt: string;
  createdAt?: string;
}

export interface OfficialCircular {
  id: string;
  referenceNo: string;
  category: CircularCategory;
  wing: OrganizationWing;
  issueDate: string;
  issuedBy: string;
  subject: string;
  body: string;
  attachmentDataUrl?: string;
  attachmentName?: string;
  attachmentUrls?: string[];
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  author: string;
  publishedAt: string;
  excerpt: string;
  content: string;
  imageUrl?: string;
  imageUrls?: string[];
}

export interface OrganizationEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  wing: OrganizationWing;
  description: string;
  imageUrl?: string;
  imageUrls?: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  sortOrder: number;
}

export interface OfficeBearer {
  id: string;
  name: string;
  designation: string;
  wing: OrganizationWing;
  phone: string;
  email?: string;
  sortOrder: number;
}

export interface SiteSettings {
  phoneHelpline: string;
  whatsappNumber: string;
  whatsappChannelUrl: string;
  facebookPageUrl: string;
  officialEmail: string;
  domainName: string;
  imgbbApiKey?: string;
}

export type AdminRole = 'Chairman' | 'President' | 'General Secretary' | 'Admin';

export interface AdminUser {
  uid: string;
  email: string;
  name: string;
  role: AdminRole;
  phone?: string;
  createdAt?: string;
}

export type MembershipStatus = 'pending' | 'verified' | 'rejected';

export interface MembershipApplication {
  id: string;
  applicationRef: string;
  membershipNo: string;
  status: MembershipStatus;
  cnic: string;
  district: string;
  province: string;
  name: string;
  fatherNameWithCaste: string;
  designation: string;
  dateOfBirth: string;
  dateOfAppointment: string;
  departmentAddress: string;
  residentialAddress: string;
  officePhone: string;
  mobileWhatsApp: string;
  email: string;
  bloodGroup: string;
  signatureName: string;
  declarationAccepted: boolean;
  cnicCopyDataUrl?: string;
  photoDataUrl?: string;
  submittedAt: string;
}

export type MembershipPayload = Omit<
  MembershipApplication,
  'id' | 'applicationRef' | 'membershipNo' | 'status' | 'submittedAt'
>;

import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  DEFAULT_BLOGS,
  DEFAULT_CIRCULARS,
  DEFAULT_EVENTS,
  DEFAULT_FAQS,
  DEFAULT_NEWS,
  DEFAULT_OFFICE_BEARERS,
  DEFAULT_SITE_SETTINGS,
} from '../data/defaultPortalData';
import type {
  AdminUser,
  BlogPost,
  BreakingNewsItem,
  FaqItem,
  MembershipApplication,
  MembershipPayload,
  MembershipStatus,
  OfficeBearer,
  OfficialCircular,
  OrganizationEvent,
  SiteSettings,
} from '../types';

export interface PublicPortalSnapshot {
  news: BreakingNewsItem[] | null;
  circulars: OfficialCircular[] | null;
  blogs: BlogPost[] | null;
  events: OrganizationEvent[] | null;
  faqs: FaqItem[] | null;
  officeBearers: OfficeBearer[] | null;
  siteSettings: SiteSettings | null;
}

function makeDocId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 10)
      : `${Date.now()}${Math.floor(Math.random() * 10000)}`;
  return `${prefix}-${rand}`;
}

export async function loadPublicFirestoreData(): Promise<PublicPortalSnapshot> {
  const readCollection = async <T>(
    colName: string,
    orderField?: string
  ): Promise<T[] | null> => {
    try {
      const colRef = collection(db, colName);
      const q = orderField ? query(colRef, orderBy(orderField, 'asc')) : colRef;
      const snap = await getDocs(q);
      if (snap.empty) return null;
      return snap.docs.map((d) => ({ ...(d.data() as Record<string, unknown>), id: d.id }) as T);
    } catch {
      return null;
    }
  };

  const readSettings = async (): Promise<SiteSettings | null> => {
    try {
      const snap = await getDoc(doc(db, 'settings', 'site'));
      if (!snap.exists()) return null;
      return { ...DEFAULT_SITE_SETTINGS, ...(snap.data() as Partial<SiteSettings>) };
    } catch {
      return null;
    }
  };

  const [news, circulars, blogs, events, faqs, officeBearers, siteSettings] = await Promise.all([
    readCollection<BreakingNewsItem>('news'),
    readCollection<OfficialCircular>('circulars'),
    readCollection<BlogPost>('blogs'),
    readCollection<OrganizationEvent>('events'),
    readCollection<FaqItem>('faqs', 'sortOrder'),
    readCollection<OfficeBearer>('officeBearers', 'sortOrder'),
    readSettings(),
  ]);

  if (news) news.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  if (circulars) circulars.sort((a, b) => b.issueDate.localeCompare(a.issueDate));
  if (blogs) blogs.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  if (events) events.sort((a, b) => a.date.localeCompare(b.date));

  return { news, circulars, blogs, events, faqs, officeBearers, siteSettings };
}

export async function submitMembershipToFirestore(
  payload: MembershipPayload
): Promise<MembershipApplication> {
  const id = makeDocId('mem');
  const seq = String(Math.floor(1000 + (Date.now() % 9000)));
  const record: MembershipApplication = {
    id,
    applicationRef: `APCA-${new Date().getFullYear()}-${seq}`,
    membershipNo: '',
    status: 'pending',
    cnic: payload.cnic.replace(/\D/g, '').slice(0, 13),
    district: payload.district.trim().slice(0, 120),
    province: payload.province.trim().slice(0, 120),
    name: payload.name.trim().slice(0, 160),
    fatherNameWithCaste: payload.fatherNameWithCaste.trim().slice(0, 160),
    designation: payload.designation.trim().slice(0, 160),
    dateOfBirth: payload.dateOfBirth.trim().slice(0, 32),
    dateOfAppointment: payload.dateOfAppointment.trim().slice(0, 32),
    departmentAddress: payload.departmentAddress.trim().slice(0, 500),
    residentialAddress: payload.residentialAddress.trim().slice(0, 500),
    officePhone: (payload.officePhone || '').trim().slice(0, 40),
    mobileWhatsApp: payload.mobileWhatsApp.trim().slice(0, 40),
    email: (payload.email || '').trim().slice(0, 160),
    bloodGroup: (payload.bloodGroup || '').trim().slice(0, 12),
    signatureName: payload.signatureName.trim().slice(0, 160),
    declarationAccepted: Boolean(payload.declarationAccepted),
    ...(payload.cnicCopyDataUrl ? { cnicCopyDataUrl: payload.cnicCopyDataUrl.slice(0, 600000) } : {}),
    ...(payload.photoDataUrl ? { photoDataUrl: payload.photoDataUrl.slice(0, 600000) } : {}),
    submittedAt: new Date().toISOString(),
  };

  const docBody: Record<string, unknown> = { ...record };
  delete docBody.id;

  try {
    await setDoc(doc(db, 'memberships', id), docBody);
    return record;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `memberships/${id}`);
  }
}

export async function listMembershipsFromFirestore(): Promise<MembershipApplication[]> {
  try {
    const snap = await getDocs(collection(db, 'memberships'));
    const list = snap.docs.map(
      (d) => ({ ...(d.data() as Record<string, unknown>), id: d.id }) as MembershipApplication
    );
    return list.sort((a, b) => (b.submittedAt || '').localeCompare(a.submittedAt || ''));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'memberships');
  }
}

export async function updateMembershipInFirestore(
  id: string,
  status: MembershipStatus,
  membershipNo: string
): Promise<void> {
  try {
    await updateDoc(doc(db, 'memberships', id), {
      status,
      membershipNo: membershipNo.trim().slice(0, 20),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `memberships/${id}`);
  }
}

export async function deleteMembershipInFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'memberships', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `memberships/${id}`);
  }
}

// News CRUD
export async function createNewsInFirestore(
  item: Omit<BreakingNewsItem, 'id'>
): Promise<BreakingNewsItem> {
  const id = makeDocId('news');
  const payload = {
    headline: item.headline.trim().slice(0, 240),
    summary: item.summary.trim().slice(0, 2000),
    wing: item.wing,
    urgent: Boolean(item.urgent),
    active: Boolean(item.active),
    publishedAt: item.publishedAt.slice(0, 32),
  };
  try {
    await setDoc(doc(db, 'news', id), payload);
    return { id, ...payload };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `news/${id}`);
  }
}

export async function toggleNewsInFirestore(id: string, active: boolean): Promise<void> {
  try {
    await updateDoc(doc(db, 'news', id), { active });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `news/${id}`);
  }
}

export async function deleteNewsInFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'news', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `news/${id}`);
  }
}

// Circulars CRUD
export async function createCircularInFirestore(
  item: Omit<OfficialCircular, 'id'>
): Promise<OfficialCircular> {
  const id = makeDocId('circ');
  const payload: Record<string, unknown> = {
    referenceNo: item.referenceNo.trim().slice(0, 120),
    category: item.category,
    wing: item.wing,
    issueDate: item.issueDate.slice(0, 32),
    issuedBy: item.issuedBy.trim().slice(0, 200),
    subject: item.subject.trim().slice(0, 300),
    body: item.body.trim().slice(0, 12000),
    createdAt: item.createdAt || new Date().toISOString(),
  };
  if (item.attachmentDataUrl) {
    payload.attachmentDataUrl = item.attachmentDataUrl.slice(0, 600000);
  }
  if (item.attachmentName) {
    payload.attachmentName = item.attachmentName.slice(0, 200);
  }
  try {
    await setDoc(doc(db, 'circulars', id), payload);
    return { id, ...(payload as Omit<OfficialCircular, 'id'>) };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `circulars/${id}`);
  }
}

export async function deleteCircularInFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'circulars', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `circulars/${id}`);
  }
}

// Blogs CRUD
export async function createBlogInFirestore(item: Omit<BlogPost, 'id'>): Promise<BlogPost> {
  const id = makeDocId('blog');
  const payload: Record<string, unknown> = {
    title: item.title.trim().slice(0, 260),
    category: item.category.trim().slice(0, 80),
    author: item.author.trim().slice(0, 140),
    publishedAt: item.publishedAt.slice(0, 32),
    excerpt: item.excerpt.trim().slice(0, 500),
    content: item.content.trim().slice(0, 20000),
  };
  if (item.imageUrl) {
    payload.imageUrl = item.imageUrl.slice(0, 600000);
  }
  try {
    await setDoc(doc(db, 'blogs', id), payload);
    return { id, ...(payload as Omit<BlogPost, 'id'>) };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `blogs/${id}`);
  }
}

export async function deleteBlogInFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'blogs', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `blogs/${id}`);
  }
}

// Events CRUD
export async function createEventInFirestore(
  item: Omit<OrganizationEvent, 'id'>
): Promise<OrganizationEvent> {
  const id = makeDocId('evt');
  const payload: Record<string, unknown> = {
    title: item.title.trim().slice(0, 240),
    date: item.date.slice(0, 32),
    time: item.time.trim().slice(0, 40),
    location: item.location.trim().slice(0, 240),
    wing: item.wing,
    description: item.description.trim().slice(0, 3000),
  };
  if (item.imageUrl) {
    payload.imageUrl = item.imageUrl.slice(0, 600000);
  }
  try {
    await setDoc(doc(db, 'events', id), payload);
    return { id, ...(payload as Omit<OrganizationEvent, 'id'>) };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `events/${id}`);
  }
}

export async function deleteEventInFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'events', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `events/${id}`);
  }
}

// FAQs CRUD
export async function saveFaqInFirestore(item: FaqItem): Promise<FaqItem> {
  const id = item.id || makeDocId('faq');
  const payload = {
    question: item.question.trim().slice(0, 300),
    answer: item.answer.trim().slice(0, 3000),
    sortOrder: Number(item.sortOrder) || 1,
  };
  try {
    await setDoc(doc(db, 'faqs', id), payload);
    return { id, ...payload };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `faqs/${id}`);
  }
}

export async function deleteFaqInFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'faqs', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `faqs/${id}`);
  }
}

// Office Bearers CRUD
export async function saveOfficeBearerInFirestore(item: OfficeBearer): Promise<OfficeBearer> {
  const id = item.id || makeDocId('ob');
  const payload: Record<string, unknown> = {
    name: item.name.trim().slice(0, 120),
    designation: item.designation.trim().slice(0, 120),
    wing: item.wing,
    phone: item.phone.trim().slice(0, 40),
    sortOrder: Number(item.sortOrder) || 1,
  };
  if (item.email?.trim()) {
    payload.email = item.email.trim().slice(0, 160);
  }
  try {
    await setDoc(doc(db, 'officeBearers', id), payload);
    return { id, ...(payload as Omit<OfficeBearer, 'id'>) };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `officeBearers/${id}`);
  }
}

export async function deleteOfficeBearerInFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'officeBearers', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `officeBearers/${id}`);
  }
}

// Website Settings (public non-secret contact & social fields only)
export async function saveSiteSettingsInFirestore(settings: SiteSettings): Promise<SiteSettings> {
  const payload = {
    phoneHelpline: settings.phoneHelpline.trim().slice(0, 40),
    whatsappNumber: settings.whatsappNumber.trim().slice(0, 40),
    whatsappChannelUrl: settings.whatsappChannelUrl.trim().slice(0, 500),
    facebookPageUrl: settings.facebookPageUrl.trim().slice(0, 500),
    officialEmail: settings.officialEmail.trim().toLowerCase().slice(0, 160),
    domainName: settings.domainName.trim().slice(0, 160),
  };
  try {
    await setDoc(doc(db, 'settings', 'site'), payload);
    return { ...settings, ...payload };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'settings/site');
  }
}

// Private Admin-only upload configuration (ImgBB key for static-host admins)
export async function loadAdminImgbbKey(): Promise<string> {
  try {
    const snap = await getDoc(doc(db, 'adminConfig', 'uploads'));
    if (!snap.exists()) return '';
    const key = snap.data()?.imgbbApiKey;
    return typeof key === 'string' ? key : '';
  } catch {
    return '';
  }
}

export async function saveAdminImgbbKey(imgbbApiKey: string): Promise<void> {
  try {
    await setDoc(doc(db, 'adminConfig', 'uploads'), {
      imgbbApiKey: imgbbApiKey.trim().slice(0, 128),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'adminConfig/uploads');
  }
}

// Authorized Admin UID roster (/admins/{uid})
export async function listAdminUsersFromFirestore(): Promise<AdminUser[]> {
  try {
    const snap = await getDocs(collection(db, 'admins'));
    return snap.docs.map(
      (d) => ({ ...(d.data() as Record<string, unknown>), uid: d.id }) as AdminUser
    );
  } catch {
    return [];
  }
}

export async function saveAdminUserInFirestore(adminUser: AdminUser): Promise<AdminUser> {
  const uid = adminUser.uid.trim();
  const payload: Record<string, unknown> = {
    email: adminUser.email.trim().toLowerCase().slice(0, 160),
    name: adminUser.name.trim().slice(0, 120),
    role: adminUser.role,
    createdAt: adminUser.createdAt || new Date().toISOString(),
  };
  if (adminUser.phone?.trim()) {
    payload.phone = adminUser.phone.trim().slice(0, 40);
  }
  try {
    await setDoc(doc(db, 'admins', uid), payload);
    return { ...adminUser, uid };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `admins/${uid}`);
  }
}

export async function deleteAdminUserInFirestore(uid: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'admins', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `admins/${uid}`);
  }
}

// Seed all defaults to Firestore in one atomic batch (run by Admin)
export async function seedDefaultsToFirestore(): Promise<void> {
  try {
    const batch = writeBatch(db);

    for (const n of DEFAULT_NEWS) {
      const { id, ...rest } = n;
      batch.set(doc(db, 'news', id), rest);
    }
    for (const c of DEFAULT_CIRCULARS) {
      const { id, ...rest } = c;
      batch.set(doc(db, 'circulars', id), rest);
    }
    for (const b of DEFAULT_BLOGS) {
      const { id, ...rest } = b;
      batch.set(doc(db, 'blogs', id), rest);
    }
    for (const e of DEFAULT_EVENTS) {
      const { id, ...rest } = e;
      batch.set(doc(db, 'events', id), rest);
    }
    for (const f of DEFAULT_FAQS) {
      const { id, ...rest } = f;
      batch.set(doc(db, 'faqs', id), rest);
    }
    for (const o of DEFAULT_OFFICE_BEARERS) {
      const { id, ...rest } = o;
      batch.set(doc(db, 'officeBearers', id), rest);
    }
    const settingsPayload = {
      phoneHelpline: DEFAULT_SITE_SETTINGS.phoneHelpline,
      whatsappNumber: DEFAULT_SITE_SETTINGS.whatsappNumber,
      whatsappChannelUrl: DEFAULT_SITE_SETTINGS.whatsappChannelUrl,
      facebookPageUrl: DEFAULT_SITE_SETTINGS.facebookPageUrl,
      officialEmail: DEFAULT_SITE_SETTINGS.officialEmail,
      domainName: DEFAULT_SITE_SETTINGS.domainName,
    };
    batch.set(doc(db, 'settings', 'site'), settingsPayload);

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch-seed');
  }
}

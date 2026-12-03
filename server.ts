import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const ADMIN_EMAIL = (process.env.APCA_PORTAL_EMAIL || 'apcashahedsaqisindh@gmail.com')
  .trim()
  .toLowerCase();
const ADMIN_PASSCODE = process.env.APCA_PORTAL_PASSWORD || 'Apca@2026';
const TOKEN_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

const DATA_DIR = path.resolve(__dirname, 'data');
const DATA_FILE = path.resolve(DATA_DIR, 'apca-store.json');

interface BreakingNewsRecord {
  id: string;
  headline: string;
  summary: string;
  wing: 'Pakistan Central' | 'Sindh Provincial';
  urgent: boolean;
  active: boolean;
  publishedAt: string;
}

interface CircularRecord {
  id: string;
  referenceNo: string;
  category: 'Notification' | 'Official Letter' | 'Circular' | 'Press Release';
  wing: 'Pakistan Central' | 'Sindh Provincial';
  issueDate: string;
  issuedBy: string;
  subject: string;
  body: string;
  attachmentDataUrl?: string;
  attachmentName?: string;
  createdAt: string;
}

interface BlogRecord {
  id: string;
  title: string;
  category: string;
  author: string;
  publishedAt: string;
  excerpt: string;
  content: string;
  imageUrl?: string;
}

interface EventRecord {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  wing: 'Pakistan Central' | 'Sindh Provincial';
  description: string;
  imageUrl?: string;
}

interface MembershipRecord {
  id: string;
  applicationRef: string;
  membershipNo: string;
  status: 'pending' | 'verified' | 'rejected';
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

interface StoreData {
  news: BreakingNewsRecord[];
  circulars: CircularRecord[];
  blogs: BlogRecord[];
  events: EventRecord[];
  memberships: MembershipRecord[];
}

function getInitialStore(): StoreData {
  return {
    news: [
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
    ],
    circulars: [
      {
        id: 'circ-001',
        referenceNo: 'APCA/SS/SINDH/2026/104',
        category: 'Notification',
        wing: 'Sindh Provincial',
        issueDate: '2026-12-01',
        issuedBy: 'Provincial Secretariat, APCA Shaheed Saaqi Sindh',
        subject: 'Digital Membership Drive & Issuance of Verified Association Cards (2026–2027)',
        body: `In continuation of the Central Executive Council resolution, all District Units of All Pakistan Clerks Association (APCA) Shaheed Saaqi Sindh are hereby informed that the digital membership registration portal is now active at apcashaheedsaaqipakistan.com.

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
    ],
    blogs: [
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

Our official online portal at apcashaheedsaaqipakistan.com brings the exact 11-column APCA Shaheed Saaqi Membership Form online while preserving the printable paper format used by District Presidents and Secretaries General.

Once submitted, applications are assigned a unique tracking reference and reviewed by the Secretariat for issuance of an official 6-digit Membership Number.`,
      },
    ],
    events: [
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
    ],
    memberships: [],
  };
}

function ensureStore(): StoreData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const initial = getInitialStore();
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      news: Array.isArray(parsed.news) ? parsed.news : initial.news,
      circulars: Array.isArray(parsed.circulars) ? parsed.circulars : initial.circulars,
      blogs: Array.isArray(parsed.blogs) && parsed.blogs.length > 0 ? parsed.blogs : initial.blogs,
      events:
        Array.isArray(parsed.events) && parsed.events.length > 0 ? parsed.events : initial.events,
      memberships: Array.isArray(parsed.memberships) ? parsed.memberships : [],
    };
  } catch {
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
}

function saveStore(data: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${DATA_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpFile, DATA_FILE);
}

function signToken(payload: { role: string; email: string; exp: number }): string {
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', TOKEN_SECRET).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf-8')) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token || !verifyToken(token)) {
    res.status(401).json({ error: 'Unauthorized. Office Bearer sign-in required.' });
    return;
  }
  next();
}

function cleanStr(val: unknown, maxLen = 400): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function cleanDataUrl(val: unknown, maxLen = 3_000_000): string | undefined {
  if (typeof val !== 'string') return undefined;
  const trimmed = val.trim();
  const isImageData = trimmed.startsWith('data:image/');
  const isSafeHttps = trimmed.startsWith('https://');
  if (!isImageData && !isSafeHttps) return undefined;
  if (trimmed.length > maxLen) return undefined;
  return trimmed;
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, organization: 'APCA Shaheed Saaqi Pakistan' });
  });

  // ImgBB Server Proxy (keeps IMGBB_API_KEY on server via process.env)
  app.post('/api/upload-image', async (req, res) => {
    const apiKey = process.env.IMGBB_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({ error: 'ImgBB server key not configured.' });
      return;
    }
    const imageBase64 = cleanStr(req.body?.imageBase64, 10_000_000);
    const name = cleanStr(req.body?.name, 100) || 'apca-upload';
    if (!imageBase64) {
      res.status(400).json({ error: 'Image data is required.' });
      return;
    }
    try {
      const form = new URLSearchParams();
      form.append('key', apiKey);
      form.append('image', imageBase64);
      form.append('name', name);

      const upstream = await fetch('https://api.imgbb.com/1/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: form.toString(),
      });
      const json = (await upstream.json()) as {
        success?: boolean;
        data?: { display_url?: string; url?: string };
      };
      const hostedUrl = json?.data?.display_url || json?.data?.url;
      if (!upstream.ok || !json?.success || !hostedUrl) {
        res.status(502).json({ error: 'ImgBB upload failed.' });
        return;
      }
      res.json({ url: hostedUrl });
    } catch {
      res.status(502).json({ error: 'Failed to connect to ImgBB.' });
    }
  });

  // Admin Auth (Email + Password)
  app.post('/api/admin/login', (req, res) => {
    const email =
      typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password =
      typeof req.body?.password === 'string'
        ? req.body.password.trim()
        : typeof req.body?.passcode === 'string'
          ? req.body.passcode.trim()
          : '';

    const emailBuf = Buffer.from(email);
    const expectedEmailBuf = Buffer.from(ADMIN_EMAIL);
    const passBuf = Buffer.from(password);
    const expectedPassBuf = Buffer.from(ADMIN_PASSCODE);

    const emailMatch =
      emailBuf.length === expectedEmailBuf.length &&
      crypto.timingSafeEqual(emailBuf, expectedEmailBuf);
    const passMatch =
      passBuf.length === expectedPassBuf.length &&
      crypto.timingSafeEqual(passBuf, expectedPassBuf);

    if (!emailMatch || !passMatch) {
      res.status(401).json({ error: 'Invalid Office Bearer email or password.' });
      return;
    }
    const token = signToken({
      role: 'admin',
      email: ADMIN_EMAIL,
      exp: Date.now() + 1000 * 60 * 60 * 12,
    });
    res.json({ token, email: ADMIN_EMAIL });
  });

  app.get('/api/admin/verify', requireAdmin, (_req, res) => {
    res.json({ valid: true, email: ADMIN_EMAIL });
  });

  // Breaking News Endpoints
  app.get('/api/news', (_req, res) => {
    const store = ensureStore();
    res.json(store.news);
  });

  app.post('/api/news', requireAdmin, (req, res) => {
    const headline = cleanStr(req.body?.headline, 240);
    const summary = cleanStr(req.body?.summary, 1200);
    const wing =
      req.body?.wing === 'Sindh Provincial' ? 'Sindh Provincial' : 'Pakistan Central';
    const urgent = Boolean(req.body?.urgent);
    const publishedAt = cleanStr(req.body?.publishedAt, 20) || new Date().toISOString().slice(0, 10);

    if (!headline) {
      res.status(400).json({ error: 'Breaking news headline is required.' });
      return;
    }

    const store = ensureStore();
    const record: BreakingNewsRecord = {
      id: `news-${crypto.randomUUID().slice(0, 8)}`,
      headline,
      summary: summary || headline,
      wing,
      urgent,
      active: true,
      publishedAt,
    };
    store.news.unshift(record);
    saveStore(store);
    res.status(201).json(record);
  });

  app.patch('/api/news/:id', requireAdmin, (req, res) => {
    const store = ensureStore();
    const item = store.news.find((n) => n.id === req.params.id);
    if (!item) {
      res.status(404).json({ error: 'News item not found.' });
      return;
    }
    if (typeof req.body?.active === 'boolean') item.active = req.body.active;
    if (typeof req.body?.urgent === 'boolean') item.urgent = req.body.urgent;
    if (typeof req.body?.headline === 'string' && req.body.headline.trim()) {
      item.headline = cleanStr(req.body.headline, 240);
    }
    if (typeof req.body?.summary === 'string') {
      item.summary = cleanStr(req.body.summary, 1200);
    }
    saveStore(store);
    res.json(item);
  });

  app.delete('/api/news/:id', requireAdmin, (req, res) => {
    const store = ensureStore();
    const idx = store.news.findIndex((n) => n.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'News item not found.' });
      return;
    }
    store.news.splice(idx, 1);
    saveStore(store);
    res.json({ ok: true });
  });

  // Official Circulars, Letters & Notifications Endpoints
  app.get('/api/circulars', (_req, res) => {
    const store = ensureStore();
    res.json(store.circulars);
  });

  app.post('/api/circulars', requireAdmin, (req, res) => {
    const subject = cleanStr(req.body?.subject, 260);
    const body = cleanStr(req.body?.body, 8000);
    const referenceNo =
      cleanStr(req.body?.referenceNo, 80) ||
      `APCA/SS/${new Date().getFullYear()}/${String(Math.floor(100 + Math.random() * 900))}`;
    const validCategories = ['Notification', 'Official Letter', 'Circular', 'Press Release'] as const;
    const category = validCategories.includes(req.body?.category)
      ? req.body.category
      : 'Notification';
    const wing =
      req.body?.wing === 'Sindh Provincial' ? 'Sindh Provincial' : 'Pakistan Central';
    const issueDate = cleanStr(req.body?.issueDate, 20) || new Date().toISOString().slice(0, 10);
    const issuedBy =
      cleanStr(req.body?.issuedBy, 160) ||
      (wing === 'Sindh Provincial'
        ? 'Provincial Secretariat, APCA Shaheed Saaqi Sindh'
        : 'Central Secretariat, APCA Shaheed Saaqi Pakistan');
    const attachmentDataUrl = cleanDataUrl(req.body?.attachmentDataUrl, 6_000_000);
    const attachmentName = cleanStr(req.body?.attachmentName, 140) || undefined;

    if (!subject || !body) {
      res.status(400).json({ error: 'Subject and letter/notification content are required.' });
      return;
    }

    const store = ensureStore();
    const record: CircularRecord = {
      id: `circ-${crypto.randomUUID().slice(0, 8)}`,
      referenceNo,
      category,
      wing,
      issueDate,
      issuedBy,
      subject,
      body,
      attachmentDataUrl,
      attachmentName,
      createdAt: new Date().toISOString(),
    };
    store.circulars.unshift(record);
    saveStore(store);
    res.status(201).json(record);
  });

  app.delete('/api/circulars/:id', requireAdmin, (req, res) => {
    const store = ensureStore();
    const idx = store.circulars.findIndex((c) => c.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Circular not found.' });
      return;
    }
    store.circulars.splice(idx, 1);
    saveStore(store);
    res.json({ ok: true });
  });

  // Blogs Endpoints
  app.get('/api/blogs', (_req, res) => {
    const store = ensureStore();
    res.json(store.blogs);
  });

  app.post('/api/blogs', requireAdmin, (req, res) => {
    const title = cleanStr(req.body?.title, 220);
    const category = cleanStr(req.body?.category, 80) || 'Organization Update';
    const author = cleanStr(req.body?.author, 120) || 'APCA Editorial Desk';
    const excerpt = cleanStr(req.body?.excerpt, 360);
    const content = cleanStr(req.body?.content, 8000);
    const publishedAt = cleanStr(req.body?.publishedAt, 20) || new Date().toISOString().slice(0, 10);
    const imageUrl = cleanDataUrl(req.body?.imageUrl, 3_000_000);

    if (!title || !content) {
      res.status(400).json({ error: 'Blog title and content are required.' });
      return;
    }

    const store = ensureStore();
    const record: BlogRecord = {
      id: `blog-${crypto.randomUUID().slice(0, 8)}`,
      title,
      category,
      author,
      publishedAt,
      excerpt: excerpt || content.slice(0, 160),
      content,
      ...(imageUrl ? { imageUrl } : {}),
    };
    store.blogs.unshift(record);
    saveStore(store);
    res.status(201).json(record);
  });

  app.delete('/api/blogs/:id', requireAdmin, (req, res) => {
    const store = ensureStore();
    const idx = store.blogs.findIndex((b) => b.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Blog post not found.' });
      return;
    }
    store.blogs.splice(idx, 1);
    saveStore(store);
    res.json({ ok: true });
  });

  // Events Endpoints
  app.get('/api/events', (_req, res) => {
    const store = ensureStore();
    res.json(store.events);
  });

  app.post('/api/events', requireAdmin, (req, res) => {
    const title = cleanStr(req.body?.title, 200);
    const date = cleanStr(req.body?.date, 20) || new Date().toISOString().slice(0, 10);
    const time = cleanStr(req.body?.time, 40) || '11:00 AM';
    const location = cleanStr(req.body?.location, 200);
    const wing =
      req.body?.wing === 'Sindh Provincial' ? 'Sindh Provincial' : 'Pakistan Central';
    const description = cleanStr(req.body?.description, 1000);
    const imageUrl = cleanDataUrl(req.body?.imageUrl, 3_000_000);

    if (!title || !location) {
      res.status(400).json({ error: 'Event title and location are required.' });
      return;
    }

    const store = ensureStore();
    const record: EventRecord = {
      id: `evt-${crypto.randomUUID().slice(0, 8)}`,
      title,
      date,
      time,
      location,
      wing,
      description: description || title,
      ...(imageUrl ? { imageUrl } : {}),
    };
    store.events.unshift(record);
    saveStore(store);
    res.status(201).json(record);
  });

  app.delete('/api/events/:id', requireAdmin, (req, res) => {
    const store = ensureStore();
    const idx = store.events.findIndex((ev) => ev.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Event not found.' });
      return;
    }
    store.events.splice(idx, 1);
    saveStore(store);
    res.json({ ok: true });
  });

  // Membership Form Endpoints
  app.post('/api/memberships', (req, res) => {
    const rawCnic = typeof req.body?.cnic === 'string' ? req.body.cnic.replace(/\D/g, '') : '';
    if (!/^\d{13}$/.test(rawCnic)) {
      res.status(400).json({ error: 'Please enter a valid 13-digit CNIC number.' });
      return;
    }

    const name = cleanStr(req.body?.name, 140);
    const fatherNameWithCaste = cleanStr(req.body?.fatherNameWithCaste, 160);
    const designation = cleanStr(req.body?.designation, 140);
    const dateOfBirth = cleanStr(req.body?.dateOfBirth, 30);
    const dateOfAppointment = cleanStr(req.body?.dateOfAppointment, 30);
    const departmentAddress = cleanStr(req.body?.departmentAddress, 400);
    const residentialAddress = cleanStr(req.body?.residentialAddress, 400);
    const officePhone = cleanStr(req.body?.officePhone, 40);
    const mobileWhatsApp = cleanStr(req.body?.mobileWhatsApp, 40);
    const email = cleanStr(req.body?.email, 140);
    const bloodGroup = cleanStr(req.body?.bloodGroup, 16);
    const district = cleanStr(req.body?.district, 80);
    const province = cleanStr(req.body?.province, 80);
    const signatureName = cleanStr(req.body?.signatureName, 140);
    const declarationAccepted = Boolean(req.body?.declarationAccepted);

    if (
      !name ||
      !fatherNameWithCaste ||
      !designation ||
      !dateOfBirth ||
      !dateOfAppointment ||
      !departmentAddress ||
      !residentialAddress ||
      !mobileWhatsApp ||
      !district ||
      !province ||
      !signatureName ||
      !declarationAccepted
    ) {
      res.status(400).json({
        error: 'All required Membership Form fields and the declaration must be completed.',
      });
      return;
    }

    const cnicCopyDataUrl = cleanDataUrl(req.body?.cnicCopyDataUrl, 4_000_000);
    const photoDataUrl = cleanDataUrl(req.body?.photoDataUrl, 3_000_000);

    const store = ensureStore();
    const seq = store.memberships.length + 1;
    const applicationRef = `APCA-${new Date().getFullYear()}-${String(seq).padStart(4, '0')}`;

    const record: MembershipRecord = {
      id: `mem-${crypto.randomUUID().slice(0, 8)}`,
      applicationRef,
      membershipNo: '',
      status: 'pending',
      cnic: rawCnic,
      district,
      province,
      name,
      fatherNameWithCaste,
      designation,
      dateOfBirth,
      dateOfAppointment,
      departmentAddress,
      residentialAddress,
      officePhone,
      mobileWhatsApp,
      email,
      bloodGroup,
      signatureName,
      declarationAccepted,
      cnicCopyDataUrl,
      photoDataUrl,
      submittedAt: new Date().toISOString(),
    };

    store.memberships.unshift(record);
    saveStore(store);
    res.status(201).json(record);
  });

  app.get('/api/memberships', requireAdmin, (_req, res) => {
    const store = ensureStore();
    res.json(store.memberships);
  });

  app.patch('/api/memberships/:id', requireAdmin, (req, res) => {
    const store = ensureStore();
    const record = store.memberships.find((m) => m.id === req.params.id);
    if (!record) {
      res.status(404).json({ error: 'Membership application not found.' });
      return;
    }
    if (
      req.body?.status === 'pending' ||
      req.body?.status === 'verified' ||
      req.body?.status === 'rejected'
    ) {
      record.status = req.body.status;
    }
    if (typeof req.body?.membershipNo === 'string') {
      record.membershipNo = cleanStr(req.body.membershipNo, 12);
    }
    saveStore(store);
    res.json(record);
  });

  app.delete('/api/memberships/:id', requireAdmin, (req, res) => {
    const store = ensureStore();
    const idx = store.memberships.findIndex((m) => m.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Membership application not found.' });
      return;
    }
    store.memberships.splice(idx, 1);
    saveStore(store);
    res.json({ ok: true });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`APCA Shaheed Saaqi server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

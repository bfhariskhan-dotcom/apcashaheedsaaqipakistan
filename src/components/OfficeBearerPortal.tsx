import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import {
  BookOpen,
  Calendar,
  CheckCircle,
  FileText,
  Lock,
  LogOut,
  Megaphone,
  Printer,
  Settings,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { auth } from '../firebase';
import {
  createBlogInFirestore,
  createCircularInFirestore,
  createEventInFirestore,
  createNewsInFirestore,
  deleteBlogInFirestore,
  deleteCircularInFirestore,
  deleteEventInFirestore,
  deleteMembershipInFirestore,
  deleteNewsInFirestore,
  listMembershipsFromFirestore,
  saveSiteSettingsInFirestore,
  toggleNewsInFirestore,
  updateMembershipInFirestore,
} from '../services/portalFirestore';
import type {
  BlogPost,
  BreakingNewsItem,
  CircularCategory,
  MembershipApplication,
  MembershipStatus,
  OfficeBearer,
  OfficialCircular,
  OrganizationEvent,
  OrganizationWing,
  SiteSettings,
} from '../types';
import { formatCnic } from '../utils/imageCompress';
import { uploadImageAsset } from '../utils/imgbbUpload';
import { ApcaEmblem } from './ApcaEmblem';
import { PrintableMembershipSheet } from './PrintableMembershipSheet';

interface OfficeBearerPortalProps {
  open: boolean;
  onClose: () => void;
  news: BreakingNewsItem[];
  circulars: OfficialCircular[];
  blogs: BlogPost[];
  events: OrganizationEvent[];
  officeBearers: OfficeBearer[];
  siteSettings: SiteSettings;
  onRefreshPublicData: () => Promise<void>;
}

type PortalTab =
  | 'memberships'
  | 'news'
  | 'circulars'
  | 'blogs'
  | 'events'
  | 'settings';

export function OfficeBearerPortal({
  open,
  onClose,
  news,
  circulars,
  blogs,
  events,
  officeBearers,
  siteSettings,
  onRefreshPublicData,
}: OfficeBearerPortalProps) {
  const centralAdmins = officeBearers
    .filter((b) => b.wing === 'Pakistan Central')
    .slice(0, 3);
  const defaultFirstAdmin = centralAdmins[0];

  const [user, setUser] = useState<User | null>(() => auth.currentUser);
  const [selectedAdminId, setSelectedAdminId] = useState<string>(
    defaultFirstAdmin?.id || 'custom'
  );
  const [email, setEmail] = useState(
    defaultFirstAdmin?.email || siteSettings.officialEmail || 'apcashahedsaqisindh@gmail.com'
  );
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<PortalTab>('memberships');
  const [memberships, setMemberships] = useState<MembershipApplication[]>([]);
  const [membersLoading, setMembersLoading] = useState(false);
  const [selectedMemberPrint, setSelectedMemberPrint] =
    useState<MembershipApplication | null>(null);
  const [membershipSearch, setMembershipSearch] = useState('');

  // News state
  const [newsHeadline, setNewsHeadline] = useState('');
  const [newsSummary, setNewsSummary] = useState('');
  const [newsWing, setNewsWing] = useState<OrganizationWing>('Sindh Provincial');
  const [newsUrgent, setNewsUrgent] = useState(true);
  const [newsSubmitting, setNewsSubmitting] = useState(false);

  // Circular state
  const [circRefNo, setCircRefNo] = useState('');
  const [circCategory, setCircCategory] = useState<CircularCategory>('Notification');
  const [circWing, setCircWing] = useState<OrganizationWing>('Sindh Provincial');
  const [circDate, setCircDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [circIssuedBy, setCircIssuedBy] = useState(
    'Central Secretariat, APCA Shaheed Saaqi Pakistan'
  );
  const [circSubject, setCircSubject] = useState('');
  const [circBody, setCircBody] = useState('');
  const [circAttachments, setCircAttachments] = useState<Array<{ url: string; name: string }>>([]);
  const [circSubmitting, setCircSubmitting] = useState(false);

  // Blog state
  const [blogTitle, setBlogTitle] = useState('');
  const [blogCategory, setBlogCategory] = useState('Organization Update');
  const [blogAuthor, setBlogAuthor] = useState('Central Secretariat, APCA Shaheed Saaqi Pakistan');
  const [blogExcerpt, setBlogExcerpt] = useState('');
  const [blogContent, setBlogContent] = useState('');
  const [blogImages, setBlogImages] = useState<string[]>([]);
  const [blogSubmitting, setBlogSubmitting] = useState(false);

  // Event state
  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [eventTime, setEventTime] = useState('11:00 AM');
  const [eventLocation, setEventLocation] = useState('');
  const [eventWing, setEventWing] = useState<OrganizationWing>('Sindh Provincial');
  const [eventDescription, setEventDescription] = useState('');
  const [eventImages, setEventImages] = useState<string[]>([]);
  const [eventSubmitting, setEventSubmitting] = useState(false);

  // Website Settings state
  const [settingsDraft, setSettingsDraft] = useState<SiteSettings>(siteSettings);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const [portalFeedback, setPortalFeedback] = useState<string | null>(null);
  const [portalError, setPortalError] = useState<string | null>(null);

  useEffect(() => {
    setSettingsDraft(siteSettings);
  }, [siteSettings]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (current) => {
      setUser(current);
    });
    return () => unsub();
  }, []);

  const loadMemberships = async () => {
    setMembersLoading(true);
    try {
      const firestoreList = await listMembershipsFromFirestore();
      const localRaw = localStorage.getItem('apca_local_memberships');
      const localList: MembershipApplication[] = localRaw ? JSON.parse(localRaw) : [];
      const seen = new Set(firestoreList.map((m) => m.id));
      const merged = [...firestoreList, ...localList.filter((m) => !seen.has(m.id))];
      setMemberships(merged);
    } catch {
      const localRaw = localStorage.getItem('apca_local_memberships');
      const localList: MembershipApplication[] = localRaw ? JSON.parse(localRaw) : [];
      setMemberships(localList);
    } finally {
      setMembersLoading(false);
    }
  };

  useEffect(() => {
    if (open && user) {
      void loadMemberships();
    }
  }, [open, user]);

  if (!open) return null;

  const formatActionError = (err: unknown): string => {
    const raw = err instanceof Error ? err.message : String(err);
    if (raw.includes('permission') || raw.includes('PERMISSION_DENIED')) {
      return `Permission denied by Firestore Rules for UID (${user?.uid || 'not signed in'}). Please paste and Publish the updated Firestore Rules in Firebase Console.`;
    }
    return 'Action failed. Check your internet connection and try again.';
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim().toLowerCase(), password);
      setPassword('');
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      if (
        code === 'auth/invalid-credential' ||
        code === 'auth/wrong-password' ||
        code === 'auth/user-not-found'
      ) {
        setAuthError('Invalid email or password. Make sure this user exists in Firebase Authentication.');
      } else if (code === 'auth/too-many-requests') {
        setAuthError('Too many failed attempts. Please wait a minute and try again.');
      } else {
        setAuthError('Unable to sign in with Firebase Authentication.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setMemberships([]);
    setSelectedMemberPrint(null);
    setPortalFeedback(null);
    setPortalError(null);
  };

  const handleUploadMultipleImages = async (
    e: ChangeEvent<HTMLInputElement>,
    currentCount: number,
    onDone: (uploaded: Array<{ url: string; fileName: string }>) => void
  ) => {
    const fileList = Array.from(e.target.files || []);
    e.target.value = '';
    if (fileList.length === 0) return;
    const remainingSlots = Math.max(0, 5 - currentCount);
    const filesToUpload = fileList.slice(0, remainingSlots);
    if (filesToUpload.length === 0) {
      setPortalError('Maximum 5 images allowed per item.');
      return;
    }
    setUploadingImage(true);
    setPortalError(null);
    try {
      const uploaded: Array<{ url: string; fileName: string }> = [];
      let imgbbCount = 0;
      for (const file of filesToUpload) {
        const result = await uploadImageAsset(file, {
          maxWidth: 1400,
          quality: 0.84,
        });
        uploaded.push({ url: result.url, fileName: file.name });
        if (result.provider === 'imgbb') imgbbCount += 1;
      }
      onDone(uploaded);
      setPortalFeedback(
        imgbbCount === uploaded.length
          ? `${uploaded.length} image(s) uploaded to ImgBB successfully.`
          : `${uploaded.length} image(s) compressed and attached.`
      );
    } catch {
      setPortalError('Image upload failed. Please choose JPG or PNG images.');
    } finally {
      setUploadingImage(false);
    }
  };

  // News handlers
  const handleCreateNews = async (e: FormEvent) => {
    e.preventDefault();
    if (!newsHeadline.trim()) return;
    setNewsSubmitting(true);
    setPortalFeedback(null);
    setPortalError(null);
    try {
      await createNewsInFirestore({
        headline: newsHeadline.trim(),
        summary: newsSummary.trim() || newsHeadline.trim(),
        wing: newsWing,
        urgent: newsUrgent,
        active: true,
        publishedAt: new Date().toISOString().slice(0, 10),
      });
      setNewsHeadline('');
      setNewsSummary('');
      setPortalFeedback('Breaking news published to live ticker.');
      await onRefreshPublicData();
    } catch (err) {
      setPortalError(formatActionError(err));
    } finally {
      setNewsSubmitting(false);
    }
  };

  const handleToggleNewsActive = async (item: BreakingNewsItem) => {
    setPortalError(null);
    try {
      await toggleNewsInFirestore(item.id, !item.active);
      await onRefreshPublicData();
    } catch (err) {
      setPortalError(formatActionError(err));
    }
  };

  const handleDeleteNews = async (id: string) => {
    setPortalError(null);
    try {
      await deleteNewsInFirestore(id);
      setPortalFeedback('News bulletin removed.');
      await onRefreshPublicData();
    } catch (err) {
      setPortalError(formatActionError(err));
    }
  };

  // Circular handlers
  const handleCreateCircular = async (e: FormEvent) => {
    e.preventDefault();
    if (!circSubject.trim() || !circBody.trim()) return;
    setCircSubmitting(true);
    setPortalFeedback(null);
    setPortalError(null);
    try {
      const urls = circAttachments.map((a) => a.url);
      await createCircularInFirestore({
        referenceNo:
          circRefNo.trim() ||
          `APCA/SS/${new Date().getFullYear()}/${String(Math.floor(100 + Math.random() * 900))}`,
        category: circCategory,
        wing: circWing,
        issueDate: circDate,
        issuedBy: circIssuedBy,
        subject: circSubject,
        body: circBody,
        attachmentDataUrl: urls[0],
        attachmentName: circAttachments.map((a) => a.name).join(', ').slice(0, 200) || undefined,
        attachmentUrls: urls.length > 0 ? urls : undefined,
        createdAt: new Date().toISOString(),
      });
      setCircRefNo('');
      setCircSubject('');
      setCircBody('');
      setCircAttachments([]);
      setPortalFeedback('Official document published.');
      await onRefreshPublicData();
    } catch (err) {
      setPortalError(formatActionError(err));
    } finally {
      setCircSubmitting(false);
    }
  };

  const handleDeleteCircular = async (id: string) => {
    setPortalError(null);
    try {
      await deleteCircularInFirestore(id);
      setPortalFeedback('Circular deleted.');
      await onRefreshPublicData();
    } catch (err) {
      setPortalError(formatActionError(err));
    }
  };

  // Blog handlers
  const handleCreateBlog = async (e: FormEvent) => {
    e.preventDefault();
    if (!blogTitle.trim() || !blogContent.trim()) return;
    setBlogSubmitting(true);
    setPortalFeedback(null);
    setPortalError(null);
    try {
      await createBlogInFirestore({
        title: blogTitle,
        category: blogCategory,
        author: blogAuthor,
        publishedAt: new Date().toISOString().slice(0, 10),
        excerpt: blogExcerpt.trim() || blogContent.trim().slice(0, 180),
        content: blogContent,
        imageUrl: blogImages[0],
        imageUrls: blogImages.length > 0 ? blogImages : undefined,
      });
      setBlogTitle('');
      setBlogExcerpt('');
      setBlogContent('');
      setBlogImages([]);
      setPortalFeedback('Blog article published.');
      await onRefreshPublicData();
    } catch (err) {
      setPortalError(formatActionError(err));
    } finally {
      setBlogSubmitting(false);
    }
  };

  const handleDeleteBlog = async (id: string) => {
    setPortalError(null);
    try {
      await deleteBlogInFirestore(id);
      setPortalFeedback('Blog deleted.');
      await onRefreshPublicData();
    } catch (err) {
      setPortalError(formatActionError(err));
    }
  };

  // Event handlers
  const handleCreateEvent = async (e: FormEvent) => {
    e.preventDefault();
    if (!eventTitle.trim() || !eventLocation.trim()) return;
    setEventSubmitting(true);
    setPortalFeedback(null);
    setPortalError(null);
    try {
      await createEventInFirestore({
        title: eventTitle.trim(),
        date: eventDate || new Date().toISOString().slice(0, 10),
        time: eventTime.trim() || '11:00 AM',
        location: eventLocation.trim(),
        wing: eventWing,
        description: eventDescription.trim() || eventTitle.trim(),
        imageUrl: eventImages[0],
        imageUrls: eventImages.length > 0 ? eventImages : undefined,
      });
      setEventTitle('');
      setEventLocation('');
      setEventDescription('');
      setEventImages([]);
      setPortalFeedback('Upcoming event published.');
      await onRefreshPublicData();
    } catch (err) {
      setPortalError(formatActionError(err));
    } finally {
      setEventSubmitting(false);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    setPortalError(null);
    try {
      await deleteEventInFirestore(id);
      setPortalFeedback('Event removed.');
      await onRefreshPublicData();
    } catch (err) {
      setPortalError(formatActionError(err));
    }
  };

  // Settings handlers
  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    setSettingsSaving(true);
    setPortalFeedback(null);
    setPortalError(null);
    try {
      await saveSiteSettingsInFirestore(settingsDraft);
      setPortalFeedback('Website contact & social settings saved.');
      await onRefreshPublicData();
    } catch (err) {
      setPortalError(formatActionError(err));
    } finally {
      setSettingsSaving(false);
    }
  };

  // Membership handlers
  const handleUpdateMembership = async (
    id: string,
    status: MembershipStatus,
    membershipNo: string
  ) => {
    setPortalError(null);
    if (id.startsWith('mem-local-')) {
      const localRaw = localStorage.getItem('apca_local_memberships');
      const localList: MembershipApplication[] = localRaw ? JSON.parse(localRaw) : [];
      const updated = localList.map((m) =>
        m.id === id ? { ...m, status, membershipNo: membershipNo.trim().slice(0, 20) } : m
      );
      localStorage.setItem('apca_local_memberships', JSON.stringify(updated));
      setPortalFeedback('Membership record updated.');
      await loadMemberships();
      return;
    }
    try {
      await updateMembershipInFirestore(id, status, membershipNo);
      setPortalFeedback('Membership record updated.');
      await loadMemberships();
    } catch (err) {
      setPortalError(formatActionError(err));
    }
  };

  const handleDeleteMembership = async (id: string) => {
    setPortalError(null);
    if (id.startsWith('mem-local-')) {
      const localRaw = localStorage.getItem('apca_local_memberships');
      const localList: MembershipApplication[] = localRaw ? JSON.parse(localRaw) : [];
      localStorage.setItem(
        'apca_local_memberships',
        JSON.stringify(localList.filter((m) => m.id !== id))
      );
      setPortalFeedback('Membership application removed.');
      await loadMemberships();
      return;
    }
    try {
      await deleteMembershipInFirestore(id);
      setPortalFeedback('Membership application removed.');
      await loadMemberships();
    } catch (err) {
      setPortalError(formatActionError(err));
    }
  };

  const filteredMembers = memberships.filter((m) => {
    const q = membershipSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      m.name.toLowerCase().includes(q) ||
      m.cnic.includes(q) ||
      m.district.toLowerCase().includes(q) ||
      m.applicationRef.toLowerCase().includes(q)
    );
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-2 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="office-portal-title"
    >
      <div className="relative my-4 w-full max-w-5xl rounded-lg border border-stone-300 bg-white shadow-2xl overflow-hidden">
        {/* Top Modal Header */}
        <div className="no-print flex items-center justify-between border-b border-stone-200 px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <ApcaEmblem size="xs" />
            <Lock className="h-4 w-4 text-[#0F5132] shrink-0" />
            <h2
              id="office-portal-title"
              className="font-display text-base sm:text-lg font-bold text-stone-900 truncate"
            >
              Admin
            </h2>
            {user && (
              <span className="hidden sm:inline font-mono text-xs text-stone-500 truncate">
                · {user.email}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {user && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Admin"
              className="rounded-md p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable single member form preview inside portal */}
        {selectedMemberPrint ? (
          <div className="p-4 sm:p-6">
            <div className="no-print mb-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSelectedMemberPrint(null)}
                className="text-xs font-semibold text-[#0F5132] hover:underline"
              >
                ← Back to Members
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#0F5132] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B3D26]"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print Member Form</span>
              </button>
            </div>
            <PrintableMembershipSheet
              data={selectedMemberPrint}
              applicationRef={selectedMemberPrint.applicationRef}
              membershipNo={selectedMemberPrint.membershipNo}
            />
          </div>
        ) : !user ? (
          /* 3-Admin Selector + Firebase Email & Password Sign-in View */
          <form onSubmit={handleLogin} className="mx-auto max-w-2xl p-5 sm:p-8 space-y-5">
            <div className="space-y-1">
              <h3 className="font-display text-2xl font-bold text-stone-900">Admin Login</h3>
              <p className="text-xs sm:text-sm text-stone-600">
                Select one of the 3 Pakistan Central Admin accounts or sign in with your official
                email.
              </p>
            </div>

            {/* 3 Named Admin Option Cards */}
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                Select Admin Account (3 Central Options)
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {centralAdmins.map((adminOption) => {
                  const isSelected = selectedAdminId === adminOption.id;
                  return (
                    <button
                      key={adminOption.id}
                      type="button"
                      onClick={() => {
                        setSelectedAdminId(adminOption.id);
                        setEmail(adminOption.email || '');
                        setAuthError(null);
                      }}
                      className={`text-left rounded-lg border p-3.5 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#0F5132] bg-[#EDEFEE] ring-2 ring-[#0F5132]/20'
                          : 'border-stone-200 bg-white hover:border-stone-400'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[11px] font-bold text-[#0F5132]">
                          {adminOption.designation}
                        </span>
                        {isSelected && (
                          <CheckCircle className="h-4 w-4 text-[#0F5132] shrink-0" />
                        )}
                      </div>
                      <p className="mt-1 font-display text-base font-bold text-stone-900">
                        {adminOption.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-stone-500 truncate">
                        {adminOption.email || 'Enter email below'}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-stone-600 tabular-nums">
                        {adminOption.phone}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedAdminId('sindh');
                    setEmail(siteSettings.officialEmail || 'apcashahedsaqisindh@gmail.com');
                    setAuthError(null);
                  }}
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    selectedAdminId === 'sindh'
                      ? 'border-[#0F5132] bg-[#0F5132] text-white'
                      : 'border-stone-200 bg-[#EDEFEE] text-stone-700 hover:border-stone-400'
                  }`}
                >
                  Sindh Chairman ({siteSettings.officialEmail})
                </button>
              </div>
            </div>

            {authError && (
              <div className="rounded-md border border-[#991B1B]/40 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-[#991B1B]">
                {authError}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="admin-email" className="block text-xs font-semibold text-stone-700">
                  Admin Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="chairman@apcashaheedsaaqipakistan.com"
                  className="mt-1.5 w-full rounded-md border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                />
              </div>

              <div>
                <label htmlFor="admin-passcode" className="block text-xs font-semibold text-stone-700">
                  Password
                </label>
                <input
                  id="admin-passcode"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="mt-1.5 w-full rounded-md border border-stone-300 px-3.5 py-2.5 font-mono text-sm text-stone-900 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                />
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                disabled={authLoading}
                className="w-full sm:w-auto rounded-md bg-[#0F5132] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3D26] disabled:opacity-60 transition-colors"
              >
                {authLoading ? 'Signing in...' : 'Sign In to Admin'}
              </button>
            </div>
          </form>
        ) : (
          /* Authenticated Admin Workspace */
          <div className="p-4 sm:p-6 space-y-5 max-h-[82vh] overflow-y-auto">
            {/* Tab Navigation */}
            <div className="flex flex-wrap items-center gap-1.5 border-b border-stone-200 pb-3">
              {(
                [
                  { id: 'memberships', label: `Members (${memberships.length})`, Icon: Users },
                  { id: 'news', label: `News (${news.length})`, Icon: Megaphone },
                  { id: 'circulars', label: `Circulars (${circulars.length})`, Icon: FileText },
                  { id: 'blogs', label: `Blogs (${blogs.length})`, Icon: BookOpen },
                  { id: 'events', label: `Events (${events.length})`, Icon: Calendar },
                  { id: 'settings', label: 'Settings', Icon: Settings },
                ] as const
              ).map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === id
                      ? 'bg-[#0F5132] text-white'
                      : 'border border-stone-200 bg-[#EDEFEE] text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {portalFeedback && (
              <div className="flex items-center justify-between rounded-md border border-[#0F5132]/30 bg-[#EDEFEE] px-4 py-2.5 text-xs font-medium text-[#0F5132]">
                <span>{portalFeedback}</span>
                <button
                  type="button"
                  onClick={() => setPortalFeedback(null)}
                  className="text-stone-500 hover:text-stone-900"
                >
                  Dismiss
                </button>
              </div>
            )}

            {portalError && (
              <div className="flex items-center justify-between rounded-md border border-[#991B1B]/30 bg-red-50 px-4 py-2.5 text-xs font-medium text-[#991B1B]">
                <span>{portalError}</span>
                <button
                  type="button"
                  onClick={() => setPortalError(null)}
                  className="text-[#991B1B] underline"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* TAB 1: MEMBERSHIPS */}
            {activeTab === 'memberships' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <input
                    type="search"
                    value={membershipSearch}
                    onChange={(e) => setMembershipSearch(e.target.value)}
                    placeholder="Search by Name, CNIC, District, or Ref..."
                    className="w-full sm:w-80 rounded-md border border-stone-300 px-3 py-1.5 text-xs focus:border-[#0F5132] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => void loadMemberships()}
                    className="rounded border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                  >
                    Refresh List
                  </button>
                </div>

                {membersLoading ? (
                  <p className="text-sm text-stone-500 py-8 text-center">
                    Loading submitted membership forms...
                  </p>
                ) : filteredMembers.length === 0 ? (
                  <div className="rounded-lg border border-stone-200 bg-[#EDEFEE] p-8 text-center">
                    <p className="text-sm font-medium text-stone-700">
                      No membership forms submitted yet.
                    </p>
                    <p className="mt-1 text-xs text-stone-500">
                      Forms submitted via the website will appear here for approval and printing.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredMembers.map((member) => (
                      <MembershipRow
                        key={member.id}
                        member={member}
                        onUpdate={handleUpdateMembership}
                        onDelete={handleDeleteMembership}
                        onPrint={() => setSelectedMemberPrint(member)}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: NEWS */}
            {activeTab === 'news' && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <form
                  onSubmit={handleCreateNews}
                  className="lg:col-span-5 rounded-lg border border-stone-200 bg-[#EDEFEE] p-4 space-y-3"
                >
                  <h3 className="font-display text-base font-bold text-stone-900">
                    Publish Breaking News
                  </h3>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">Headline</label>
                    <input
                      type="text"
                      required
                      value={newsHeadline}
                      onChange={(e) => setNewsHeadline(e.target.value)}
                      placeholder="Short ticker headline..."
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      Full Bulletin Summary
                    </label>
                    <textarea
                      rows={3}
                      value={newsSummary}
                      onChange={(e) => setNewsSummary(e.target.value)}
                      placeholder="Full announcement shown when clicked..."
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700">Wing</label>
                      <select
                        value={newsWing}
                        onChange={(e) => setNewsWing(e.target.value as OrganizationWing)}
                        className="mt-1 w-full rounded-md border border-stone-300 bg-white px-2.5 py-2 text-xs"
                      >
                        <option value="Sindh Provincial">Sindh Provincial</option>
                        <option value="Pakistan Central">Pakistan Central</option>
                      </select>
                    </div>
                    <label className="flex items-center gap-2 pt-5 text-xs font-medium text-stone-800">
                      <input
                        type="checkbox"
                        checked={newsUrgent}
                        onChange={(e) => setNewsUrgent(e.target.checked)}
                        className="h-4 w-4 rounded border-stone-400 text-[#0F5132]"
                      />
                      <span>Mark Urgent</span>
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={newsSubmitting}
                    className="w-full rounded-md bg-[#0F5132] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B3D26] disabled:opacity-60"
                  >
                    {newsSubmitting ? 'Publishing...' : 'Publish to Ticker'}
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-2.5">
                  <h3 className="font-display text-base font-bold text-stone-900">
                    Active &amp; Archived Bulletins ({news.length})
                  </h3>
                  {news.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 rounded-md border border-stone-200 bg-white p-3.5"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                          <span className="font-semibold text-[#0F5132]">{item.wing}</span>
                          <span>·</span>
                          <span className="font-mono tabular-nums">{item.publishedAt}</span>
                          <span>·</span>
                          <span
                            className={`font-semibold ${
                              item.active ? 'text-[#0F5132]' : 'text-stone-400'
                            }`}
                          >
                            {item.active ? 'Live' : 'Paused'}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-stone-900">{item.headline}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleToggleNewsActive(item)}
                          className="rounded border border-stone-300 px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50"
                        >
                          {item.active ? 'Pause' : 'Activate'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteNews(item.id)}
                          aria-label="Delete bulletin"
                          className="rounded border border-stone-200 p-1.5 text-stone-500 hover:text-[#991B1B]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: CIRCULARS */}
            {activeTab === 'circulars' && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <form
                  onSubmit={handleCreateCircular}
                  className="lg:col-span-6 rounded-lg border border-stone-200 bg-[#EDEFEE] p-4 space-y-3"
                >
                  <h3 className="font-display text-base font-bold text-stone-900">
                    Publish Letter / Notification / Circular
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700">Type</label>
                      <select
                        value={circCategory}
                        onChange={(e) => setCircCategory(e.target.value as CircularCategory)}
                        className="mt-1 w-full rounded-md border border-stone-300 bg-white px-2.5 py-2 text-xs"
                      >
                        <option value="Notification">Notification</option>
                        <option value="Official Letter">Official Letter</option>
                        <option value="Circular">Circular</option>
                        <option value="Press Release">Press Release</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700">Wing</label>
                      <select
                        value={circWing}
                        onChange={(e) => setCircWing(e.target.value as OrganizationWing)}
                        className="mt-1 w-full rounded-md border border-stone-300 bg-white px-2.5 py-2 text-xs"
                      >
                        <option value="Sindh Provincial">Sindh Provincial</option>
                        <option value="Pakistan Central">Pakistan Central</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700">
                        Reference No.
                      </label>
                      <input
                        type="text"
                        value={circRefNo}
                        onChange={(e) => setCircRefNo(e.target.value)}
                        placeholder="APCA/SS/SINDH/2026/105"
                        className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700">
                        Issue Date
                      </label>
                      <input
                        type="date"
                        value={circDate}
                        onChange={(e) => setCircDate(e.target.value)}
                        className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 font-mono text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">Issued By</label>
                    <input
                      type="text"
                      value={circIssuedBy}
                      onChange={(e) => setCircIssuedBy(e.target.value)}
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">Subject</label>
                    <input
                      type="text"
                      required
                      value={circSubject}
                      onChange={(e) => setCircSubject(e.target.value)}
                      placeholder="Official subject heading..."
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      Letter / Notification Text
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={circBody}
                      onChange={(e) => setCircBody(e.target.value)}
                      placeholder="Full official notice text..."
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50">
                        <Upload className="h-3.5 w-3.5 text-[#0F5132]" />
                        <span>
                          {uploadingImage
                            ? 'Uploading...'
                            : circAttachments.length > 0
                              ? `Add More Images (${circAttachments.length}/5)`
                              : 'Attach Images (Up to 5 · ImgBB)'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          disabled={uploadingImage || circAttachments.length >= 5}
                          onChange={(e) =>
                            handleUploadMultipleImages(e, circAttachments.length, (uploaded) => {
                              setCircAttachments((prev) =>
                                [...prev, ...uploaded.map((u) => ({ url: u.url, name: u.fileName }))].slice(0, 5)
                              );
                            })
                          }
                          className="sr-only"
                        />
                      </label>
                      <span className="text-[11px] text-stone-500">Multi-select supported</span>
                    </div>

                    {circAttachments.length > 0 && (
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                        {circAttachments.map((att, idx) => (
                          <div
                            key={`${att.url}-${idx}`}
                            className="relative group rounded-md border border-stone-300 bg-white p-1"
                          >
                            <img
                              src={att.url}
                              alt={att.name || `Attachment ${idx + 1}`}
                              className="h-16 w-full rounded object-cover"
                            />
                            <button
                              type="button"
                              aria-label={`Remove attachment ${idx + 1}`}
                              onClick={() =>
                                setCircAttachments((prev) => prev.filter((_, i) => i !== idx))
                              }
                              className="absolute -top-1.5 -right-1.5 rounded-full bg-[#991B1B] p-0.5 text-white shadow hover:bg-red-800"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <button
                    type="submit"
                    disabled={circSubmitting || uploadingImage}
                    className="w-full rounded-md bg-[#0F5132] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B3D26] disabled:opacity-60"
                  >
                    {circSubmitting ? 'Publishing...' : 'Publish Official Document'}
                  </button>
                </form>

                <div className="lg:col-span-6 space-y-2.5">
                  <h3 className="font-display text-base font-bold text-stone-900">
                    Published Documents ({circulars.length})
                  </h3>
                  {circulars.map((docItem) => (
                    <div
                      key={docItem.id}
                      className="flex items-start justify-between gap-3 rounded-md border border-stone-200 bg-white p-3.5"
                    >
                      <div className="space-y-1 min-w-0">
                        <p className="font-mono text-xs text-[#0F5132] truncate">
                          {docItem.category} · {docItem.referenceNo} · {docItem.issueDate}
                        </p>
                        <p className="text-sm font-semibold text-stone-900">{docItem.subject}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteCircular(docItem.id)}
                        aria-label="Delete circular"
                        className="rounded border border-stone-200 p-1.5 text-stone-500 hover:text-[#991B1B] shrink-0"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: BLOGS */}
            {activeTab === 'blogs' && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <form
                  onSubmit={handleCreateBlog}
                  className="lg:col-span-5 rounded-lg border border-stone-200 bg-[#EDEFEE] p-4 space-y-3"
                >
                  <h3 className="font-display text-base font-bold text-stone-900">
                    Publish New Blog Article
                  </h3>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">Title</label>
                    <input
                      type="text"
                      required
                      value={blogTitle}
                      onChange={(e) => setBlogTitle(e.target.value)}
                      placeholder="Article headline..."
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700">Category</label>
                      <input
                        type="text"
                        value={blogCategory}
                        onChange={(e) => setBlogCategory(e.target.value)}
                        className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700">Author</label>
                      <input
                        type="text"
                        value={blogAuthor}
                        onChange={(e) => setBlogAuthor(e.target.value)}
                        className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      Short Excerpt (Optional)
                    </label>
                    <input
                      type="text"
                      value={blogExcerpt}
                      onChange={(e) => setBlogExcerpt(e.target.value)}
                      placeholder="1-line summary shown on blog card..."
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      Article Content
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={blogContent}
                      onChange={(e) => setBlogContent(e.target.value)}
                      placeholder="Write full blog post..."
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50">
                        <Upload className="h-3.5 w-3.5 text-[#0F5132]" />
                        <span>
                          {uploadingImage
                            ? 'Uploading...'
                            : blogImages.length > 0
                              ? `Add More Photos (${blogImages.length}/5)`
                              : 'Upload Photos (Up to 5 · ImgBB)'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          disabled={uploadingImage || blogImages.length >= 5}
                          onChange={(e) =>
                            handleUploadMultipleImages(e, blogImages.length, (uploaded) => {
                              setBlogImages((prev) =>
                                [...prev, ...uploaded.map((u) => u.url)].slice(0, 5)
                              );
                            })
                          }
                          className="sr-only"
                        />
                      </label>
                      <span className="text-[11px] text-stone-500">Multi-select supported</span>
                    </div>

                    {blogImages.length > 0 && (
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                        {blogImages.map((url, idx) => (
                          <div
                            key={`${url}-${idx}`}
                            className="relative rounded-md border border-stone-300 bg-white p-1"
                          >
                            <img
                              src={url}
                              alt={`Blog image ${idx + 1}`}
                              className="h-16 w-full rounded object-cover"
                            />
                            <button
                              type="button"
                              aria-label={`Remove blog photo ${idx + 1}`}
                              onClick={() =>
                                setBlogImages((prev) => prev.filter((_, i) => i !== idx))
                              }
                              className="absolute -top-1.5 -right-1.5 rounded-full bg-[#991B1B] p-0.5 text-white shadow hover:bg-red-800"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <button
                    type="submit"
                    disabled={blogSubmitting || uploadingImage}
                    className="w-full rounded-md bg-[#0F5132] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B3D26] disabled:opacity-60"
                  >
                    {blogSubmitting ? 'Publishing...' : 'Publish Blog'}
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-2.5">
                  <h3 className="font-display text-base font-bold text-stone-900">
                    Published Blogs ({blogs.length})
                  </h3>
                  {blogs.map((post) => (
                    <div
                      key={post.id}
                      className="flex items-start justify-between gap-3 rounded-md border border-stone-200 bg-white p-3.5"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        {post.imageUrl && (
                          <img
                            src={post.imageUrl}
                            alt={post.title}
                            className="h-12 w-16 rounded border border-stone-200 object-cover shrink-0"
                          />
                        )}
                        <div className="space-y-1 min-w-0">
                          <p className="text-xs text-stone-500">
                            <span className="font-semibold text-[#0F5132]">{post.category}</span> ·{' '}
                            {post.publishedAt}
                          </p>
                          <p className="text-sm font-semibold text-stone-900">{post.title}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteBlog(post.id)}
                        aria-label="Delete blog"
                        className="rounded border border-stone-200 p-1.5 text-stone-500 hover:text-[#991B1B] shrink-0"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: EVENTS */}
            {activeTab === 'events' && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <form
                  onSubmit={handleCreateEvent}
                  className="lg:col-span-5 rounded-lg border border-stone-200 bg-[#EDEFEE] p-4 space-y-3"
                >
                  <h3 className="font-display text-base font-bold text-stone-900">
                    Add Upcoming Event
                  </h3>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      Event Title
                    </label>
                    <input
                      type="text"
                      required
                      value={eventTitle}
                      onChange={(e) => setEventTitle(e.target.value)}
                      placeholder="e.g. Sindh Provincial Convention"
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700">Date</label>
                      <input
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700">Time</label>
                      <input
                        type="text"
                        value={eventTime}
                        onChange={(e) => setEventTime(e.target.value)}
                        placeholder="11:00 AM"
                        className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700">Wing</label>
                      <select
                        value={eventWing}
                        onChange={(e) => setEventWing(e.target.value as OrganizationWing)}
                        className="mt-1 w-full rounded-md border border-stone-300 bg-white px-2.5 py-2 text-xs"
                      >
                        <option value="Sindh Provincial">Sindh Provincial</option>
                        <option value="Pakistan Central">Pakistan Central</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700">Location</label>
                      <input
                        type="text"
                        required
                        value={eventLocation}
                        onChange={(e) => setEventLocation(e.target.value)}
                        placeholder="Venue / City"
                        className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={eventDescription}
                      onChange={(e) => setEventDescription(e.target.value)}
                      placeholder="Agenda or details..."
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50">
                        <Upload className="h-3.5 w-3.5 text-[#0F5132]" />
                        <span>
                          {uploadingImage
                            ? 'Uploading...'
                            : eventImages.length > 0
                              ? `Add More Photos (${eventImages.length}/5)`
                              : 'Upload Event Photos (Up to 5 · ImgBB)'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          disabled={uploadingImage || eventImages.length >= 5}
                          onChange={(e) =>
                            handleUploadMultipleImages(e, eventImages.length, (uploaded) => {
                              setEventImages((prev) =>
                                [...prev, ...uploaded.map((u) => u.url)].slice(0, 5)
                              );
                            })
                          }
                          className="sr-only"
                        />
                      </label>
                      <span className="text-[11px] text-stone-500">Multi-select supported</span>
                    </div>

                    {eventImages.length > 0 && (
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                        {eventImages.map((url, idx) => (
                          <div
                            key={`${url}-${idx}`}
                            className="relative rounded-md border border-stone-300 bg-white p-1"
                          >
                            <img
                              src={url}
                              alt={`Event image ${idx + 1}`}
                              className="h-16 w-full rounded object-cover"
                            />
                            <button
                              type="button"
                              aria-label={`Remove event photo ${idx + 1}`}
                              onClick={() =>
                                setEventImages((prev) => prev.filter((_, i) => i !== idx))
                              }
                              className="absolute -top-1.5 -right-1.5 rounded-full bg-[#991B1B] p-0.5 text-white shadow hover:bg-red-800"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <button
                    type="submit"
                    disabled={eventSubmitting || uploadingImage}
                    className="w-full rounded-md bg-[#0F5132] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B3D26] disabled:opacity-60"
                  >
                    {eventSubmitting ? 'Saving...' : 'Publish Event'}
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-2.5">
                  <h3 className="font-display text-base font-bold text-stone-900">
                    Scheduled Events ({events.length})
                  </h3>
                  {events.map((evt) => (
                    <div
                      key={evt.id}
                      className="flex items-start justify-between gap-3 rounded-md border border-stone-200 bg-white p-3.5"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        {evt.imageUrl && (
                          <img
                            src={evt.imageUrl}
                            alt={evt.title}
                            className="h-12 w-16 rounded border border-stone-200 object-cover shrink-0"
                          />
                        )}
                        <div className="space-y-1 min-w-0">
                          <p className="text-xs text-stone-500">
                            <span className="font-semibold text-[#0F5132]">{evt.wing}</span> ·{' '}
                            {evt.date} · {evt.time}
                          </p>
                          <p className="text-sm font-semibold text-stone-900">{evt.title}</p>
                          <p className="text-xs text-stone-600">{evt.location}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteEvent(evt.id)}
                        aria-label="Delete event"
                        className="rounded border border-stone-200 p-1.5 text-stone-500 hover:text-[#991B1B] shrink-0"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 6: SETTINGS */}
            {activeTab === 'settings' && (
              <form
                onSubmit={handleSaveSettings}
                className="mx-auto max-w-2xl rounded-lg border border-stone-200 bg-[#EDEFEE] p-5 space-y-4"
              >
                <h3 className="font-display text-base font-bold text-stone-900">
                  Website Contact &amp; Channel Settings
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      Phone Helpline
                    </label>
                    <input
                      type="text"
                      required
                      value={settingsDraft.phoneHelpline}
                      onChange={(e) =>
                        setSettingsDraft((s) => ({ ...s, phoneHelpline: e.target.value }))
                      }
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      WhatsApp Number
                    </label>
                    <input
                      type="text"
                      required
                      value={settingsDraft.whatsappNumber}
                      onChange={(e) =>
                        setSettingsDraft((s) => ({ ...s, whatsappNumber: e.target.value }))
                      }
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 font-mono text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700">
                    Official Email
                  </label>
                  <input
                    type="email"
                    required
                    value={settingsDraft.officialEmail}
                    onChange={(e) =>
                      setSettingsDraft((s) => ({ ...s, officialEmail: e.target.value }))
                    }
                    className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700">
                    WhatsApp Channel Link
                  </label>
                  <input
                    type="url"
                    required
                    value={settingsDraft.whatsappChannelUrl}
                    onChange={(e) =>
                      setSettingsDraft((s) => ({ ...s, whatsappChannelUrl: e.target.value }))
                    }
                    className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700">
                    Facebook Page Link
                  </label>
                  <input
                    type="url"
                    required
                    value={settingsDraft.facebookPageUrl}
                    onChange={(e) =>
                      setSettingsDraft((s) => ({ ...s, facebookPageUrl: e.target.value }))
                    }
                    className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700">
                    Website Domain
                  </label>
                  <input
                    type="text"
                    required
                    value={settingsDraft.domainName}
                    onChange={(e) =>
                      setSettingsDraft((s) => ({ ...s, domainName: e.target.value }))
                    }
                    className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 font-mono text-xs"
                  />
                </div>

                <button
                  type="submit"
                  disabled={settingsSaving}
                  className="w-full rounded-md bg-[#0F5132] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B3D26] disabled:opacity-60"
                >
                  {settingsSaving ? 'Saving...' : 'Save Website Settings'}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

interface MembershipRowProps {
  member: MembershipApplication;
  onUpdate: (id: string, status: MembershipStatus, membershipNo: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onPrint: () => void;
}

function MembershipRow({ member, onUpdate, onDelete, onPrint }: MembershipRowProps) {
  const [memNo, setMemNo] = useState(member.membershipNo || '');
  const [saving, setSaving] = useState(false);

  const saveStatus = async (status: MembershipStatus) => {
    setSaving(true);
    try {
      await onUpdate(member.id, status, memNo);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-lg border border-stone-200 bg-white p-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          {member.photoDataUrl ? (
            <img
              src={member.photoDataUrl}
              alt={member.name}
              className="h-14 w-12 rounded border border-stone-300 object-cover shrink-0"
            />
          ) : (
            <div className="h-14 w-12 rounded border border-stone-200 bg-stone-50 flex items-center justify-center text-[10px] text-stone-400 shrink-0">
              No Photo
            </div>
          )}
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span className="font-mono font-semibold text-[#0F5132]">
                {member.applicationRef}
              </span>
              <span>·</span>
              <span className="font-mono tabular-nums">{formatCnic(member.cnic)}</span>
              <span>·</span>
              <span
                className={`font-semibold uppercase ${
                  member.status === 'verified'
                    ? 'text-[#0F5132]'
                    : member.status === 'rejected'
                      ? 'text-[#991B1B]'
                      : 'text-amber-700'
                }`}
              >
                {member.status}
              </span>
            </div>
            <p className="font-display text-base font-bold text-stone-900">
              {member.name} — {member.designation}
            </p>
            <p className="text-xs text-stone-600">
              {member.district}, {member.province} · Mobile: {member.mobileWhatsApp}
            </p>
            {member.cnicCopyDataUrl && (
              <a
                href={member.cnicCopyDataUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-semibold text-[#0F5132] hover:underline"
              >
                View Attached CNIC Copy →
              </a>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={memNo}
            onChange={(e) => setMemNo(e.target.value)}
            placeholder="6-digit Mem #"
            maxLength={10}
            className="w-28 rounded border border-stone-300 px-2.5 py-1.5 font-mono text-xs text-stone-900"
          />
          <button
            type="button"
            disabled={saving}
            onClick={() => saveStatus('verified')}
            className="inline-flex items-center gap-1 rounded bg-[#0F5132] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0B3D26] disabled:opacity-60"
          >
            <CheckCircle className="h-3.5 w-3.5" />
            <span>Approve</span>
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => saveStatus('rejected')}
            className="rounded border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-1 rounded border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print</span>
          </button>
          <button
            type="button"
            onClick={() => onDelete(member.id)}
            aria-label="Delete application"
            className="rounded border border-stone-200 p-1.5 text-stone-500 hover:text-[#991B1B]"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  BookOpen,
  Calendar,
  CheckCircle,
  FileText,
  Lock,
  LogOut,
  Megaphone,
  Printer,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import type {
  BlogPost,
  BreakingNewsItem,
  CircularCategory,
  MembershipApplication,
  MembershipStatus,
  OfficialCircular,
  OrganizationEvent,
  OrganizationWing,
} from '../types';
import { compressImageFile, formatCnic } from '../utils/imageCompress';
import { PrintableMembershipSheet } from './PrintableMembershipSheet';

interface OfficeBearerPortalProps {
  open: boolean;
  onClose: () => void;
  news: BreakingNewsItem[];
  circulars: OfficialCircular[];
  blogs: BlogPost[];
  events: OrganizationEvent[];
  onRefreshPublicData: () => Promise<void>;
}

const TOKEN_STORAGE_KEY = 'apca_office_token';

export function OfficeBearerPortal({
  open,
  onClose,
  news,
  circulars,
  blogs,
  events,
  onRefreshPublicData,
}: OfficeBearerPortalProps) {
  const [token, setToken] = useState<string>(() => localStorage.getItem(TOKEN_STORAGE_KEY) || '');
  const [email, setEmail] = useState('apcashahedsaqisindh@gmail.com');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<
    'news' | 'circulars' | 'memberships' | 'blogs' | 'events'
  >('news');
  const [memberships, setMemberships] = useState<MembershipApplication[]>([]);
  const [membersLoading, setMembersLoading] = useState(false);
  const [selectedMemberPrint, setSelectedMemberPrint] =
    useState<MembershipApplication | null>(null);

  // Breaking News form state
  const [newsHeadline, setNewsHeadline] = useState('');
  const [newsSummary, setNewsSummary] = useState('');
  const [newsWing, setNewsWing] = useState<OrganizationWing>('Sindh Provincial');
  const [newsUrgent, setNewsUrgent] = useState(true);
  const [newsSubmitting, setNewsSubmitting] = useState(false);

  // Circular form state
  const [circRefNo, setCircRefNo] = useState('');
  const [circCategory, setCircCategory] = useState<CircularCategory>('Notification');
  const [circWing, setCircWing] = useState<OrganizationWing>('Sindh Provincial');
  const [circDate, setCircDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [circIssuedBy, setCircIssuedBy] = useState(
    'Provincial Secretariat, APCA Shaheed Saaqi Sindh'
  );
  const [circSubject, setCircSubject] = useState('');
  const [circBody, setCircBody] = useState('');
  const [circAttachment, setCircAttachment] = useState<string | undefined>(undefined);
  const [circAttachmentName, setCircAttachmentName] = useState<string | undefined>(undefined);
  const [circSubmitting, setCircSubmitting] = useState(false);

  // Blog form state
  const [blogTitle, setBlogTitle] = useState('');
  const [blogCategory, setBlogCategory] = useState('Organization Update');
  const [blogAuthor, setBlogAuthor] = useState('Provincial Secretariat, APCA Sindh');
  const [blogContent, setBlogContent] = useState('');
  const [blogSubmitting, setBlogSubmitting] = useState(false);

  // Event form state
  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [eventTime, setEventTime] = useState('11:00 AM');
  const [eventLocation, setEventLocation] = useState('');
  const [eventWing, setEventWing] = useState<OrganizationWing>('Sindh Provincial');
  const [eventDescription, setEventDescription] = useState('');
  const [eventSubmitting, setEventSubmitting] = useState(false);

  const [portalFeedback, setPortalFeedback] = useState<string | null>(null);

  const fetchMemberships = async (authToken: string) => {
    setMembersLoading(true);
    try {
      const res = await fetch('/api/memberships', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.status === 401) {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        setToken('');
        return;
      }
      if (res.ok) {
        const list = (await res.json()) as MembershipApplication[];
        setMemberships(list);
      }
    } finally {
      setMembersLoading(false);
    }
  };

  useEffect(() => {
    if (open && token) {
      fetch('/api/admin/verify', {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => {
          if (!res.ok) {
            localStorage.removeItem(TOKEN_STORAGE_KEY);
            setToken('');
          } else {
            fetchMemberships(token);
          }
        })
        .catch(() => {});
    }
  }, [open, token]);

  if (!open) return null;

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Invalid email or password.');
        return;
      }
      localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
      setToken(data.token);
      setPassword('');
      await fetchMemberships(data.token);
    } catch {
      setAuthError('Unable to reach server.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken('');
    setMemberships([]);
    setSelectedMemberPrint(null);
  };

  const handleCreateNews = async (e: FormEvent) => {
    e.preventDefault();
    if (!newsHeadline.trim()) return;
    setNewsSubmitting(true);
    setPortalFeedback(null);
    try {
      const res = await fetch('/api/news', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          headline: newsHeadline,
          summary: newsSummary || newsHeadline,
          wing: newsWing,
          urgent: newsUrgent,
        }),
      });
      if (res.ok) {
        setNewsHeadline('');
        setNewsSummary('');
        setPortalFeedback('Breaking news bulletin published to live ticker.');
        await onRefreshPublicData();
      }
    } finally {
      setNewsSubmitting(false);
    }
  };

  const handleToggleNewsActive = async (item: BreakingNewsItem) => {
    await fetch(`/api/news/${item.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ active: !item.active }),
    });
    await onRefreshPublicData();
  };

  const handleDeleteNews = async (id: string) => {
    await fetch(`/api/news/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    await onRefreshPublicData();
  };

  const handleCircularImage = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressImageFile(file, 1400, 0.84);
    setCircAttachment(compressed);
    setCircAttachmentName(file.name);
  };

  const handleCreateCircular = async (e: FormEvent) => {
    e.preventDefault();
    if (!circSubject.trim() || !circBody.trim()) return;
    setCircSubmitting(true);
    setPortalFeedback(null);
    try {
      const res = await fetch('/api/circulars', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          referenceNo: circRefNo,
          category: circCategory,
          wing: circWing,
          issueDate: circDate,
          issuedBy: circIssuedBy,
          subject: circSubject,
          body: circBody,
          attachmentDataUrl: circAttachment,
          attachmentName: circAttachmentName,
        }),
      });
      if (res.ok) {
        setCircRefNo('');
        setCircSubject('');
        setCircBody('');
        setCircAttachment(undefined);
        setCircAttachmentName(undefined);
        setPortalFeedback('Official document published to Letters & Circulars Board.');
        await onRefreshPublicData();
      }
    } finally {
      setCircSubmitting(false);
    }
  };

  const handleDeleteCircular = async (id: string) => {
    await fetch(`/api/circulars/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    await onRefreshPublicData();
  };

  const handleCreateBlog = async (e: FormEvent) => {
    e.preventDefault();
    if (!blogTitle.trim() || !blogContent.trim()) return;
    setBlogSubmitting(true);
    setPortalFeedback(null);
    try {
      const res = await fetch('/api/blogs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: blogTitle,
          category: blogCategory,
          author: blogAuthor,
          content: blogContent,
        }),
      });
      if (res.ok) {
        setBlogTitle('');
        setBlogContent('');
        setPortalFeedback('Blog article published to home page.');
        await onRefreshPublicData();
      }
    } finally {
      setBlogSubmitting(false);
    }
  };

  const handleDeleteBlog = async (id: string) => {
    await fetch(`/api/blogs/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    await onRefreshPublicData();
  };

  const handleCreateEvent = async (e: FormEvent) => {
    e.preventDefault();
    if (!eventTitle.trim() || !eventLocation.trim()) return;
    setEventSubmitting(true);
    setPortalFeedback(null);
    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: eventTitle,
          date: eventDate,
          time: eventTime,
          location: eventLocation,
          wing: eventWing,
          description: eventDescription || eventTitle,
        }),
      });
      if (res.ok) {
        setEventTitle('');
        setEventLocation('');
        setEventDescription('');
        setPortalFeedback('Event published to home page.');
        await onRefreshPublicData();
      }
    } finally {
      setEventSubmitting(false);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    await fetch(`/api/events/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    await onRefreshPublicData();
  };

  const handleUpdateMembership = async (
    id: string,
    status: MembershipStatus,
    membershipNo: string
  ) => {
    const res = await fetch(`/api/memberships/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status, membershipNo }),
    });
    if (res.ok) {
      setPortalFeedback('Membership record updated.');
      await fetchMemberships(token);
    }
  };

  const handleDeleteMembership = async (id: string) => {
    await fetch(`/api/memberships/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    await fetchMemberships(token);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="office-portal-title"
    >
      <div className="relative my-6 w-full max-w-5xl rounded-lg border border-stone-300 bg-white shadow-2xl">
        {/* Top Modal Header */}
        <div className="no-print flex items-center justify-between border-b border-stone-200 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Lock className="h-4 w-4 text-[#0F5132]" />
            <h2 id="office-portal-title" className="font-display text-lg font-bold text-stone-900">
              Admin
            </h2>
          </div>
          <div className="flex items-center gap-3">
            {token && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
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
          <div className="p-6">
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
        ) : !token ? (
          /* Email + Password Sign-in View */
          <form onSubmit={handleLogin} className="mx-auto max-w-md p-8 sm:p-10 space-y-5">
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl font-bold text-stone-900">
                Admin Login
              </h3>
              <p className="text-sm text-stone-600">
                Sign in with your Admin email and password.
              </p>
            </div>

            {authError && (
              <div className="rounded-md border border-[#991B1B]/40 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-[#991B1B]">
                {authError}
              </div>
            )}

            <div>
              <label
                htmlFor="office-email"
                className="block text-xs font-semibold uppercase tracking-wide text-stone-700"
              >
                Email
              </label>
              <input
                id="office-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="apcashahedsaqisindh@gmail.com"
                className="mt-2 w-full rounded-md border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
              />
            </div>

            <div>
              <label
                htmlFor="office-password"
                className="block text-xs font-semibold uppercase tracking-wide text-stone-700"
              >
                Password
              </label>
              <input
                id="office-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="mt-2 w-full rounded-md border border-stone-300 px-3.5 py-2.5 font-mono text-sm text-stone-900 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
              />
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-md bg-[#0F5132] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3D26] disabled:opacity-60"
            >
              {authLoading ? 'Signing In...' : 'Login'}
            </button>
          </form>
        ) : (
          /* Authenticated Office Bearer Workspace */
          <div className="p-6 space-y-6">
            {portalFeedback && (
              <div className="flex items-center justify-between rounded-md border border-[#0F5132]/30 bg-[#F9FAF8] px-4 py-2.5 text-xs font-semibold text-[#0F5132]">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  {portalFeedback}
                </span>
                <button
                  type="button"
                  onClick={() => setPortalFeedback(null)}
                  className="text-stone-500 hover:text-stone-900"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* Segmented Portal Tabs */}
            <div className="flex flex-wrap items-center gap-1 rounded-lg border border-stone-200 bg-stone-100 p-1 w-fit">
              <button
                type="button"
                onClick={() => setActiveTab('news')}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'news'
                    ? 'bg-white text-[#0F5132] shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Megaphone className="h-3.5 w-3.5" />
                <span>Breaking News ({news.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('circulars')}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'circulars'
                    ? 'bg-white text-[#0F5132] shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Circulars ({circulars.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('memberships')}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'memberships'
                    ? 'bg-white text-[#0F5132] shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Users className="h-3.5 w-3.5" />
                <span>Memberships ({memberships.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('events')}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'events'
                    ? 'bg-white text-[#0F5132] shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Events ({events.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('blogs')}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'blogs'
                    ? 'bg-white text-[#0F5132] shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Blogs ({blogs.length})</span>
              </button>
            </div>

            {/* Tab 1: Breaking News Manager */}
            {activeTab === 'news' && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <form
                  onSubmit={handleCreateNews}
                  className="lg:col-span-5 space-y-4 rounded-lg border border-stone-200 bg-[#F9FAF8] p-5"
                >
                  <h3 className="font-display text-lg font-bold text-stone-900">
                    Publish Breaking News
                  </h3>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      Ticker Headline *
                    </label>
                    <input
                      type="text"
                      required
                      value={newsHeadline}
                      onChange={(e) => setNewsHeadline(e.target.value)}
                      placeholder="Short breaking news headline for ticker..."
                      className="mt-1.5 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      Full Bulletin Details
                    </label>
                    <textarea
                      rows={3}
                      value={newsSummary}
                      onChange={(e) => setNewsSummary(e.target.value)}
                      placeholder="Detailed announcement shown when visitors click the headline..."
                      className="mt-1.5 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700">Wing</label>
                      <select
                        value={newsWing}
                        onChange={(e) => setNewsWing(e.target.value as OrganizationWing)}
                        className="mt-1.5 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                      >
                        <option value="Sindh Provincial">Sindh Provincial</option>
                        <option value="Pakistan Central">Pakistan Central</option>
                      </select>
                    </div>
                    <div className="flex items-end pb-2">
                      <label className="flex items-center gap-2 text-xs font-semibold text-stone-800 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newsUrgent}
                          onChange={(e) => setNewsUrgent(e.target.checked)}
                          className="h-4 w-4 rounded border-stone-400 text-[#0F5132]"
                        />
                        Mark Urgent
                      </label>
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={newsSubmitting}
                    className="w-full rounded-md bg-[#0F5132] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0B3D26]"
                  >
                    {newsSubmitting ? 'Publishing...' : 'Publish to Ticker'}
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  <h3 className="font-display text-lg font-bold text-stone-900">
                    Active &amp; Archived Bulletins
                  </h3>
                  {news.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-4 rounded-lg border border-stone-200 bg-white p-4"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2 text-xs text-stone-500">
                          <span
                            className={`font-semibold ${
                              item.active ? 'text-[#0F5132]' : 'text-stone-400'
                            }`}
                          >
                            {item.active ? 'Live on Ticker' : 'Paused'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{item.publishedAt}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.wing}</span>
                        </div>
                        <p className="text-sm font-semibold text-stone-900">{item.headline}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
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
                          className="rounded p-1.5 text-stone-400 hover:bg-red-50 hover:text-[#991B1B]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 2: Letters, Notifications & Circulars Publisher */}
            {activeTab === 'circulars' && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <form
                  onSubmit={handleCreateCircular}
                  className="lg:col-span-6 space-y-3.5 rounded-lg border border-stone-200 bg-[#F9FAF8] p-5"
                >
                  <h3 className="font-display text-lg font-bold text-stone-900">
                    Post Official Letter / Notification / Circular
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700">
                        Reference No.
                      </label>
                      <input
                        type="text"
                        value={circRefNo}
                        onChange={(e) => setCircRefNo(e.target.value)}
                        placeholder="e.g. APCA/SS/SINDH/2026/110"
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
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700">Type</label>
                      <select
                        value={circCategory}
                        onChange={(e) => setCircCategory(e.target.value as CircularCategory)}
                        className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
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
                        className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                      >
                        <option value="Sindh Provincial">Sindh Provincial</option>
                        <option value="Pakistan Central">Pakistan Central</option>
                      </select>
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
                    <label className="block text-xs font-semibold text-stone-700">Subject *</label>
                    <input
                      type="text"
                      required
                      value={circSubject}
                      onChange={(e) => setCircSubject(e.target.value)}
                      placeholder="Subject of the notification or circular..."
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      Letter / Notification Text *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={circBody}
                      onChange={(e) => setCircBody(e.target.value)}
                      placeholder="Full official text..."
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50">
                      <Upload className="h-3.5 w-3.5 text-[#0F5132]" />
                      <span>
                        {circAttachmentName
                          ? `Attached: ${circAttachmentName}`
                          : 'Attach Scanned Letter Image (Optional)'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleCircularImage}
                        className="sr-only"
                      />
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={circSubmitting}
                    className="w-full rounded-md bg-[#0F5132] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0B3D26]"
                  >
                    {circSubmitting ? 'Publishing...' : 'Publish Official Document'}
                  </button>
                </form>

                <div className="lg:col-span-6 space-y-3">
                  <h3 className="font-display text-lg font-bold text-stone-900">
                    Published Documents
                  </h3>
                  {circulars.map((c) => (
                    <div
                      key={c.id}
                      className="flex items-start justify-between gap-4 rounded-lg border border-stone-200 bg-white p-4"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                          <span className="font-semibold text-[#0F5132]">{c.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{c.referenceNo}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{c.issueDate}</span>
                        </div>
                        <p className="text-sm font-semibold text-stone-900">{c.subject}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteCircular(c.id)}
                        aria-label="Delete circular"
                        className="rounded p-1.5 text-stone-400 hover:bg-red-50 hover:text-[#991B1B] shrink-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: Membership Applications Registry */}
            {activeTab === 'memberships' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-stone-900">
                    Submitted Membership Applications
                  </h3>
                  <button
                    type="button"
                    onClick={() => fetchMemberships(token)}
                    className="text-xs font-semibold text-[#0F5132] hover:underline"
                  >
                    Refresh List
                  </button>
                </div>

                {membersLoading ? (
                  <p className="py-8 text-center text-sm text-stone-500">
                    Loading membership applications...
                  </p>
                ) : memberships.length === 0 ? (
                  <div className="rounded-lg border border-stone-200 bg-[#F9FAF8] p-10 text-center">
                    <Users className="mx-auto h-7 w-7 text-stone-400" />
                    <p className="mt-2 text-sm font-semibold text-stone-900">
                      No membership forms submitted yet
                    </p>
                    <p className="mt-1 text-xs text-stone-600">
                      Submitted applications from the online Membership Form will appear here for
                      verification and Membership No. assignment.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {memberships.map((m) => (
                      <MembershipAdminRow
                        key={m.id}
                        member={m}
                        onUpdate={handleUpdateMembership}
                        onDelete={handleDeleteMembership}
                        onPrint={() => setSelectedMemberPrint(m)}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tab 4: Events Manager */}
            {activeTab === 'events' && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <form
                  onSubmit={handleCreateEvent}
                  className="lg:col-span-5 space-y-3.5 rounded-lg border border-stone-200 bg-[#F9FAF8] p-5"
                >
                  <h3 className="font-display text-lg font-bold text-stone-900">Add New Event</h3>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">Title *</label>
                    <input
                      type="text"
                      required
                      value={eventTitle}
                      onChange={(e) => setEventTitle(e.target.value)}
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm"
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
                        className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">Location *</label>
                    <input
                      type="text"
                      required
                      value={eventLocation}
                      onChange={(e) => setEventLocation(e.target.value)}
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">Wing</label>
                    <select
                      value={eventWing}
                      onChange={(e) => setEventWing(e.target.value as OrganizationWing)}
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs"
                    >
                      <option value="Sindh Provincial">Sindh Provincial</option>
                      <option value="Pakistan Central">Pakistan Central</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={eventDescription}
                      onChange={(e) => setEventDescription(e.target.value)}
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={eventSubmitting}
                    className="w-full rounded-md bg-[#0F5132] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0B3D26]"
                  >
                    {eventSubmitting ? 'Publishing...' : 'Publish Event'}
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  <h3 className="font-display text-lg font-bold text-stone-900">Listed Events</h3>
                  {events.map((ev) => (
                    <div
                      key={ev.id}
                      className="flex items-start justify-between gap-4 rounded-lg border border-stone-200 bg-white p-4"
                    >
                      <div>
                        <p className="font-mono text-xs text-[#0F5132] tabular-nums">
                          {ev.date} · {ev.time} · {ev.wing}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-stone-900">{ev.title}</p>
                        <p className="text-xs text-stone-600">{ev.location}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteEvent(ev.id)}
                        aria-label="Delete event"
                        className="rounded p-1.5 text-stone-400 hover:bg-red-50 hover:text-[#991B1B]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 5: Blogs Manager */}
            {activeTab === 'blogs' && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <form
                  onSubmit={handleCreateBlog}
                  className="lg:col-span-5 space-y-3.5 rounded-lg border border-stone-200 bg-[#F9FAF8] p-5"
                >
                  <h3 className="font-display text-lg font-bold text-stone-900">
                    Publish Blog Article
                  </h3>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">Title *</label>
                    <input
                      type="text"
                      required
                      value={blogTitle}
                      onChange={(e) => setBlogTitle(e.target.value)}
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700">
                        Category
                      </label>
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
                      Article Content *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={blogContent}
                      onChange={(e) => setBlogContent(e.target.value)}
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={blogSubmitting}
                    className="w-full rounded-md bg-[#0F5132] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0B3D26]"
                  >
                    {blogSubmitting ? 'Publishing...' : 'Publish Blog'}
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  <h3 className="font-display text-lg font-bold text-stone-900">
                    Published Articles
                  </h3>
                  {blogs.map((b) => (
                    <div
                      key={b.id}
                      className="flex items-start justify-between gap-4 rounded-lg border border-stone-200 bg-white p-4"
                    >
                      <div>
                        <p className="text-xs text-stone-500">
                          <span className="font-semibold text-[#0F5132]">{b.category}</span> ·{' '}
                          <span className="font-mono tabular-nums">{b.publishedAt}</span>
                        </p>
                        <p className="mt-1 text-sm font-semibold text-stone-900">{b.title}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteBlog(b.id)}
                        aria-label="Delete blog"
                        className="rounded p-1.5 text-stone-400 hover:bg-red-50 hover:text-[#991B1B]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

interface MembershipAdminRowProps {
  member: MembershipApplication;
  onUpdate: (id: string, status: MembershipStatus, membershipNo: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onPrint: () => void;
}

function MembershipAdminRow({
  member,
  onUpdate,
  onDelete,
  onPrint,
}: MembershipAdminRowProps) {
  const [status, setStatus] = useState<MembershipStatus>(member.status);
  const [membershipNo, setMembershipNo] = useState(member.membershipNo);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onUpdate(member.id, status, membershipNo);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-lg border border-stone-200 bg-white p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-600">
            <span className="font-mono font-bold text-[#0F5132] tabular-nums">
              {member.applicationRef}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{formatCnic(member.cnic)}</span>
            <span aria-hidden="true">·</span>
            <span>
              {member.district}, {member.province}
            </span>
          </div>
          <h4 className="font-display text-lg font-bold text-stone-900">
            {member.name}{' '}
            <span className="font-sans text-sm font-normal text-stone-600">
              s/o, d/o {member.fatherNameWithCaste}
            </span>
          </h4>
          <p className="text-xs text-stone-700">
            {member.designation} · {member.departmentAddress}
          </p>
          <p className="font-mono text-xs text-stone-600 tabular-nums">
            Mobile/WhatsApp: {member.mobileWhatsApp}
            {member.email ? ` · ${member.email}` : ''}
            {member.bloodGroup ? ` · Blood: ${member.bloodGroup}` : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <input
            type="text"
            maxLength={6}
            value={membershipNo}
            onChange={(e) => setMembershipNo(e.target.value)}
            placeholder="Mem. No (6)"
            aria-label="Membership Number"
            className="w-28 rounded-md border border-stone-300 px-2.5 py-1.5 font-mono text-xs text-stone-900"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as MembershipStatus)}
            aria-label="Application status"
            className="rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-800"
          >
            <option value="pending">Pending Review</option>
            <option value="verified">Verified</option>
            <option value="rejected">Rejected</option>
          </select>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="rounded-md bg-[#0F5132] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0B3D26]"
          >
            {saving ? 'Saving...' : 'Save'}
          </button>
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-1 rounded-md border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Form</span>
          </button>
          <button
            type="button"
            onClick={() => onDelete(member.id)}
            aria-label="Delete application"
            className="rounded p-1.5 text-stone-400 hover:bg-red-50 hover:text-[#991B1B]"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

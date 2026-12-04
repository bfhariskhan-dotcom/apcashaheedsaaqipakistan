import { useEffect, useState } from 'react';
import {
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Image as ImageIcon,
  MapPin,
  X,
} from 'lucide-react';
import type {
  BlogPost,
  FaqItem,
  OrganizationEvent,
  PageView,
  SiteSettings,
} from '../types';
import { RevealBlock } from './ScrollAndCursorFX';
import { SiteImage } from './SiteImage';
import { SITE_IMAGES } from '../assets/siteImages';

interface CommunitySectionsProps {
  blogs: BlogPost[];
  events: OrganizationEvent[];
  faqs: FaqItem[];
  siteSettings: SiteSettings;
  onNavigatePage: (page: PageView) => void;
}

const EVENT_IMAGES = [
  SITE_IMAGES.eventSindhConvention,
  SITE_IMAGES.eventMembershipDesk,
  SITE_IMAGES.heroSecretariatHall,
];

const BLOG_IMAGES = [
  SITE_IMAGES.blogClericalArchives,
  SITE_IMAGES.heritagePakistanCivic,
  SITE_IMAGES.eventMembershipDesk,
];

const TERMS_SLIDES = [
  {
    clause: '01. Constitutional Compliance',
    title: 'Memorandum & By-Laws Adherence',
    body: "All members joining All Pakistan Clerks Association (APCA) Shaheed Saaqi Pakistan agree to abide by the Association's Memorandum and By-laws under Article 17(1) of the Constitution of Pakistan.",
  },
  {
    clause: '02. Service & CNIC Verification',
    title: 'Truthful Service Particulars',
    body: 'Applicants must provide an accurate 13-digit CNIC, Date of Birth, Date of Appointment, and Posting Department address for official verification.',
  },
  {
    clause: '03. Official Document Authenticity',
    title: 'Authorized Letters & Circulars Only',
    body: 'Only notifications, letters, and circulars bearing valid reference numbers from the Central or Sindh Provincial Secretariat published on apcashaheedsaaqipakistan.com are recognized as official.',
  },
  {
    clause: '04. Membership Number & Office Use',
    title: 'Secretariat Approval & Card Issuance',
    body: 'Online submission assigns a tracking reference. The official 6-digit Membership Number is allocated by the President / Secretary General after verification.',
  },
];

export function CommunitySections({
  blogs,
  events,
  faqs,
  siteSettings,
  onNavigatePage,
}: CommunitySectionsProps) {
  const [activeBlog, setActiveBlog] = useState<BlogPost | null>(null);
  const [activeEvent, setActiveEvent] = useState<OrganizationEvent | null>(null);
  const [termIndex, setTermIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const termsSlides = TERMS_SLIDES.map((s) => ({
    ...s,
    body: s.body.replace('apcashaheedsaaqipakistan.com', siteSettings.domainName),
  }));

  useEffect(() => {
    if (!activeBlog && !activeEvent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveBlog(null);
        setActiveEvent(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeBlog, activeEvent]);

  const prevTerm = () => {
    setTermIndex((prev) => (prev - 1 + termsSlides.length) % termsSlides.length);
  };

  const nextTerm = () => {
    setTermIndex((prev) => (prev + 1) % termsSlides.length);
  };

  const currentSlide = termsSlides[termIndex];

  return (
    <>
      {/* Events Section */}
      <section id="events" className="no-print border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-9 sm:px-6 sm:py-14">
          <RevealBlock>
            <div className="max-w-2xl space-y-1.5">
              <p className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#0F5132] uppercase">
                Conventions &amp; Programs
              </p>
              <h2
                className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                Upcoming Organization Events
              </h2>
              <p className="hidden sm:block text-sm leading-relaxed text-stone-600">
                Provincial Executive Council sessions, district membership camps, and coordination
                conferences across Sindh and Pakistan.
              </p>
            </div>
          </RevealBlock>

          {events.length === 0 ? (
            <div className="mt-6 rounded-lg border border-stone-200 bg-[#F9FAF8] p-8 text-center text-sm text-stone-600">
              No upcoming events scheduled yet.
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
            {events.map((evt, idx) => {
              const eventGallery =
                evt.imageUrls && evt.imageUrls.length > 0
                  ? evt.imageUrls
                  : evt.imageUrl
                    ? [evt.imageUrl]
                    : [];
              const coverSrc = eventGallery[0] || EVENT_IMAGES[idx % EVENT_IMAGES.length];
              return (
                <article
                  key={evt.id}
                  className="flex flex-col justify-between overflow-hidden rounded-lg border border-stone-200 bg-[#F9FAF8] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm min-w-0"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveEvent(evt)}
                      className="relative block aspect-[4/3] w-full overflow-hidden border-b border-stone-200 bg-stone-100 cursor-pointer"
                    >
                      <SiteImage
                        src={coverSrc}
                        alt={evt.title}
                        fallbackTitle={evt.wing}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                      />
                      {eventGallery.length > 1 && (
                        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-black/70 px-2 py-0.5 text-[11px] font-semibold text-white">
                          <ImageIcon className="h-3 w-3" />
                          <span>{eventGallery.length} Photos</span>
                        </span>
                      )}
                    </button>
                    <div className="p-4 sm:p-6">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs text-stone-500">
                        <span className="font-semibold text-[#0F5132]">{evt.wing}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{evt.date}</span>
                      </div>
                      <h3 className="mt-2 font-display text-base sm:text-lg font-bold leading-snug text-stone-900">
                        <button
                          type="button"
                          onClick={() => setActiveEvent(evt)}
                          className="text-left hover:text-[#0F5132] transition-colors cursor-pointer"
                        >
                          {evt.title}
                        </button>
                      </h3>
                      <p className="mt-2 line-clamp-2 sm:line-clamp-3 text-xs sm:text-sm leading-relaxed text-stone-600">
                        {evt.description}
                      </p>
                    </div>
                  </div>

                  <div className="mx-4 sm:mx-6 mb-4 sm:mb-6 space-y-2 border-t border-stone-200 pt-3 text-[11px] sm:text-xs text-stone-700">
                    <p className="flex items-center gap-1.5 font-mono tabular-nums">
                      <Calendar className="h-3.5 w-3.5 text-[#0F5132] shrink-0" />
                      <span>{evt.date}</span>
                      <Clock className="ml-1.5 h-3.5 w-3.5 text-[#0F5132] shrink-0" />
                      <span>{evt.time}</span>
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      <p className="flex items-start gap-1.5 min-w-0">
                        <MapPin className="h-3.5 w-3.5 text-[#0F5132] shrink-0 mt-0.5" />
                        <span className="truncate">{evt.location}</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveEvent(evt)}
                        className="rounded border border-[#0F5132]/30 bg-white px-2.5 py-1 text-xs font-semibold text-[#0F5132] hover:bg-[#0F5132] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
            </div>
          )}
        </div>
      </section>

      {/* Blogs & Articles Section */}
      <section id="blogs" className="no-print border-b border-stone-200 bg-[#F9FAF8]">
        <div className="mx-auto max-w-[1200px] px-4 py-9 sm:px-6 sm:py-14">
          <RevealBlock>
            <div className="max-w-2xl space-y-1.5">
              <p className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#0F5132] uppercase">
                Editorial Briefings
              </p>
              <h2
                className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                APCA Blogs &amp; Perspectives
              </h2>
              <p className="hidden sm:block text-sm leading-relaxed text-stone-600">
                Insights on clerical service rules, constitutional history, and provincial welfare
                initiatives.
              </p>
            </div>
          </RevealBlock>

          {blogs.length === 0 ? (
            <div className="mt-6 rounded-lg border border-stone-200 bg-white p-8 text-center text-sm text-stone-600">
              No blog articles published yet.
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
            {blogs.map((post, idx) => {
              const blogGallery =
                post.imageUrls && post.imageUrls.length > 0
                  ? post.imageUrls
                  : post.imageUrl
                    ? [post.imageUrl]
                    : [];
              const coverSrc = blogGallery[0] || BLOG_IMAGES[idx % BLOG_IMAGES.length];
              return (
                <article
                  key={post.id}
                  className="flex flex-col justify-between overflow-hidden rounded-lg border border-stone-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm min-w-0"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveBlog(post)}
                      className="relative block aspect-[4/3] w-full overflow-hidden border-b border-stone-200 bg-stone-100 cursor-pointer"
                    >
                      <SiteImage
                        src={coverSrc}
                        alt={post.title}
                        fallbackTitle={post.category}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                      />
                      {blogGallery.length > 1 && (
                        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-black/70 px-2 py-0.5 text-[11px] font-semibold text-white">
                          <ImageIcon className="h-3 w-3" />
                          <span>{blogGallery.length} Photos</span>
                        </span>
                      )}
                    </button>
                    <div className="p-4 sm:p-6">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs text-stone-500">
                        <span className="font-semibold text-[#0F5132]">{post.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{post.publishedAt}</span>
                      </div>
                      <h3 className="mt-2 font-display text-base sm:text-lg font-bold leading-snug text-stone-900">
                        <button
                          type="button"
                          onClick={() => setActiveBlog(post)}
                          className="text-left hover:text-[#0F5132] transition-colors cursor-pointer"
                        >
                          {post.title}
                        </button>
                      </h3>
                      <p className="mt-2 line-clamp-2 sm:line-clamp-3 text-xs sm:text-sm leading-relaxed text-stone-600">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="mx-4 sm:mx-6 mb-4 sm:mb-6 flex items-center justify-between border-t border-stone-100 pt-3">
                    <span className="truncate pr-3 text-[11px] sm:text-xs text-stone-500">
                      {post.author}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveBlog(post)}
                      className="rounded border border-[#0F5132]/30 bg-[#F9FAF8] px-2.5 py-1 text-xs font-semibold text-[#0F5132] hover:bg-[#0F5132] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Read Article
                    </button>
                  </div>
                </article>
              );
            })}
            </div>
          )}
        </div>
      </section>

      {/* Terms & Conditions Carousel + FAQs */}
      <section id="faqs" className="no-print border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-9 sm:px-6 sm:py-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left: Terms & Conditions Interactive Carousel */}
            <RevealBlock className="lg:col-span-5 space-y-3 min-w-0">
              <div className="space-y-1">
                <p className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#0F5132] uppercase">
                  Governance &amp; By-Laws
                </p>
                <h2 className="font-display text-xl font-bold text-stone-900 sm:text-3xl">
                  Terms &amp; Conditions
                </h2>
              </div>

              <div className="rounded-lg border border-stone-200 bg-[#F9FAF8] p-4 sm:p-6">
                <div className="flex items-center justify-between text-[11px] sm:text-xs text-stone-500">
                  <span className="font-mono font-semibold text-[#0F5132]">
                    {currentSlide.clause}
                  </span>
                  <span className="font-mono tabular-nums">
                    {termIndex + 1} / {TERMS_SLIDES.length}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-lg sm:text-xl font-bold text-stone-900">
                  {currentSlide.title}
                </h3>
                <p className="mt-2 min-h-20 text-xs sm:text-sm leading-relaxed text-stone-700">
                  {currentSlide.body}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-stone-200 pt-3.5">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={prevTerm}
                      aria-label="Previous term"
                      className="rounded-md border border-stone-300 bg-white p-2 text-stone-700 hover:bg-stone-50"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextTerm}
                      aria-label="Next term"
                      className="rounded-md border border-stone-300 bg-white p-2 text-stone-700 hover:bg-stone-50"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigatePage('terms')}
                    className="text-xs font-semibold text-[#0F5132] hover:underline underline-offset-4"
                  >
                    Full Terms
                  </button>
                </div>
              </div>
            </RevealBlock>

            {/* Right: FAQs Accordion */}
            <RevealBlock delay={0.05} className="lg:col-span-7 space-y-3 min-w-0">
              <div className="space-y-1">
                <p className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#0F5132] uppercase">
                  Member Helpdesk
                </p>
                <h2 className="font-display text-xl font-bold text-stone-900 sm:text-3xl">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="divide-y divide-stone-200 rounded-lg border border-stone-200 bg-white">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 sm:px-5 sm:py-4 text-left hover:bg-stone-50 transition-colors"
                      >
                        <span className="text-xs sm:text-sm font-semibold text-stone-900">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-stone-500 transition-transform ${
                            isOpen ? 'rotate-180 text-[#0F5132]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-3.5 sm:px-5 sm:pb-4 text-xs sm:text-sm leading-relaxed text-stone-600">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Mobile-Responsive Blog Reader Modal */}
      {activeBlog && (() => {
        const blogPhotos =
          activeBlog.imageUrls && activeBlog.imageUrls.length > 0
            ? activeBlog.imageUrls
            : activeBlog.imageUrl
              ? [activeBlog.imageUrl]
              : [];
        return (
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveBlog(null);
            }}
            className="no-print fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-[2px] p-0 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-modal-title"
          >
            <div className="flex w-full max-w-2xl max-h-[92dvh] sm:max-h-[90dvh] flex-col overflow-hidden rounded-t-2xl sm:rounded-xl border border-stone-300 bg-white shadow-2xl">
              {/* Pinned Top Header */}
              <div className="shrink-0 flex items-center justify-between gap-3 border-b border-stone-200 bg-white px-4 py-3 sm:px-6">
                <div className="flex items-center gap-2 text-xs text-stone-500 min-w-0">
                  <span className="font-semibold text-[#0F5132] truncate">
                    {activeBlog.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums shrink-0">
                    {activeBlog.publishedAt}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveBlog(null)}
                  aria-label="Close article"
                  className="inline-flex items-center gap-1 rounded-md border border-stone-300 bg-stone-100 px-2.5 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-200 shrink-0"
                >
                  <X className="h-4 w-4" />
                  <span>Close</span>
                </button>
              </div>

              {/* Scrollable Article Content */}
              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-7 space-y-4">
                <div>
                  <h3
                    id="blog-modal-title"
                    className="font-display text-lg sm:text-2xl font-bold leading-snug text-stone-900 break-words"
                  >
                    {activeBlog.title}
                  </h3>
                  <p className="mt-1 text-xs text-stone-500">By {activeBlog.author}</p>
                </div>

                {blogPhotos.length > 0 && (
                  <div className="space-y-3">
                    {blogPhotos.map((imgUrl, idx) => (
                      <div
                        key={`${imgUrl}-${idx}`}
                        className="overflow-hidden rounded-lg border border-stone-200 bg-stone-50"
                      >
                        <img
                          src={imgUrl}
                          alt={`${activeBlog.title} (${idx + 1})`}
                          className="max-h-[360px] w-full object-contain bg-white"
                        />
                        {blogPhotos.length > 1 && (
                          <div className="flex items-center justify-between border-t border-stone-200 px-3 py-1.5 text-[11px] text-stone-500">
                            <span>
                              Photo {idx + 1} of {blogPhotos.length}
                            </span>
                            <a
                              href={imgUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-semibold text-[#0F5132] hover:underline"
                            >
                              <span>Full View</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <div className="whitespace-pre-wrap break-words text-xs sm:text-base leading-relaxed text-stone-700">
                  {activeBlog.content}
                </div>
              </div>

              {/* Pinned Bottom Close Bar */}
              <div className="shrink-0 flex justify-end border-t border-stone-200 bg-stone-50 px-4 py-2.5 sm:px-6">
                <button
                  type="button"
                  onClick={() => setActiveBlog(null)}
                  className="rounded-md bg-[#0F5132] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0B3D26]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Mobile-Responsive Event Details Modal */}
      {activeEvent && (() => {
        const eventPhotos =
          activeEvent.imageUrls && activeEvent.imageUrls.length > 0
            ? activeEvent.imageUrls
            : activeEvent.imageUrl
              ? [activeEvent.imageUrl]
              : [];
        return (
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveEvent(null);
            }}
            className="no-print fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-[2px] p-0 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-modal-title"
          >
            <div className="flex w-full max-w-2xl max-h-[92dvh] sm:max-h-[90dvh] flex-col overflow-hidden rounded-t-2xl sm:rounded-xl border border-stone-300 bg-white shadow-2xl">
              {/* Pinned Top Header */}
              <div className="shrink-0 flex items-center justify-between gap-3 border-b border-stone-200 bg-white px-4 py-3 sm:px-6">
                <div className="flex items-center gap-2 text-xs text-stone-500 min-w-0">
                  <span className="font-semibold text-[#0F5132] truncate">
                    {activeEvent.wing}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums shrink-0">{activeEvent.date}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveEvent(null)}
                  aria-label="Close event details"
                  className="inline-flex items-center gap-1 rounded-md border border-stone-300 bg-stone-100 px-2.5 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-200 shrink-0"
                >
                  <X className="h-4 w-4" />
                  <span>Close</span>
                </button>
              </div>

              {/* Scrollable Event Content */}
              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-7 space-y-4">
                <div>
                  <h3
                    id="event-modal-title"
                    className="font-display text-lg sm:text-2xl font-bold leading-snug text-stone-900 break-words"
                  >
                    {activeEvent.title}
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-3 text-xs text-stone-700">
                    <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                      <Calendar className="h-3.5 w-3.5 text-[#0F5132]" />
                      {activeEvent.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                      <Clock className="h-3.5 w-3.5 text-[#0F5132]" />
                      {activeEvent.time}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#0F5132]" />
                      {activeEvent.location}
                    </span>
                  </div>
                </div>

                {eventPhotos.length > 0 && (
                  <div className="space-y-3">
                    {eventPhotos.map((imgUrl, idx) => (
                      <div
                        key={`${imgUrl}-${idx}`}
                        className="overflow-hidden rounded-lg border border-stone-200 bg-stone-50"
                      >
                        <img
                          src={imgUrl}
                          alt={`${activeEvent.title} (${idx + 1})`}
                          className="max-h-[360px] w-full object-contain bg-white"
                        />
                        {eventPhotos.length > 1 && (
                          <div className="flex items-center justify-between border-t border-stone-200 px-3 py-1.5 text-[11px] text-stone-500">
                            <span>
                              Photo {idx + 1} of {eventPhotos.length}
                            </span>
                            <a
                              href={imgUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-semibold text-[#0F5132] hover:underline"
                            >
                              <span>Full View</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <div className="whitespace-pre-wrap break-words text-xs sm:text-base leading-relaxed text-stone-700">
                  {activeEvent.description}
                </div>
              </div>

              {/* Pinned Bottom Close Bar */}
              <div className="shrink-0 flex justify-end border-t border-stone-200 bg-stone-50 px-4 py-2.5 sm:px-6">
                <button
                  type="button"
                  onClick={() => setActiveEvent(null)}
                  className="rounded-md bg-[#0F5132] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0B3D26]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </>
  );
}

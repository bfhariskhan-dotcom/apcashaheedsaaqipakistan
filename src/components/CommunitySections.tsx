import { useState } from 'react';
import {
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  X,
} from 'lucide-react';
import type { BlogPost, OrganizationEvent, PageView } from '../types';
import { RevealBlock } from './ScrollAndCursorFX';
import { SiteImage } from './SiteImage';
import { SITE_IMAGES } from '../assets/siteImages';

interface CommunitySectionsProps {
  blogs: BlogPost[];
  events: OrganizationEvent[];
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

const FAQ_ITEMS = [
  {
    q: 'How do I complete the Membership Form online?',
    a: 'Enter your CNIC, District, Province, and columns 01–11 in the Membership Form section, accept the declaration, and click Save on Website or Send on WhatsApp.',
  },
  {
    q: 'Who can join APCA Shaheed Saaqi?',
    a: 'Serving government clerical and ministerial staff (Junior Clerks, Senior Clerks, Assistants, and allied cadres) across Sindh and Pakistan are eligible.',
  },
  {
    q: 'How do I get my Membership Number?',
    a: 'After submission you receive an Application Ref (e.g. APCA-2026-0001). Admin verifies your CNIC and issues your 6-digit Membership Number.',
  },
  {
    q: 'How can I contact the Secretariat?',
    a: 'Use the WhatsApp button, call 03313401806, join our WhatsApp Channel, or email apcashahedsaqisindh@gmail.com.',
  },
];

export function CommunitySections({
  blogs,
  events,
  onNavigatePage,
}: CommunitySectionsProps) {
  const [activeBlog, setActiveBlog] = useState<BlogPost | null>(null);
  const [termIndex, setTermIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const prevTerm = () => {
    setTermIndex((prev) => (prev - 1 + TERMS_SLIDES.length) % TERMS_SLIDES.length);
  };

  const nextTerm = () => {
    setTermIndex((prev) => (prev + 1) % TERMS_SLIDES.length);
  };

  const currentSlide = TERMS_SLIDES[termIndex];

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

          <div className="mt-6 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
            {events.map((evt, idx) => (
              <article
                key={evt.id}
                className="flex flex-col justify-between overflow-hidden rounded-lg border border-stone-200 bg-[#F9FAF8] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm min-w-0"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-stone-200 bg-stone-100">
                    <SiteImage
                      src={EVENT_IMAGES[idx % EVENT_IMAGES.length]}
                      alt={evt.title}
                      fallbackTitle={evt.wing}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4 sm:p-6">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs text-stone-500">
                      <span className="font-semibold text-[#0F5132]">{evt.wing}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{evt.date}</span>
                    </div>
                    <h3 className="mt-2 font-display text-base sm:text-lg font-bold leading-snug text-stone-900">
                      {evt.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 sm:line-clamp-none text-xs sm:text-sm leading-relaxed text-stone-600">
                      {evt.description}
                    </p>
                  </div>
                </div>

                <div className="mx-4 sm:mx-6 mb-4 sm:mb-6 space-y-1 border-t border-stone-200 pt-3 text-[11px] sm:text-xs text-stone-700">
                  <p className="flex items-center gap-1.5 font-mono tabular-nums">
                    <Calendar className="h-3.5 w-3.5 text-[#0F5132] shrink-0" />
                    <span>{evt.date}</span>
                    <Clock className="ml-1.5 h-3.5 w-3.5 text-[#0F5132] shrink-0" />
                    <span>{evt.time}</span>
                  </p>
                  <p className="flex items-start gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#0F5132] shrink-0 mt-0.5" />
                    <span>{evt.location}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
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

          <div className="mt-6 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
            {blogs.map((post, idx) => (
              <article
                key={post.id}
                className="flex flex-col justify-between overflow-hidden rounded-lg border border-stone-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm min-w-0"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-stone-200 bg-stone-100">
                    <SiteImage
                      src={BLOG_IMAGES[idx % BLOG_IMAGES.length]}
                      alt={post.title}
                      fallbackTitle={post.category}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4 sm:p-6">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs text-stone-500">
                      <span className="font-semibold text-[#0F5132]">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{post.publishedAt}</span>
                    </div>
                    <h3 className="mt-2 font-display text-base sm:text-lg font-bold leading-snug text-stone-900">
                      {post.title}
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
                    className="text-xs font-semibold text-[#0F5132] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Read Article
                  </button>
                </div>
              </article>
            ))}
          </div>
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
                {FAQ_ITEMS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.q}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 sm:px-5 sm:py-4 text-left hover:bg-stone-50 transition-colors"
                      >
                        <span className="text-xs sm:text-sm font-semibold text-stone-900">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-stone-500 transition-transform ${
                            isOpen ? 'rotate-180 text-[#0F5132]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-3.5 sm:px-5 sm:pb-4 text-xs sm:text-sm leading-relaxed text-stone-600">
                          {faq.a}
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

      {/* Blog Reader Modal */}
      {activeBlog && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
        >
          <div className="my-4 w-full max-w-2xl rounded-lg border border-stone-300 bg-white p-5 shadow-xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                  <span className="font-semibold text-[#0F5132]">{activeBlog.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeBlog.publishedAt}</span>
                </div>
                <h3
                  id="blog-modal-title"
                  className="mt-2 font-display text-xl sm:text-2xl font-bold text-stone-900"
                >
                  {activeBlog.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveBlog(null)}
                aria-label="Close article"
                className="rounded-md p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-900 shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 whitespace-pre-wrap text-xs sm:text-base leading-relaxed text-stone-700">
              {activeBlog.content}
            </div>

            <div className="mt-6 flex justify-end border-t border-stone-200 pt-4">
              <button
                type="button"
                onClick={() => setActiveBlog(null)}
                className="rounded-md bg-[#0F5132] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B3D26]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

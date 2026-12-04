import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, FileText, Image as ImageIcon, Printer, Search, X } from 'lucide-react';
import type { CircularCategory, OfficialCircular } from '../types';
import { ApcaEmblem } from './ApcaEmblem';
import { RevealBlock } from './ScrollAndCursorFX';

interface CircularsBoardProps {
  circulars: OfficialCircular[];
  loading: boolean;
}

const CATEGORIES: Array<'All' | CircularCategory> = [
  'All',
  'Notification',
  'Official Letter',
  'Circular',
  'Press Release',
];

function getCircularImages(item: OfficialCircular): string[] {
  if (item.attachmentUrls && item.attachmentUrls.length > 0) {
    return item.attachmentUrls;
  }
  return item.attachmentDataUrl ? [item.attachmentDataUrl] : [];
}

export function CircularsBoard({ circulars, loading }: CircularsBoardProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CircularCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCircular, setActiveCircular] = useState<OfficialCircular | null>(null);

  useEffect(() => {
    if (!activeCircular) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCircular(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCircular]);

  const filteredCirculars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return circulars.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.subject.toLowerCase().includes(q) ||
        item.referenceNo.toLowerCase().includes(q) ||
        item.body.toLowerCase().includes(q) ||
        item.issuedBy.toLowerCase().includes(q)
      );
    });
  }, [circulars, selectedCategory, searchQuery]);

  const handlePrintCircular = () => {
    window.print();
  };

  const activeAttachments = activeCircular ? getCircularImages(activeCircular) : [];

  return (
    <section id="circulars" className="border-b border-stone-200 bg-[#F9FAF8]">
      <div className="no-print mx-auto max-w-[1200px] px-4 py-9 sm:px-6 sm:py-14">
        <RevealBlock>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-1.5">
              <p className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#0F5132] uppercase">
                Official Registry
              </p>
              <h2
                className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                Letters, Notifications &amp; Circulars
              </h2>
              <p className="hidden sm:block text-sm leading-relaxed text-stone-600">
                Read official notifications, letters, and provincial circulars issued by APCA
                Shaheed Saaqi.
              </p>
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ref no. or subject..."
                aria-label="Search circulars and notifications"
                className="w-full rounded-md border border-stone-300 bg-white py-2 pl-9 pr-3 text-xs sm:text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
              />
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div
            className="mt-5 sm:mt-7 flex flex-wrap items-center gap-1 rounded-lg border border-stone-200 bg-stone-100 p-1 w-fit max-w-full"
            role="tablist"
            aria-label="Filter circulars by type"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-md px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#0F5132] shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Circulars List */}
        {loading ? (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="h-44 rounded-lg border border-stone-200 bg-white p-5"
              >
                <div className="h-3 w-28 bg-stone-200 rounded" />
                <div className="mt-4 h-5 w-4/5 bg-stone-200 rounded" />
                <div className="mt-3 h-3 w-full bg-stone-100 rounded" />
              </div>
            ))}
          </div>
        ) : filteredCirculars.length === 0 ? (
          <div className="mt-6 rounded-lg border border-stone-200 bg-white p-8 text-center">
            <FileText className="mx-auto h-7 w-7 text-stone-400" />
            <p className="mt-2.5 text-sm font-semibold text-stone-900">
              {circulars.length === 0
                ? 'No official letters or circulars published yet'
                : 'No matching notifications or circulars found'}
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredCirculars.map((item) => {
              const images = getCircularImages(item);
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-lg border border-stone-200 bg-white p-4 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F5132]/40 hover:shadow-sm min-w-0"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs text-stone-500">
                      <span className="font-semibold text-[#0F5132]">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.issueDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.wing}</span>
                    </div>

                    <h3 className="mt-2 font-display text-base sm:text-lg font-bold leading-snug text-stone-900">
                      <button
                        type="button"
                        onClick={() => setActiveCircular(item)}
                        className="text-left hover:text-[#0F5132] transition-colors cursor-pointer"
                      >
                        {item.subject}
                      </button>
                    </h3>

                    <p className="mt-1.5 font-mono text-[11px] sm:text-xs text-stone-600 tabular-nums truncate">
                      Ref: {item.referenceNo}
                    </p>

                    <p className="mt-2 line-clamp-2 sm:line-clamp-3 text-xs sm:text-sm leading-relaxed text-stone-600">
                      {item.body}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-stone-100 pt-3">
                    <span className="truncate text-[11px] sm:text-xs text-stone-500 pr-2">
                      {item.issuedBy}
                    </span>
                    <div className="flex items-center gap-2.5 shrink-0">
                      {images.length > 0 && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-stone-500">
                          <ImageIcon className="h-3 w-3 text-[#0F5132]" />
                          <span>{images.length}</span>
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveCircular(item)}
                        className="rounded border border-[#0F5132]/30 bg-[#F9FAF8] px-2.5 py-1 text-xs font-semibold text-[#0F5132] hover:bg-[#0F5132] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Read Letter
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Mobile-Responsive Official Letter / Circular Reader Modal */}
      {activeCircular && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveCircular(null);
          }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-[2px] p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="circular-modal-title"
        >
          <div className="print-only-sheet relative flex w-full max-w-3xl max-h-[92dvh] sm:max-h-[90dvh] flex-col overflow-hidden rounded-t-2xl sm:rounded-xl border border-stone-300 bg-white shadow-2xl">
            {/* Pinned Sticky Top Header */}
            <div className="no-print shrink-0 flex items-center justify-between gap-2 border-b border-stone-200 bg-white px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2 text-xs font-medium text-stone-600 min-w-0">
                <span className="font-semibold text-[#0F5132] shrink-0">
                  {activeCircular.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums truncate">
                  {activeCircular.referenceNo}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrintCircular}
                  className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Print</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCircular(null)}
                  aria-label="Close letter view"
                  className="inline-flex items-center gap-1 rounded-md border border-stone-300 bg-stone-100 px-2.5 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-200"
                >
                  <X className="h-4 w-4" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            {/* Internally Scrollable Letter Body */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-8">
              <div className="flex flex-col items-center border-b-2 border-[#0F5132] pb-3 sm:pb-4 text-center">
                <ApcaEmblem size="sm" />
                <h3 className="mt-2.5 font-display text-base font-bold tracking-tight text-[#0F5132] sm:text-xl">
                  ALL PAKISTAN CLERKS ASSOCIATION (APCA)
                </h3>
                <p className="font-display text-xs font-bold text-[#991B1B] sm:text-sm">
                  SHAHEED SAAQI PAKISTAN · SINDH PROVINCIAL SECRETARIAT
                </p>
                <p className="mt-1 max-w-xl text-[10px] sm:text-[11px] text-stone-600 leading-snug">
                  Recognized by the Government of Pakistan, Cabinet Secretariat Establishment
                  Division, vide Letter No. 17/7/75-F-I dated 09-04-1974 under Article 17 (1)
                </p>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-700">
                <p className="font-mono font-semibold tabular-nums">
                  Ref. No: {activeCircular.referenceNo}
                </p>
                <p className="font-mono font-semibold tabular-nums">
                  Dated: {activeCircular.issueDate}
                </p>
              </div>

              <div className="mt-3.5 border-b border-stone-200 pb-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-500">
                  {activeCircular.category} · {activeCircular.wing}
                </p>
                <h4
                  id="circular-modal-title"
                  className="mt-1 font-display text-base sm:text-xl font-bold text-stone-900 break-words"
                >
                  Subject: {activeCircular.subject}
                </h4>
              </div>

              <div className="mt-4 whitespace-pre-wrap break-words text-xs sm:text-sm leading-relaxed text-stone-800">
                {activeCircular.body}
              </div>

              {activeAttachments.length > 0 && (
                <div className="mt-5 space-y-3 rounded-lg border border-stone-200 bg-stone-50 p-3 sm:p-4">
                  <p className="text-xs font-semibold text-stone-700">
                    Attached Images ({activeAttachments.length})
                  </p>
                  <div className="space-y-3">
                    {activeAttachments.map((imgUrl, idx) => (
                      <div
                        key={`${imgUrl}-${idx}`}
                        className="overflow-hidden rounded-md border border-stone-200 bg-white"
                      >
                        <div className="no-print flex items-center justify-between border-b border-stone-100 px-3 py-1.5 text-[11px] text-stone-500">
                          <span>
                            Page / Photo {idx + 1} of {activeAttachments.length}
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
                        <img
                          src={imgUrl}
                          alt={`${activeCircular.subject} (${idx + 1})`}
                          className="max-h-[420px] w-full object-contain bg-white p-1"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-end justify-between gap-2 border-t border-stone-200 pt-4 text-xs text-stone-700">
                <div>
                  <p className="font-semibold text-stone-900">{activeCircular.issuedBy}</p>
                  <p className="mt-0.5 text-stone-500">
                    apcashaheedsaaqipakistan.com · 0331-3401806
                  </p>
                </div>
                <p className="font-semibold text-stone-900">President / Secretary General</p>
              </div>
            </div>

            {/* Pinned Sticky Bottom Bar */}
            <div className="no-print shrink-0 flex items-center justify-between gap-2 border-t border-stone-200 bg-stone-50 px-4 py-2.5 sm:px-6">
              <button
                type="button"
                onClick={handlePrintCircular}
                className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-100"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveCircular(null)}
                className="rounded-md bg-[#0F5132] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0B3D26]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

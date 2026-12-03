import { useMemo, useState } from 'react';
import { FileText, Printer, Search, X } from 'lucide-react';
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

export function CircularsBoard({ circulars, loading }: CircularsBoardProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CircularCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCircular, setActiveCircular] = useState<OfficialCircular | null>(null);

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
            {filteredCirculars.map((item) => (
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
                    {item.subject}
                  </h3>

                  <p className="mt-1.5 font-mono text-[11px] sm:text-xs text-stone-600 tabular-nums truncate">
                    Ref: {item.referenceNo}
                  </p>

                  <p className="mt-2 line-clamp-2 sm:line-clamp-3 text-xs sm:text-sm leading-relaxed text-stone-600">
                    {item.body}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3">
                  <span className="truncate text-[11px] sm:text-xs text-stone-500 pr-3">
                    {item.issuedBy}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveCircular(item)}
                    className="text-xs font-semibold text-[#0F5132] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Read Letter
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Official Letter / Circular Reader Modal */}
      {activeCircular && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="circular-modal-title"
        >
          <div className="print-only-sheet relative my-4 w-full max-w-3xl rounded-lg border border-stone-300 bg-white shadow-xl">
            <div className="no-print flex items-center justify-between border-b border-stone-200 px-4 py-3 sm:px-6 sm:py-4">
              <div className="flex items-center gap-2 text-xs font-medium text-stone-600 min-w-0">
                <span className="font-semibold text-[#0F5132]">{activeCircular.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums truncate">{activeCircular.referenceNo}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrintCircular}
                  className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCircular(null)}
                  aria-label="Close letter view"
                  className="rounded-md p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-10">
              <div className="flex flex-col items-center border-b-2 border-[#0F5132] pb-4 text-center">
                <ApcaEmblem size="md" />
                <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-[#0F5132] sm:text-2xl">
                  ALL PAKISTAN CLERKS ASSOCIATION (APCA)
                </h3>
                <p className="font-display text-xs font-bold text-[#991B1B] sm:text-base">
                  SHAHEED SAAQI PAKISTAN · SINDH PROVINCIAL SECRETARIAT
                </p>
                <p className="mt-1 max-w-xl text-[10px] sm:text-[11px] text-stone-600">
                  Recognized by the Government of Pakistan, Cabinet Secretariat Establishment
                  Division, vide Letter No. 17/7/75-F-I dated 09-04-1974 under Article 17 (1)
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-700">
                <p className="font-mono font-semibold tabular-nums">
                  Ref. No: {activeCircular.referenceNo}
                </p>
                <p className="font-mono font-semibold tabular-nums">
                  Dated: {activeCircular.issueDate}
                </p>
              </div>

              <div className="mt-4 border-b border-stone-200 pb-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-500">
                  {activeCircular.category} · {activeCircular.wing}
                </p>
                <h4
                  id="circular-modal-title"
                  className="mt-1 font-display text-lg sm:text-xl font-bold text-stone-900"
                >
                  Subject: {activeCircular.subject}
                </h4>
              </div>

              <div className="mt-4 whitespace-pre-wrap text-xs sm:text-base leading-relaxed text-stone-800">
                {activeCircular.body}
              </div>

              {activeCircular.attachmentDataUrl && (
                <div className="mt-5 rounded-md border border-stone-200 bg-stone-50 p-3">
                  <p className="mb-2 text-xs font-semibold text-stone-600">
                    Attached Document{activeCircular.attachmentName ? `: ${activeCircular.attachmentName}` : ''}
                  </p>
                  <img
                    src={activeCircular.attachmentDataUrl}
                    alt={activeCircular.subject}
                    className="max-h-[460px] w-full rounded object-contain bg-white"
                  />
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-end justify-between gap-2 border-t border-stone-200 pt-4 text-xs text-stone-700">
                <div>
                  <p className="font-semibold text-stone-900">{activeCircular.issuedBy}</p>
                  <p className="mt-0.5 text-stone-500">
                    apcashaheedsaaqipakistan.com · 0331-3401806
                  </p>
                </div>
                <p className="font-semibold text-stone-900">President / Secretary General</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

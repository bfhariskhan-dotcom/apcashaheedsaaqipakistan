import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { BreakingNewsItem } from '../types';

interface BreakingNewsModalProps {
  item: BreakingNewsItem | null;
  onClose: () => void;
}

export function BreakingNewsModal({ item, onClose }: BreakingNewsModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="no-print fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="news-modal-title"
    >
      <div className="flex w-full max-w-xl max-h-[90dvh] flex-col overflow-hidden rounded-t-2xl sm:rounded-xl border border-stone-300 bg-white shadow-2xl">
        <div className="shrink-0 flex items-center justify-between gap-3 border-b border-stone-200 bg-white px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-stone-600 min-w-0">
            <span className="font-semibold uppercase tracking-wider text-[#991B1B]">
              {item.urgent ? 'Urgent Bulletin' : 'News'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{item.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{item.wing}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close breaking news bulletin"
            className="inline-flex items-center gap-1 rounded-md border border-stone-300 bg-stone-100 px-2.5 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-200 shrink-0"
          >
            <X className="h-4 w-4" />
            <span>Close</span>
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-3">
          <h3
            id="news-modal-title"
            className="font-display text-lg font-bold leading-snug text-stone-900 sm:text-2xl break-words"
          >
            {item.headline}
          </h3>
          <p className="whitespace-pre-wrap break-words text-xs leading-relaxed text-stone-700 sm:text-base">
            {item.summary}
          </p>
        </div>

        <div className="shrink-0 flex justify-end border-t border-stone-200 bg-stone-50 px-4 py-2.5 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[#0F5132] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0B3D26]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

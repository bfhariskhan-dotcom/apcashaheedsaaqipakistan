import { X } from 'lucide-react';
import type { BreakingNewsItem } from '../types';

interface BreakingNewsModalProps {
  item: BreakingNewsItem | null;
  onClose: () => void;
}

export function BreakingNewsModal({ item, onClose }: BreakingNewsModalProps) {
  if (!item) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="news-modal-title"
    >
      <div className="w-full max-w-xl rounded-lg border border-stone-300 bg-white p-6 shadow-xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-stone-600">
              <span className="font-semibold uppercase tracking-wider text-[#991B1B]">
                {item.urgent ? 'Urgent Bulletin' : 'Breaking News'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{item.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{item.wing}</span>
            </div>
            <h3
              id="news-modal-title"
              className="font-display text-xl font-bold leading-snug text-stone-900 sm:text-2xl"
            >
              {item.headline}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close breaking news bulletin"
            className="rounded-md p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-5 whitespace-pre-wrap text-sm leading-relaxed text-stone-700 sm:text-base">
          {item.summary}
        </p>

        <div className="mt-6 flex justify-end border-t border-stone-200 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[#0F5132] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B3D26]"
          >
            Close Bulletin
          </button>
        </div>
      </div>
    </div>
  );
}

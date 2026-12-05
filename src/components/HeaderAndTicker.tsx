import { useState } from 'react';
import { Menu, Pause, Play, X } from 'lucide-react';
import type { BreakingNewsItem, PageView } from '../types';
import { ApcaEmblem } from './ApcaEmblem';

export const HEADER_BANNER_URL =
  'https://i.postimg.cc/BZjBD3tf/hearder-ka-baad.jpg';

interface HeaderAndTickerProps {
  news: BreakingNewsItem[];
  currentPage: PageView;
  onNavigatePage: (page: PageView, sectionId?: string) => void;
  onSelectNews: (item: BreakingNewsItem) => void;
}

export function HeaderAndTicker({
  news,
  currentPage,
  onNavigatePage,
  onSelectNews,
}: HeaderAndTickerProps) {
  const [paused, setPaused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeNews = news.filter((item) => item.active);

  const navClick = (page: PageView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigatePage(page, sectionId);
  };

  return (
    <div className="no-print">
      {/* 1. Top Bar: Continuous Marquee Breaking News Ticker */}
      {activeNews.length > 0 && (
        <div
          className="border-b border-stone-800 bg-[#111827] text-white"
          role="region"
          aria-label="News Ticker"
        >
          <div className="mx-auto flex max-w-[1200px] items-center gap-2.5 px-3 py-2 sm:gap-3 sm:px-6">
            <span className="bg-[#991B1B] px-2 py-0.5 text-[11px] font-semibold tracking-wider text-white whitespace-nowrap shrink-0 sm:px-2.5 sm:py-1 sm:text-xs">
              <span className="sm:hidden">NEWS</span>
              <span className="hidden sm:inline">BREAKING NEWS</span>
            </span>

            <div className="ticker-container relative min-w-0 flex-1 overflow-hidden">
              <div
                className="ticker-track items-center gap-6 sm:gap-8"
                style={{ animationPlayState: paused ? 'paused' : 'running' }}
              >
                {[...activeNews, ...activeNews].map((item, idx) => (
                  <button
                    key={`${item.id}-${idx}`}
                    type="button"
                    onClick={() => onSelectNews(item)}
                    className="inline-flex items-center gap-2 sm:gap-3 text-left text-xs sm:text-sm text-stone-100 hover:text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span className="font-mono text-[11px] sm:text-xs text-stone-400 tabular-nums">
                      {item.publishedAt}
                    </span>
                    <span className="text-stone-500" aria-hidden="true">
                      /
                    </span>
                    <span className="font-medium">{item.headline}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume news ticker' : 'Pause news ticker'}
              className="inline-flex items-center gap-1 rounded px-1.5 py-1 text-xs text-stone-300 hover:bg-white/10 hover:text-white transition-colors shrink-0"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{paused ? 'Play' : 'Pause'}</span>
            </button>
          </div>
        </div>
      )}

      {/* 2. Clean Responsive Header: Square Logo + Navigation */}
      <header className="border-b border-stone-300/80 bg-[#EDEFEE]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          {/* Zone 1: Official Organization Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navClick('home', 'overview');
            }}
            aria-label="APCA Shaheed Saaqi Pakistan Home"
            className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
          >
            <ApcaEmblem size="header" />
          </a>

          {/* Zone 2: Desktop Single-line Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-800"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                navClick('home', 'overview');
              }}
              className={`hover:text-[#0F5132] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                currentPage === 'home' ? 'text-[#0F5132] font-semibold' : ''
              }`}
            >
              Home
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                navClick('about');
              }}
              className={`hover:text-[#0F5132] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                currentPage === 'about' ? 'text-[#0F5132] font-semibold' : ''
              }`}
            >
              About Us
            </a>
            <a
              href="#circulars"
              onClick={(e) => {
                e.preventDefault();
                navClick('home', 'circulars');
              }}
              className="hover:text-[#0F5132] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Circulars
            </a>
            <a
              href="#membership"
              onClick={(e) => {
                e.preventDefault();
                navClick('home', 'membership');
              }}
              className="hover:text-[#0F5132] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Membership
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                navClick('home', 'contact');
              }}
              className="hover:text-[#0F5132] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Desktop Primary Action OR Mobile 3-Line Hamburger Only */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => navClick('home', 'membership')}
              className="hidden md:inline-flex rounded-md bg-[#0F5132] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B3D26] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
            >
              Membership Form
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-stone-300 bg-white text-stone-800 hover:bg-stone-50 transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile 3-Line Drawer Menu (includes Membership Form inside) */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-stone-300/80 bg-[#EDEFEE] px-4 py-4 md:hidden"
          >
            <div className="flex flex-col space-y-1 text-sm font-medium text-stone-800">
              <button
                type="button"
                onClick={() => navClick('home', 'overview')}
                className="rounded-md px-3 py-2.5 text-left hover:bg-stone-50 hover:text-[#0F5132]"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => navClick('about')}
                className="rounded-md px-3 py-2.5 text-left hover:bg-stone-50 hover:text-[#0F5132]"
              >
                About Us
              </button>
              <button
                type="button"
                onClick={() => navClick('home', 'circulars')}
                className="rounded-md px-3 py-2.5 text-left hover:bg-stone-50 hover:text-[#0F5132]"
              >
                Letters &amp; Circulars
              </button>
              <button
                type="button"
                onClick={() => navClick('home', 'events')}
                className="rounded-md px-3 py-2.5 text-left hover:bg-stone-50 hover:text-[#0F5132]"
              >
                Events &amp; Blogs
              </button>
              <button
                type="button"
                onClick={() => navClick('home', 'contact')}
                className="rounded-md px-3 py-2.5 text-left hover:bg-stone-50 hover:text-[#0F5132]"
              >
                Contact
              </button>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navClick('home', 'membership')}
                  className="w-full rounded-md bg-[#0F5132] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#0B3D26]"
                >
                  Membership Form
                </button>
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* 3. Full-Width Official Banner Image Directly Below Header */}
      <div className="border-b border-stone-300/80 bg-[#EDEFEE]">
        <div className="mx-auto max-w-[1200px] px-0 sm:px-6 py-0 sm:py-3">
          <div className="overflow-hidden sm:rounded-lg sm:border sm:border-stone-300/80 bg-white shadow-xs">
            <img
              src={HEADER_BANNER_URL}
              alt="All Pakistan Clerks Association (APCA) Shaheed Saaqi Pakistan Official Banner"
              referrerPolicy="no-referrer"
              className="block w-full h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

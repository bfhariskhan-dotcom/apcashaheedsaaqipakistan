/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BreakingNewsModal } from './components/BreakingNewsModal';
import { CircularsBoard } from './components/CircularsBoard';
import { CommunitySections } from './components/CommunitySections';
import { HeaderAndTicker } from './components/HeaderAndTicker';
import { HeritageAndContact, SiteFooter } from './components/HeritageAndContact';
import { HeroSection } from './components/HeroSection';
import { MembershipFormSection } from './components/MembershipFormSection';
import { OfficeBearerPortal } from './components/OfficeBearerPortal';
import { ScrollAndCursorFX } from './components/ScrollAndCursorFX';
import {
  AboutUsPage,
  PrivacyPolicyPage,
  TermsConditionsPage,
} from './components/StaticPages';
import {
  DEFAULT_BLOGS,
  DEFAULT_CIRCULARS,
  DEFAULT_EVENTS,
  DEFAULT_NEWS,
} from './data/defaultPortalData';
import type {
  BlogPost,
  BreakingNewsItem,
  OfficialCircular,
  OrganizationEvent,
  PageView,
} from './types';

async function fetchJsonArray<T>(url: string): Promise<T[] | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return null;
    const data = await res.json();
    return Array.isArray(data) ? (data as T[]) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [news, setNews] = useState<BreakingNewsItem[]>(DEFAULT_NEWS);
  const [circulars, setCirculars] = useState<OfficialCircular[]>(DEFAULT_CIRCULARS);
  const [blogs, setBlogs] = useState<BlogPost[]>(DEFAULT_BLOGS);
  const [events, setEvents] = useState<OrganizationEvent[]>(DEFAULT_EVENTS);
  const [loading, setLoading] = useState(false);
  const [selectedNews, setSelectedNews] = useState<BreakingNewsItem | null>(null);
  const [portalOpen, setPortalOpen] = useState(false);

  const loadPublicData = useCallback(async () => {
    const [liveNews, liveCirculars, liveBlogs, liveEvents] = await Promise.all([
      fetchJsonArray<BreakingNewsItem>('/api/news'),
      fetchJsonArray<OfficialCircular>('/api/circulars'),
      fetchJsonArray<BlogPost>('/api/blogs'),
      fetchJsonArray<OrganizationEvent>('/api/events'),
    ]);
    if (liveNews) setNews(liveNews);
    if (liveCirculars) setCirculars(liveCirculars);
    if (liveBlogs) setBlogs(liveBlogs);
    if (liveEvents) setEvents(liveEvents);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadPublicData();
  }, [loadPublicData]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigatePage = (page: PageView, sectionId?: string) => {
    setCurrentPage(page);
    if (page === 'home' && sectionId) {
      setTimeout(() => scrollToSection(sectionId), 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#F9FAF8] text-stone-900">
      <ScrollAndCursorFX />

      <HeaderAndTicker
        news={news}
        currentPage={currentPage}
        onNavigatePage={handleNavigatePage}
        onSelectNews={(item) => setSelectedNews(item)}
      />

      <main className="flex-1 min-w-0">
        {currentPage === 'about' && (
          <AboutUsPage onNavigatePage={handleNavigatePage} />
        )}
        {currentPage === 'privacy' && (
          <PrivacyPolicyPage onNavigatePage={handleNavigatePage} />
        )}
        {currentPage === 'terms' && (
          <TermsConditionsPage onNavigatePage={handleNavigatePage} />
        )}
        {currentPage === 'home' && (
          <>
            <HeroSection
              circularCount={circulars.length}
              newsCount={news.filter((n) => n.active).length}
              onGoToMembership={() => scrollToSection('membership')}
              onGoToCirculars={() => scrollToSection('circulars')}
            />

            <CircularsBoard circulars={circulars} loading={loading} />

            <MembershipFormSection />

            <CommunitySections
              blogs={blogs}
              events={events}
              onNavigatePage={handleNavigatePage}
            />

            <HeritageAndContact onNavigatePage={handleNavigatePage} />
          </>
        )}
      </main>

      <SiteFooter
        onNavigatePage={handleNavigatePage}
        onOpenPortal={() => setPortalOpen(true)}
      />

      <BreakingNewsModal
        item={selectedNews}
        onClose={() => setSelectedNews(null)}
      />

      <OfficeBearerPortal
        open={portalOpen}
        onClose={() => setPortalOpen(false)}
        news={news}
        circulars={circulars}
        blogs={blogs}
        events={events}
        onRefreshPublicData={loadPublicData}
      />
    </div>
  );
}

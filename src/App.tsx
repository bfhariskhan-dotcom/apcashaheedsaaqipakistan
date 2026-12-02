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
import type {
  BlogPost,
  BreakingNewsItem,
  OfficialCircular,
  OrganizationEvent,
  PageView,
} from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [news, setNews] = useState<BreakingNewsItem[]>([]);
  const [circulars, setCirculars] = useState<OfficialCircular[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [events, setEvents] = useState<OrganizationEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedNews, setSelectedNews] = useState<BreakingNewsItem | null>(null);
  const [portalOpen, setPortalOpen] = useState(false);

  const loadPublicData = useCallback(async () => {
    try {
      const [newsRes, circRes, blogsRes, eventsRes] = await Promise.all([
        fetch('/api/news'),
        fetch('/api/circulars'),
        fetch('/api/blogs'),
        fetch('/api/events'),
      ]);
      if (newsRes.ok) {
        setNews((await newsRes.json()) as BreakingNewsItem[]);
      }
      if (circRes.ok) {
        setCirculars((await circRes.json()) as OfficialCircular[]);
      }
      if (blogsRes.ok) {
        setBlogs((await blogsRes.json()) as BlogPost[]);
      }
      if (eventsRes.ok) {
        setEvents((await eventsRes.json()) as OrganizationEvent[]);
      }
    } catch (err) {
      console.error('Failed to fetch portal bulletins:', err);
    } finally {
      setLoading(false);
    }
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

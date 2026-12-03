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
  DEFAULT_FAQS,
  DEFAULT_NEWS,
  DEFAULT_OFFICE_BEARERS,
  DEFAULT_SITE_SETTINGS,
} from './data/defaultPortalData';
import { loadPublicFirestoreData } from './services/portalFirestore';
import type {
  BlogPost,
  BreakingNewsItem,
  FaqItem,
  OfficeBearer,
  OfficialCircular,
  OrganizationEvent,
  PageView,
  SiteSettings,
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
  const [faqs, setFaqs] = useState<FaqItem[]>(DEFAULT_FAQS);
  const [officeBearers, setOfficeBearers] = useState<OfficeBearer[]>(DEFAULT_OFFICE_BEARERS);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [loading, setLoading] = useState(false);
  const [selectedNews, setSelectedNews] = useState<BreakingNewsItem | null>(null);
  const [portalOpen, setPortalOpen] = useState(false);

  const loadPublicData = useCallback(async () => {
    // 1. Load live Firestore data (gracefully keeps defaults if collection empty or rules pending)
    const fsData = await loadPublicFirestoreData();
    if (fsData.news) setNews(fsData.news);
    if (fsData.circulars) setCirculars(fsData.circulars);
    if (fsData.blogs) setBlogs(fsData.blogs);
    if (fsData.events) setEvents(fsData.events);
    if (fsData.faqs) setFaqs(fsData.faqs);
    if (fsData.officeBearers) setOfficeBearers(fsData.officeBearers);
    if (fsData.siteSettings) setSiteSettings(fsData.siteSettings);

    // 2. Also check Express API when available for collections not yet populated in Firestore
    if (!fsData.news || !fsData.circulars || !fsData.blogs || !fsData.events) {
      const [liveNews, liveCirculars, liveBlogs, liveEvents] = await Promise.all([
        !fsData.news ? fetchJsonArray<BreakingNewsItem>('/api/news') : Promise.resolve(null),
        !fsData.circulars
          ? fetchJsonArray<OfficialCircular>('/api/circulars')
          : Promise.resolve(null),
        !fsData.blogs ? fetchJsonArray<BlogPost>('/api/blogs') : Promise.resolve(null),
        !fsData.events
          ? fetchJsonArray<OrganizationEvent>('/api/events')
          : Promise.resolve(null),
      ]);
      if (liveNews) setNews(liveNews);
      if (liveCirculars) setCirculars(liveCirculars);
      if (liveBlogs) setBlogs(liveBlogs);
      if (liveEvents) setEvents(liveEvents);
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    void loadPublicData();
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
          <AboutUsPage
            siteSettings={siteSettings}
            officeBearers={officeBearers}
            onNavigatePage={handleNavigatePage}
          />
        )}
        {currentPage === 'privacy' && (
          <PrivacyPolicyPage
            siteSettings={siteSettings}
            onNavigatePage={handleNavigatePage}
          />
        )}
        {currentPage === 'terms' && (
          <TermsConditionsPage
            siteSettings={siteSettings}
            onNavigatePage={handleNavigatePage}
          />
        )}
        {currentPage === 'home' && (
          <>
            <HeroSection
              circularCount={circulars.length}
              newsCount={news.filter((n) => n.active).length}
              siteSettings={siteSettings}
              onGoToMembership={() => scrollToSection('membership')}
              onGoToCirculars={() => scrollToSection('circulars')}
            />

            <CircularsBoard circulars={circulars} loading={loading} />

            <MembershipFormSection siteSettings={siteSettings} />

            <CommunitySections
              blogs={blogs}
              events={events}
              faqs={faqs}
              siteSettings={siteSettings}
              onNavigatePage={handleNavigatePage}
            />

            <HeritageAndContact
              siteSettings={siteSettings}
              officeBearers={officeBearers}
              onNavigatePage={handleNavigatePage}
            />
          </>
        )}
      </main>

      <SiteFooter
        siteSettings={siteSettings}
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
        faqs={faqs}
        officeBearers={officeBearers}
        siteSettings={siteSettings}
        onRefreshPublicData={loadPublicData}
      />
    </div>
  );
}

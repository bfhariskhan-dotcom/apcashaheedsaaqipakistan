import { ExternalLink, Globe, Lock, Mail, MessageCircle, Phone, Users } from 'lucide-react';
import type { OfficeBearer, PageView, SiteSettings } from '../types';
import { ApcaEmblem } from './ApcaEmblem';
import { RevealBlock } from './ScrollAndCursorFX';
import { SiteImage } from './SiteImage';
import { SITE_IMAGES } from '../assets/siteImages';

function toWhatsAppLink(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return 'https://wa.me/923313401806';
  const normalized = digits.startsWith('0') ? `92${digits.slice(1)}` : digits;
  return `https://wa.me/${normalized}`;
}

interface HeritageAndContactProps {
  siteSettings: SiteSettings;
  officeBearers: OfficeBearer[];
  onNavigatePage: (page: PageView, sectionId?: string) => void;
}

export function HeritageAndContact({
  siteSettings,
  officeBearers,
  onNavigatePage,
}: HeritageAndContactProps) {
  const whatsappHref = toWhatsAppLink(siteSettings.whatsappNumber);
  const telHref = `tel:${siteSettings.phoneHelpline.replace(/\s+/g, '')}`;

  return (
    <>
      {/* 30+ Years Heritage Section */}
      <section id="heritage" className="no-print border-b border-stone-300/80 bg-[#EDEFEE]">
        <div className="mx-auto max-w-[1200px] px-4 py-9 sm:px-6 sm:py-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <RevealBlock className="lg:col-span-5 space-y-3.5 min-w-0">
              <p className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#0F5132] uppercase">
                Institutional Standing
              </p>
              <h2
                className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                Over 30 Years of Dedicated Clerical Advocacy
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-stone-700">
                For more than three decades, All Pakistan Clerks Association (APCA) Shaheed Saaqi
                Pakistan has served as a disciplined, constitutionally recognized voice for
                government clerks across Pakistan.
              </p>
              <div className="overflow-hidden rounded-lg border border-stone-200 bg-white">
                <SiteImage
                  src={SITE_IMAGES.heritagePakistanCivic}
                  alt="Historic Pakistani Civic Administrative Heritage Building"
                  fallbackTitle="Civic Heritage of Pakistan"
                  className="aspect-[16/9] w-full object-cover"
                />
                <p className="px-3.5 py-2 text-[11px] text-stone-600 border-t border-stone-200">
                  Cabinet Secretariat Letter No. 17/7/75-F-I · Islamabad · 09-04-1974
                </p>
              </div>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigatePage('about')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5132] hover:underline underline-offset-4"
                >
                  Read About Us &amp; Charter →
                </button>
              </div>
            </RevealBlock>

            <RevealBlock
              delay={0.05}
              className="lg:col-span-7 grid grid-cols-1 gap-3.5 sm:gap-4 sm:grid-cols-2 min-w-0"
            >
              <div className="rounded-lg border border-stone-200 bg-white p-4 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
                <p className="font-mono text-[11px] sm:text-xs font-semibold text-[#0F5132]">
                  01. Service Rights
                </p>
                <h3 className="mt-1.5 font-display text-base sm:text-lg font-bold text-stone-900">
                  Pay Scale &amp; Upgradation Advocacy
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-stone-600">
                  Representing Junior Clerks, Senior Clerks, Assistants, and ministerial cadres for
                  equitable pay scales and time-scale promotions.
                </p>
              </div>

              <div className="rounded-lg border border-stone-200 bg-white p-4 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
                <p className="font-mono text-[11px] sm:text-xs font-semibold text-[#0F5132]">
                  02. National &amp; 5 Assemblies
                </p>
                <h3 className="mt-1.5 font-display text-base sm:text-lg font-bold text-stone-900">
                  Pakistan &amp; Provincial Assemblies
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-stone-600">
                  Representing clerks across the National Assembly (Islamabad) and all five
                  assemblies: Sindh, Punjab, Balochistan, Khyber Pakhtunkhwa, and Gilgit-Baltistan.
                </p>
              </div>

              <div className="rounded-lg border border-stone-200 bg-white p-4 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
                <p className="font-mono text-[11px] sm:text-xs font-semibold text-[#0F5132]">
                  03. Official Circulars
                </p>
                <h3 className="mt-1.5 font-display text-base sm:text-lg font-bold text-stone-900">
                  Transparent Gazette &amp; Notices
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-stone-600">
                  Direct publication of official association letters and provincial circulars for
                  immediate verification by every member.
                </p>
              </div>

              <div className="rounded-lg border border-stone-200 bg-white p-4 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
                <p className="font-mono text-[11px] sm:text-xs font-semibold text-[#0F5132]">
                  04. Member Registry
                </p>
                <h3 className="mt-1.5 font-display text-base sm:text-lg font-bold text-stone-900">
                  Verified CNIC Membership Record
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-stone-600">
                  Standardized digital and printable registration bearing CNIC verification and
                  official Membership Numbers.
                </p>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Central & Provincial Leadership + Contact & Official Channels */}
      <section id="contact" className="no-print border-b border-stone-300/80 bg-[#EDEFEE]">
        <div className="mx-auto max-w-[1200px] px-4 py-9 sm:px-6 sm:py-14 space-y-10">
          {/* Leadership Directory */}
          {officeBearers.length > 0 && (
            <RevealBlock>
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#0F5132] uppercase flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5" />
                    <span>Central &amp; Assembly Leadership</span>
                  </p>
                  <h2
                    className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl"
                    style={{ textWrap: 'balance' }}
                  >
                    APCA Shaheed Saaqi Pakistan Office Bearers
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {officeBearers.map((leader) => (
                    <div
                      key={leader.id}
                      className="rounded-lg border border-stone-300/80 bg-white p-4 flex flex-col justify-between gap-2.5"
                    >
                      <div>
                        <p className="text-[11px] font-semibold text-[#0F5132]">{leader.wing}</p>
                        <h3 className="mt-0.5 font-display text-base font-bold text-stone-900">
                          {leader.name}
                        </h3>
                        <p className="text-xs font-medium text-stone-600">{leader.designation}</p>
                      </div>
                      <a
                        href={toWhatsAppLink(leader.phone)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border-t border-stone-200 pt-2 font-mono text-xs font-semibold text-stone-800 hover:text-[#0F5132] tabular-nums"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#0F5132] shrink-0" />
                        <span>{leader.phone}</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </RevealBlock>
          )}

          <RevealBlock delay={0.04}>
            <div className="grid grid-cols-1 gap-6 border-t border-stone-300/80 pt-8 lg:grid-cols-12 lg:items-center lg:gap-8">
              <div className="lg:col-span-4 space-y-2 min-w-0">
                <p className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#0F5132] uppercase">
                  Secretariat Directory
                </p>
                <h2
                  className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl"
                  style={{ textWrap: 'balance' }}
                >
                  Official Contact &amp; Channels
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-stone-600">
                  Reach APCA Shaheed Saaqi Pakistan directly via WhatsApp, WhatsApp Channel, email,
                  or Facebook.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3 min-w-0">
                <a
                  href={telHref}
                  className="flex items-start gap-3 rounded-lg border border-stone-300/80 bg-white p-3.5 sm:p-4 hover:border-[#0F5132]/50 transition-colors min-w-0"
                >
                  <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-[#0F5132] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-stone-500">Phone Helpline</p>
                    <p className="mt-0.5 font-mono text-xs sm:text-sm font-bold text-stone-900 tabular-nums">
                      {siteSettings.phoneHelpline}
                    </p>
                  </div>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-lg border border-stone-300/80 bg-white p-3.5 sm:p-4 hover:border-[#0F5132]/50 transition-colors min-w-0"
                >
                  <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 text-[#0F5132] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-stone-500">WhatsApp Number</p>
                    <p className="mt-0.5 font-mono text-xs sm:text-sm font-bold text-stone-900 tabular-nums">
                      {siteSettings.whatsappNumber}
                    </p>
                  </div>
                </a>

                <a
                  href={siteSettings.whatsappChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-lg border border-stone-300/80 bg-white p-3.5 sm:p-4 hover:border-[#0F5132]/50 transition-colors min-w-0"
                >
                  <ExternalLink className="h-4 w-4 sm:h-5 sm:w-5 text-[#0F5132] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-stone-500">Official Channel</p>
                    <p className="mt-0.5 text-xs sm:text-sm font-semibold text-stone-900">
                      WhatsApp Channel
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${siteSettings.officialEmail}`}
                  className="flex items-start gap-3 rounded-lg border border-stone-300/80 bg-white p-3.5 sm:p-4 hover:border-[#0F5132]/50 transition-colors sm:col-span-2 lg:col-span-2 min-w-0"
                >
                  <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-[#0F5132] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-stone-500">Official Email</p>
                    <p className="mt-0.5 truncate text-xs sm:text-sm font-semibold text-stone-900">
                      {siteSettings.officialEmail}
                    </p>
                  </div>
                </a>

                <a
                  href={siteSettings.facebookPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-lg border border-stone-300/80 bg-white p-3.5 sm:p-4 hover:border-[#0F5132]/50 transition-colors min-w-0"
                >
                  <ExternalLink className="h-4 w-4 sm:h-5 sm:w-5 text-[#0F5132] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-stone-500">Facebook</p>
                    <p className="mt-0.5 text-xs sm:text-sm font-semibold text-stone-900">
                      Official Page
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>
    </>
  );
}

interface SiteFooterProps {
  siteSettings: SiteSettings;
  onNavigatePage: (page: PageView, sectionId?: string) => void;
  onOpenPortal: () => void;
}

export function SiteFooter({ siteSettings, onNavigatePage, onOpenPortal }: SiteFooterProps) {
  const whatsappHref = toWhatsAppLink(siteSettings.whatsappNumber);
  const telHref = `tel:${siteSettings.phoneHelpline.replace(/\s+/g, '')}`;

  return (
    <>
      {/* Clean Light-Theme A-to-Z Institutional Footer */}
      <footer className="no-print border-t border-stone-300/80 bg-[#E4E7E6] text-stone-700">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:py-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12">
            {/* Column 1: Organization Identity */}
            <div className="lg:col-span-4 space-y-3 min-w-0">
              <div className="flex items-center gap-3">
                <ApcaEmblem size="sm" />
                <div className="min-w-0">
                  <p className="font-display text-sm sm:text-base font-bold text-stone-900">
                    APCA Shaheed Saaqi Pakistan
                  </p>
                  <p className="text-[11px] sm:text-xs text-stone-600">
                    All Pakistan Central &amp; Assembly Units
                  </p>
                </div>
              </div>
              <p className="text-[11px] sm:text-xs leading-relaxed text-stone-600">
                All Pakistan Clerks Association (APCA) Shaheed Saaqi Pakistan — recognized under
                Article 17 (1) of the Constitution of Pakistan, Letter No. 17/7/75-F-I dated
                09-04-1974. Over 30 years of service.
              </p>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#0F5132]">
                <Globe className="h-3.5 w-3.5 shrink-0" />
                <span>{siteSettings.domainName}</span>
              </p>
            </div>

            {/* Column 2: Pages & Sections */}
            <div className="lg:col-span-3 space-y-2.5 min-w-0">
              <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-stone-900">
                Pages &amp; Sections
              </h3>
              <ul className="space-y-1.5 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('home', 'overview')}
                    className="hover:text-[#0F5132] hover:underline underline-offset-4"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('about')}
                    className="hover:text-[#0F5132] hover:underline underline-offset-4"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('home', 'circulars')}
                    className="hover:text-[#0F5132] hover:underline underline-offset-4"
                  >
                    Official Letters &amp; Circulars
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('home', 'membership')}
                    className="hover:text-[#0F5132] hover:underline underline-offset-4"
                  >
                    Membership Form
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('home', 'events')}
                    className="hover:text-[#0F5132] hover:underline underline-offset-4"
                  >
                    Events &amp; Programs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('home', 'blogs')}
                    className="hover:text-[#0F5132] hover:underline underline-offset-4"
                  >
                    Blogs &amp; Briefings
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('home', 'faqs')}
                    className="hover:text-[#0F5132] hover:underline underline-offset-4"
                  >
                    FAQs
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Legal & Admin */}
            <div className="lg:col-span-2 space-y-2.5 min-w-0">
              <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-stone-900">
                Legal &amp; Admin
              </h3>
              <ul className="space-y-1.5 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('privacy')}
                    className="hover:text-[#0F5132] hover:underline underline-offset-4"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('terms')}
                    className="hover:text-[#0F5132] hover:underline underline-offset-4"
                  >
                    Terms &amp; Conditions
                  </button>
                </li>
                <li className="pt-1.5">
                  <button
                    type="button"
                    onClick={onOpenPortal}
                    className="inline-flex items-center gap-1.5 rounded border border-stone-300 bg-white px-3.5 py-1.5 font-semibold text-stone-900 hover:border-[#0F5132] hover:text-[#0F5132] transition-colors cursor-pointer"
                  >
                    <Lock className="h-3 w-3" />
                    <span>Admin</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Direct Contact & Channels */}
            <div className="lg:col-span-3 space-y-2.5 min-w-0">
              <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-stone-900">
                Official Channels
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <a
                    href={telHref}
                    className="inline-flex items-center gap-2 font-mono text-stone-800 hover:text-[#0F5132]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#0F5132]" />
                    <span>{siteSettings.phoneHelpline}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-stone-800 hover:text-[#0F5132]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#0F5132]" />
                    <span>{siteSettings.whatsappNumber}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteSettings.whatsappChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-stone-800 hover:text-[#0F5132]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#0F5132] shrink-0" />
                    <span>WhatsApp Channel</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteSettings.officialEmail}`}
                    className="inline-flex items-center gap-2 text-stone-800 hover:text-[#0F5132] break-all"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#0F5132] shrink-0" />
                    <span>{siteSettings.officialEmail}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteSettings.facebookPageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-stone-800 hover:text-[#0F5132]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#0F5132] shrink-0" />
                    <span>Facebook Page</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-stone-200 pt-5 text-[11px] sm:text-xs text-stone-600 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} All Pakistan Clerks Association (APCA) Shaheed Saaqi
              Pakistan. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigatePage('privacy')}
                className="hover:text-[#0F5132]"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onNavigatePage('terms')}
                className="hover:text-[#0F5132]"
              >
                Terms &amp; Conditions
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onNavigatePage('about')}
                className="hover:text-[#0F5132]"
              >
                About Us
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Fixed Icon-Only Floating WhatsApp Button (No Text, No Number) */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="no-print fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-lg ring-2 ring-white hover:bg-[#15803D] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
      >
        <svg viewBox="0 0 32 32" fill="currentColor" className="h-7 w-7" aria-hidden="true">
          <path d="M16.004 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.256.59 4.458 1.71 6.4L3.2 28.8l6.56-1.72A12.74 12.74 0 0 0 16.004 28.8c7.07 0 12.8-5.73 12.8-12.8s-5.73-12.8-12.8-12.8zm0 23.43a10.6 10.6 0 0 1-5.405-1.48l-.388-.23-3.892 1.02 1.038-3.794-.252-.4a10.61 10.61 0 0 1-1.624-5.646c0-5.862 4.769-10.63 10.63-10.63 5.862 0 10.63 4.768 10.63 10.63 0 5.862-4.768 10.63-10.63 10.63zm5.83-7.96c-.32-.16-1.89-.933-2.183-1.04-.293-.107-.506-.16-.72.16-.213.32-.826 1.04-1.013 1.253-.186.213-.373.24-.693.08-.32-.16-1.35-.498-2.573-1.588-.95-.847-1.592-1.894-1.778-2.214-.186-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.186.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.733-.986-2.373-.26-.624-.524-.54-.72-.55l-.613-.01c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.666 0 1.573 1.146 3.093 1.306 3.306.16.213 2.256 3.445 5.466 4.83.764.33 1.36.526 1.824.674.766.244 1.464.21 2.015.127.615-.092 1.89-.773 2.156-1.52.266-.746.266-1.386.186-1.52-.08-.133-.293-.213-.613-.373z" />
        </svg>
      </a>
    </>
  );
}

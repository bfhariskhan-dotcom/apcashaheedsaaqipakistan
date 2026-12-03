import { ArrowRight, FileText, Globe, Phone } from 'lucide-react';
import type { SiteSettings } from '../types';
import { ApcaEmblem } from './ApcaEmblem';
import { RevealBlock } from './ScrollAndCursorFX';
import { SiteImage } from './SiteImage';
import { SITE_IMAGES } from '../assets/siteImages';

interface HeroSectionProps {
  circularCount: number;
  newsCount: number;
  siteSettings: SiteSettings;
  onGoToMembership: () => void;
  onGoToCirculars: () => void;
}

export function HeroSection({
  circularCount,
  newsCount,
  siteSettings,
  onGoToMembership,
  onGoToCirculars,
}: HeroSectionProps) {
  return (
    <section
      id="overview"
      className="no-print border-b border-stone-200 bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left: Official Institutional Identity */}
          <RevealBlock className="lg:col-span-7 flex flex-col justify-center space-y-3.5 sm:space-y-5 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-medium tracking-wide text-stone-600">
              <span className="font-semibold text-[#0F5132]">
                All Pakistan Clerks Association
              </span>
              <span aria-hidden="true">·</span>
              <span>Sindh &amp; Central</span>
              <span aria-hidden="true">·</span>
              <span>30+ Years</span>
            </div>

            <h1
              className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-4xl lg:text-[3.1rem] lg:leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              All Pakistan Clerks Association{' '}
              <span className="text-[#0F5132]">(APCA) Shaheed Saaqi</span> Pakistan
            </h1>

            <p className="max-w-2xl text-[13px] sm:text-base leading-relaxed text-stone-700">
              In accordance with Article 17 (1) of the Constitution of the Islamic Republic of
              Pakistan, Recognized by the Government of Pakistan, Cabinet Secretariat
              Establishment Division, vide Letter No.{' '}
              <span className="font-mono font-medium text-stone-900 tabular-nums">
                17/7/75-F-I
              </span>
              , Islamabad, dated{' '}
              <span className="font-mono font-medium text-stone-900 tabular-nums">
                09-04-1974
              </span>
              .
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 sm:pt-2">
              <button
                type="button"
                onClick={onGoToMembership}
                className="inline-flex items-center gap-2 rounded-md bg-[#0F5132] px-4 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#0B3D26] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
              >
                <span>Fill Membership Form</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onGoToCirculars}
                className="inline-flex items-center gap-2 rounded-md border border-stone-300 bg-white px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-semibold text-stone-800 hover:bg-stone-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-500"
              >
                <FileText className="h-4 w-4 text-[#0F5132]" />
                <span>Letters &amp; Circulars</span>
              </button>
            </div>
          </RevealBlock>

          {/* Right: Official Secretariat Image + Large Organization Monogram */}
          <RevealBlock
            delay={0.06}
            className="lg:col-span-5 overflow-hidden rounded-lg border border-stone-200 bg-[#F9FAF8] flex flex-col min-w-0"
          >
            <div className="relative h-40 sm:h-48 w-full overflow-hidden border-b border-stone-200">
              <SiteImage
                src={SITE_IMAGES.heroSecretariatHall}
                alt="APCA Shaheed Saaqi Pakistan Secretariat Conference Hall"
                fallbackTitle="APCA Secretariat"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
              <p className="absolute bottom-2.5 left-3.5 right-3.5 text-[11px] sm:text-xs font-medium text-white">
                Central &amp; Sindh Provincial Secretariat Coordination
              </p>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center p-5 sm:p-6 text-center">
              <ApcaEmblem size="xl" />
              <div className="mt-3 space-y-0.5">
                <p className="font-display text-sm sm:text-base font-bold text-stone-900">
                  APCA Shaheed Saaqi Pakistan &amp; Sindh
                </p>
                <p className="font-mono text-[11px] sm:text-xs text-[#0F5132]">
                  {siteSettings.domainName}
                </p>
              </div>
            </div>
          </RevealBlock>
        </div>

        {/* Full-width 4-column Institutional Operational Strip */}
        <RevealBlock delay={0.1}>
          <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-4 border-t border-stone-200 pt-6 sm:pt-8 lg:grid-cols-4">
            <div className="rounded-md border border-stone-200 bg-[#F9FAF8] p-3 sm:p-4">
              <p className="text-[11px] sm:text-xs font-medium text-stone-500">Recognition</p>
              <p className="mt-0.5 font-mono text-xs sm:text-base font-semibold text-stone-900 tabular-nums">
                17/7/75-F-I (1974)
              </p>
              <p className="mt-0.5 hidden sm:block text-xs text-stone-600">
                Article 17(1) · Govt. of Pakistan
              </p>
            </div>

            <div className="rounded-md border border-stone-200 bg-[#F9FAF8] p-3 sm:p-4">
              <p className="text-[11px] sm:text-xs font-medium text-stone-500">Standing</p>
              <p className="mt-0.5 font-display text-xs sm:text-base font-bold text-stone-900 tabular-nums">
                30+ Years Active
              </p>
              <p className="mt-0.5 hidden sm:block text-xs text-stone-600">
                Sindh &amp; Nationwide Advocacy
              </p>
            </div>

            <div className="rounded-md border border-stone-200 bg-[#F9FAF8] p-3 sm:p-4">
              <p className="text-[11px] sm:text-xs font-medium text-stone-500">Updates</p>
              <p className="mt-0.5 font-mono text-xs sm:text-base font-semibold text-stone-900 tabular-nums">
                {circularCount} Circulars · {newsCount} News
              </p>
              <p className="mt-0.5 hidden sm:block text-xs text-stone-600">
                Updated by Admin
              </p>
            </div>

            <div className="rounded-md border border-stone-200 bg-[#F9FAF8] p-3 sm:p-4 min-w-0">
              <p className="text-[11px] sm:text-xs font-medium text-stone-500">Helpline</p>
              <p className="mt-0.5 font-mono text-xs sm:text-base font-semibold text-[#0F5132] tabular-nums">
                <a
                  href={`tel:${siteSettings.phoneHelpline.replace(/\s+/g, '')}`}
                  className="hover:underline inline-flex items-center gap-1"
                >
                  <Phone className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
                  <span>{siteSettings.phoneHelpline}</span>
                </a>
              </p>
              <p className="mt-0.5 hidden sm:block text-xs text-stone-600 truncate">
                <span className="inline-flex items-center gap-1">
                  <Globe className="h-3 w-3" />
                  {siteSettings.officialEmail}
                </span>
              </p>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

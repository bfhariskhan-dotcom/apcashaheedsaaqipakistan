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
      className="no-print border-b border-stone-300/80 bg-[#EDEFEE]"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left: Official Institutional Identity */}
          <RevealBlock className="lg:col-span-7 flex flex-col justify-center space-y-3.5 sm:space-y-5 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-medium tracking-wide text-stone-700">
              <span className="font-semibold text-[#0F5132]">
                All Pakistan Clerks Association
              </span>
              <span aria-hidden="true">·</span>
              <span>Pakistan Central</span>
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
            className="lg:col-span-5 overflow-hidden rounded-lg border border-stone-300/80 bg-white flex flex-col min-w-0 shadow-xs"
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
                Central Secretariat Coordination Pakistan
              </p>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center p-5 sm:p-6 text-center bg-white">
              <ApcaEmblem size="xl" />
              <div className="mt-3 space-y-0.5">
                <p className="font-display text-sm sm:text-base font-bold text-stone-900">
                  APCA Shaheed Saaqi Pakistan
                </p>
                <p className="text-[11px] sm:text-xs font-semibold text-[#991B1B]">
                  Shaheed Muhammad Ishaque Saqi
                </p>
                <p className="font-mono text-[11px] sm:text-xs text-[#0F5132]">
                  {siteSettings.domainName}
                </p>
              </div>
            </div>
          </RevealBlock>
        </div>

        {/* Shaheed Muhammad Ishaque Saqi — Mission, Manifesto & Struggle */}
        <RevealBlock delay={0.08}>
          <div className="mt-8 sm:mt-10 rounded-lg border border-stone-300/80 bg-white p-4 sm:p-6 shadow-xs">
            <div className="flex flex-col gap-1 border-b border-stone-200 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <p className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#991B1B] uppercase">
                  Guiding Legacy
                </p>
                <h2 className="font-display text-lg sm:text-2xl font-bold text-stone-900">
                  Shaheed Muhammad Ishaque Saqi
                </h2>
              </div>
              <p className="text-[11px] sm:text-xs font-medium text-stone-600">
                APCA Shaheed Saaqi Pakistan
              </p>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
              <div className="rounded-md border border-stone-200 bg-[#EDEFEE]/70 p-3.5 sm:p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F5132]">
                  Our Mission
                </p>
                <p className="mt-1.5 text-xs sm:text-sm font-medium leading-relaxed text-stone-900">
                  To protect the self-respect/dignity of the public servants.
                </p>
              </div>

              <div className="rounded-md border border-stone-200 bg-[#EDEFEE]/70 p-3.5 sm:p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F5132]">
                  Our Manifesto
                </p>
                <p className="mt-1.5 text-xs sm:text-sm font-medium leading-relaxed text-stone-900">
                  To strengthen and protect Government Institutions &amp; Departments.
                </p>
              </div>

              <div className="rounded-md border border-stone-200 bg-[#EDEFEE]/70 p-3.5 sm:p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F5132]">
                  Our Struggle
                </p>
                <p className="mt-1.5 text-xs sm:text-sm font-medium leading-relaxed text-stone-900">
                  To improve the economic status of public servants.
                </p>
              </div>
            </div>
          </div>
        </RevealBlock>

        {/* Full-width 4-column Institutional Operational Strip */}
        <RevealBlock delay={0.1}>
          <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-4 border-t border-stone-300/80 pt-6 sm:pt-8 lg:grid-cols-4">
            <div className="rounded-md border border-stone-300/80 bg-white p-3 sm:p-4">
              <p className="text-[11px] sm:text-xs font-medium text-stone-500">Recognition</p>
              <p className="mt-0.5 font-mono text-xs sm:text-base font-semibold text-stone-900 tabular-nums">
                17/7/75-F-I (1974)
              </p>
              <p className="mt-0.5 hidden sm:block text-xs text-stone-600">
                Article 17(1) · Govt. of Pakistan
              </p>
            </div>

            <div className="rounded-md border border-stone-300/80 bg-white p-3 sm:p-4">
              <p className="text-[11px] sm:text-xs font-medium text-stone-500">Standing</p>
              <p className="mt-0.5 font-display text-xs sm:text-base font-bold text-stone-900 tabular-nums">
                30+ Years Active
              </p>
              <p className="mt-0.5 hidden sm:block text-xs text-stone-600">
                Nationwide Advocacy Across Pakistan
              </p>
            </div>

            <div className="rounded-md border border-stone-300/80 bg-white p-3 sm:p-4">
              <p className="text-[11px] sm:text-xs font-medium text-stone-500">Updates</p>
              <p className="mt-0.5 font-mono text-xs sm:text-base font-semibold text-stone-900 tabular-nums">
                {circularCount} Circulars · {newsCount} News
              </p>
              <p className="mt-0.5 hidden sm:block text-xs text-stone-600">
                Updated by Admin
              </p>
            </div>

            <div className="rounded-md border border-stone-300/80 bg-white p-3 sm:p-4 min-w-0">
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

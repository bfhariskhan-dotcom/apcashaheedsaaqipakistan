import { ArrowLeft } from 'lucide-react';
import type { OfficeBearer, PageView, SiteSettings } from '../types';
import { ApcaEmblem } from './ApcaEmblem';
import { SiteImage } from './SiteImage';
import { SITE_IMAGES } from '../assets/siteImages';

interface PageBackBarProps {
  onBackHome: () => void;
}

function PageBackBar({ onBackHome }: PageBackBarProps) {
  return (
    <div className="mb-8">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F5132] hover:underline underline-offset-4"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Home</span>
      </button>
    </div>
  );
}

interface StaticPageProps {
  siteSettings: SiteSettings;
  officeBearers?: OfficeBearer[];
  onNavigatePage: (page: PageView, sectionId?: string) => void;
}

export function AboutUsPage({
  siteSettings,
  officeBearers = [],
  onNavigatePage,
}: StaticPageProps) {
  return (
    <article className="bg-[#EDEFEE] border-b border-stone-300/80">
      <div className="mx-auto max-w-[960px] px-4 py-12 sm:px-6 lg:py-16">
        <PageBackBar onBackHome={() => onNavigatePage('home', 'overview')} />

        <div className="flex flex-col gap-6 border-b border-stone-300/80 pb-8 sm:flex-row sm:items-center">
          <ApcaEmblem size="lg" />
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#0F5132] uppercase">
              About Us · Institutional Charter
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              All Pakistan Clerks Association (APCA) Shaheed Saaqi Pakistan
            </h1>
            <p className="text-sm text-stone-600">
              All Pakistan Central Secretariat · Over 30 Years of Active Service
            </p>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-lg border border-stone-300/80 bg-white">
          <SiteImage
            src={SITE_IMAGES.heritagePakistanCivic}
            alt="Pakistani Civic Administrative Heritage"
            fallbackTitle="APCA Shaheed Saaqi Pakistan"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <div className="mt-8 rounded-lg border border-stone-300/80 bg-white p-5 sm:p-6 space-y-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#991B1B] uppercase">
              Guiding Legacy
            </p>
            <h2 className="mt-0.5 font-display text-2xl font-bold text-stone-900">
              Shaheed Muhammad Ishaque Saqi
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-md border border-stone-200 bg-[#EDEFEE]/70 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F5132]">
                Our Mission
              </p>
              <p className="mt-1.5 text-sm font-medium text-stone-900 leading-relaxed">
                To protect the self-respect/dignity of the public servants.
              </p>
            </div>
            <div className="rounded-md border border-stone-200 bg-[#EDEFEE]/70 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F5132]">
                Our Manifesto
              </p>
              <p className="mt-1.5 text-sm font-medium text-stone-900 leading-relaxed">
                To strengthen and protect Government Institutions &amp; Departments.
              </p>
            </div>
            <div className="rounded-md border border-stone-200 bg-[#EDEFEE]/70 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F5132]">
                Our Struggle
              </p>
              <p className="mt-1.5 text-sm font-medium text-stone-900 leading-relaxed">
                To improve the economic status of public servants.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-stone-700 max-w-prose">
          <p>
            All Pakistan Clerks Association (APCA) Shaheed Saaqi Pakistan is a constitutionally
            recognized representative organization dedicated to safeguarding the dignity, service
            rights, pay parity, and welfare of clerical and ministerial employees across Pakistan.
          </p>

          <p>
            Operating in accordance with <strong>Article 17 (1)</strong> of the Constitution of the
            Islamic Republic of Pakistan and formally recognized by the Government of Pakistan,
            Cabinet Secretariat Establishment Division, vide{' '}
            <strong className="font-mono">Letter No. 17/7/75-F-I</strong>, Islamabad, dated{' '}
            <strong className="font-mono">09-04-1974</strong>, our organization carries more than
            thirty years of uninterrupted grassroots and nationwide advocacy.
          </p>

          <h2 className="pt-4 font-display text-2xl font-bold text-stone-900">
            Our Core Mandate &amp; Provincial Coordination
          </h2>
          <ul className="list-disc pl-5 space-y-2.5 text-sm sm:text-base">
            <li>
              Protecting seniority, time-scale promotions, and Departmental Promotion Committee
              (DPC) rights for Junior Clerks, Senior Clerks, Assistants, and allied ministerial
              staff.
            </li>
            <li>
              Representing clerical cadres across the National Assembly of Pakistan (Islamabad) and
              the five Assemblies (Sindh, Punjab, Balochistan, Khyber Pakhtunkhwa, and
              Gilgit-Baltistan) regarding pay-scale upgradation, secretariat parity allowances,
              medical/house rent revisions, and benevolent fund protections.
            </li>
            <li>
              Publishing verified notifications, official letters, and provincial circulars so
              every district unit stays aligned with central directives.
            </li>
            <li>
              Maintaining a transparent, CNIC-verified membership registry enabling District
              Presidents and Secretaries General to support members in service matters.
            </li>
          </ul>

          {officeBearers.length > 0 && (
            <>
              <h2 className="pt-4 font-display text-2xl font-bold text-stone-900">
                Central &amp; Provincial Leadership
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {officeBearers.map((leader) => (
                  <div
                    key={leader.id}
                    className="rounded-lg border border-stone-300/80 bg-white p-4 text-sm"
                  >
                    <p className="text-xs font-semibold text-[#0F5132]">{leader.wing}</p>
                    <p className="mt-0.5 font-display font-bold text-stone-900">{leader.name}</p>
                    <p className="text-xs text-stone-600">{leader.designation}</p>
                    <p className="mt-1 font-mono text-xs text-stone-800">{leader.phone}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          <h2 className="pt-4 font-display text-2xl font-bold text-stone-900">
            Secretariat Contact Information
          </h2>
          <div className="rounded-lg border border-stone-300/80 bg-white p-5 text-sm space-y-1.5">
            <p>
              <strong>Official Domain:</strong>{' '}
              <span className="font-mono">{siteSettings.domainName}</span>
            </p>
            <p>
              <strong>Official Email:</strong>{' '}
              <a
                href={`mailto:${siteSettings.officialEmail}`}
                className="text-[#0F5132] hover:underline"
              >
                {siteSettings.officialEmail}
              </a>
            </p>
            <p>
              <strong>Phone / WhatsApp Helpline:</strong>{' '}
              <a
                href={`tel:${siteSettings.phoneHelpline.replace(/\s+/g, '')}`}
                className="font-mono text-[#0F5132] hover:underline"
              >
                {siteSettings.phoneHelpline}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4 border-t border-stone-200 pt-6">
          <button
            type="button"
            onClick={() => onNavigatePage('home', 'membership')}
            className="rounded-md bg-[#0F5132] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3D26]"
          >
            Complete Membership Form
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('home', 'circulars')}
            className="rounded-md border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 hover:bg-stone-50"
          >
            View Official Circulars
          </button>
        </div>
      </div>
    </article>
  );
}

export function PrivacyPolicyPage({ siteSettings, onNavigatePage }: StaticPageProps) {
  return (
    <article className="bg-[#EDEFEE] border-b border-stone-300/80">
      <div className="mx-auto max-w-[960px] px-4 py-12 sm:px-6 lg:py-16">
        <PageBackBar onBackHome={() => onNavigatePage('home', 'overview')} />

        <div className="border-b border-stone-200 pb-6 space-y-2">
          <p className="text-xs font-semibold tracking-wider text-[#0F5132] uppercase">
            Legal &amp; Data Protection
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="font-mono text-xs text-stone-500">
            Effective Date: December 2026 · {siteSettings.domainName}
          </p>
        </div>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-stone-700 sm:text-base max-w-prose">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-stone-900">
              1. Information We Collect
            </h2>
            <p>
              When you submit an official APCA Shaheed Saaqi Membership Form through our portal, we
              collect only the particulars required on the association&apos;s official registration
              form: CNIC number, District, Province, Full Name, Father&apos;s Name with Caste,
              Designation, Date of Birth, Date of Appointment, Department &amp; Posting Address,
              Residential Address, Office/Mobile WhatsApp contact numbers, optional Email, Blood
              Group, Passport Photograph, CNIC Copy, and Applicant Signature.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-stone-900">
              2. How Your Information Is Used
            </h2>
            <p>
              Submitted membership records are used strictly by authorized Office Bearers of APCA
              Shaheed Saaqi Pakistan to verify member eligibility, allocate official 6-digit
              Membership Numbers, maintain district registries, and coordinate clerical staff
              welfare or service-matter assistance.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-stone-900">
              3. Confidentiality &amp; Non-Disclosure
            </h2>
            <p>
              We do not sell, rent, or distribute applicant CNIC numbers, contact details,
              photographs, or residential addresses to third-party marketers or commercial entities.
              Access to submitted membership applications is restricted to authenticated Secretariat
              administrators.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-stone-900">
              4. Record Updates &amp; Inquiries
            </h2>
            <p>
              Members may request corrections or removal of their registration records by contacting
              the Central Secretariat at{' '}
              <a
                href={`mailto:${siteSettings.officialEmail}`}
                className="text-[#0F5132] hover:underline"
              >
                {siteSettings.officialEmail}
              </a>{' '}
              or via WhatsApp at <span className="font-mono">{siteSettings.phoneHelpline}</span>.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}

export function TermsConditionsPage({ siteSettings, onNavigatePage }: StaticPageProps) {
  return (
    <article className="bg-[#EDEFEE] border-b border-stone-300/80">
      <div className="mx-auto max-w-[960px] px-4 py-12 sm:px-6 lg:py-16">
        <PageBackBar onBackHome={() => onNavigatePage('home', 'overview')} />

        <div className="border-b border-stone-300/80 pb-6 space-y-2">
          <p className="text-xs font-semibold tracking-wider text-[#0F5132] uppercase">
            Memorandum &amp; Portal Rules
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="font-mono text-xs text-stone-500">
            APCA Shaheed Saaqi Pakistan · {siteSettings.domainName}
          </p>
        </div>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-stone-700 sm:text-base max-w-prose">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-stone-900">
              1. Compliance with Association Memorandum &amp; By-Laws
            </h2>
            <p>
              Every applicant who submits the APCA Shaheed Saaqi Pakistan Membership Form agrees to
              abide by all contents of the Memorandum of the Association and all By-laws
              promulgated from time to time in accordance with Article 17(1) of the Constitution of
              Pakistan.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-stone-900">
              2. Accuracy of Bio-Data &amp; Service Particulars
            </h2>
            <p>
              Applicants affirm that their CNIC number, designation, date of appointment, and
              departmental posting particulars are genuine and accurate. Submitting false or
              forged identification documents invalidates membership eligibility.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-stone-900">
              3. Issuance of Membership Numbers
            </h2>
            <p>
              Online form submission generates an Application Reference ID for tracking. Official
              membership becomes active upon verification and allocation of a 6-digit Membership
              Number by the President / Secretary General or authorized Office Bearer.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-stone-900">
              4. Official Notifications, Letters &amp; Circulars
            </h2>
            <p>
              Official notifications, press releases, and departmental circulars published on this
              portal carry formal reference numbers. Unauthorized alteration or misrepresentation of
              association letterhead documents is strictly prohibited.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-stone-900">
              5. Contact &amp; Grievance Redressal
            </h2>
            <p>
              For official inquiries regarding membership terms or circular verification, please
              email{' '}
              <a
                href={`mailto:${siteSettings.officialEmail}`}
                className="text-[#0F5132] hover:underline"
              >
                {siteSettings.officialEmail}
              </a>{' '}
              or contact <span className="font-mono">{siteSettings.phoneHelpline}</span>.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}

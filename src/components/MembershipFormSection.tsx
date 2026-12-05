import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  CheckCircle2,
  Eye,
  FileCheck,
  MessageCircle,
  Printer,
  Upload,
} from 'lucide-react';
import type { MembershipApplication, MembershipPayload, SiteSettings } from '../types';
import { formatCnic } from '../utils/imageCompress';
import { uploadImageAsset } from '../utils/imgbbUpload';
import { submitMembershipToFirestore } from '../services/portalFirestore';
import { PrintableMembershipSheet } from './PrintableMembershipSheet';
import { RevealBlock } from './ScrollAndCursorFX';

const PROVINCES = [
  'Sindh Assembly',
  'Punjab Assembly',
  'Balochistan Assembly',
  'Khyber Pakhtunkhwa Assembly',
  'Gilgit-Baltistan Assembly',
  'National Assembly Pakistan (Islamabad)',
];

const DISTRICT_SUGGESTIONS = [
  'Karachi',
  'Hyderabad',
  'Sukkur',
  'Larkana',
  'Mirpurkhas',
  'Shaheed Benazirabad',
  'Jamshoro',
  'Thatta',
  'Badin',
  'Dadu',
  'Khairpur',
  'Shikarpur',
  'Jacobabad',
  'Ghotki',
  'Tharparkar',
  'Umerkot',
  'Sanghar',
  'Tando Allahyar',
  'Tando Muhammad Khan',
  'Matiari',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Multan',
  'Peshawar',
  'Quetta',
  'Gilgit',
  'Skardu',
];

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const INITIAL_FORM: MembershipPayload = {
  cnic: '',
  district: '',
  province: 'Sindh Assembly',
  name: '',
  fatherNameWithCaste: '',
  designation: '',
  dateOfBirth: '',
  dateOfAppointment: '',
  departmentAddress: '',
  residentialAddress: '',
  officePhone: '',
  mobileWhatsApp: '',
  email: '',
  bloodGroup: '',
  signatureName: '',
  declarationAccepted: false,
  cnicCopyDataUrl: undefined,
  photoDataUrl: undefined,
};

function toWhatsAppDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '923313401806';
  if (digits.startsWith('0')) return `92${digits.slice(1)}`;
  return digits;
}

function buildWhatsAppMembershipUrl(
  data: MembershipPayload,
  whatsappNumber: string,
  applicationRef?: string
): string {
  const lines = [
    '*ALL PAKISTAN CLERKS ASSOCIATION (APCA) SHAHEED SAAQI PAKISTAN*',
    '*MEMBERSHIP FORM*',
    applicationRef ? `Ref: ${applicationRef}` : '',
    `CNIC #: ${formatCnic(data.cnic) || '-'}`,
    `District: ${data.district || '-'} | Assembly / Province: ${data.province || '-'}`,
    `01. Name: ${data.name || '-'}`,
    `02. Father's Name (Caste): ${data.fatherNameWithCaste || '-'}`,
    `03. Designation: ${data.designation || '-'}`,
    `04. Date of Birth: ${data.dateOfBirth || '-'}`,
    `05. Date of Appointment: ${data.dateOfAppointment || '-'}`,
    `06. Dept & Posting Address: ${data.departmentAddress || '-'}`,
    `07. Residential Address: ${data.residentialAddress || '-'}`,
    `08. Office Tel: ${data.officePhone || '-'}`,
    `09. Mobile / WhatsApp: ${data.mobileWhatsApp || '-'}`,
    `10. Email: ${data.email || '-'}`,
    `11. Blood Group: ${data.bloodGroup || '-'}`,
    data.photoDataUrl && data.photoDataUrl.startsWith('https://')
      ? `Photo Link: ${data.photoDataUrl}`
      : '',
    data.cnicCopyDataUrl && data.cnicCopyDataUrl.startsWith('https://')
      ? `CNIC Copy Link: ${data.cnicCopyDataUrl}`
      : '',
    `Signature: ${data.signatureName || '-'}`,
  ].filter(Boolean);

  return `https://wa.me/${toWhatsAppDigits(whatsappNumber)}?text=${encodeURIComponent(lines.join('\n'))}`;
}

interface MembershipFormSectionProps {
  siteSettings: SiteSettings;
  onSubmitted?: (record: MembershipApplication) => void;
}

export function MembershipFormSection({
  siteSettings,
  onSubmitted,
}: MembershipFormSectionProps) {
  const [form, setForm] = useState<MembershipPayload>(INITIAL_FORM);
  const [viewMode, setViewMode] = useState<'form' | 'preview'>('form');
  const [submitting, setSubmitting] = useState(false);
  const [uploadingField, setUploadingField] = useState<
    'cnicCopyDataUrl' | 'photoDataUrl' | null
  >(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<MembershipApplication | null>(null);

  const updateField = <K extends keyof MembershipPayload>(
    key: K,
    value: MembershipPayload[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleCnicChange = (e: ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 13);
    updateField('cnic', digits);
  };

  const handleImageUpload = async (
    e: ChangeEvent<HTMLInputElement>,
    field: 'cnicCopyDataUrl' | 'photoDataUrl'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingField(field);
    try {
      const maxW = field === 'photoDataUrl' ? 600 : 1200;
      const result = await uploadImageAsset(file, {
        maxWidth: maxW,
        quality: 0.84,
        imgbbApiKey: siteSettings.imgbbApiKey,
      });
      updateField(field, result.url);
      setErrorMsg(null);
    } catch {
      setErrorMsg('Could not read the selected image. Please choose JPG or PNG.');
    } finally {
      setUploadingField(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!/^\d{13}$/.test(form.cnic)) {
      setErrorMsg('Please enter all 13 digits of your CNIC (e.g. 41201-1234567-1).');
      return;
    }
    if (!form.declarationAccepted) {
      setErrorMsg('Please tick the declaration box before saving.');
      return;
    }

    setSubmitting(true);
    try {
      try {
        // 1. Primary cloud submission -> Firebase Firestore
        const firestoreRecord = await submitMembershipToFirestore(form);
        setSubmittedRecord(firestoreRecord);
        onSubmitted?.(firestoreRecord);
        return;
      } catch {
        // Fall through to Node backend or browser fallback if Firestore rules aren't published yet
      }

      try {
        const res = await fetch('/api/memberships', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        const contentType = res.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const data = await res.json();
          if (!res.ok) {
            setErrorMsg(data.error || 'Please check all required fields and try again.');
            return;
          }
          setSubmittedRecord(data as MembershipApplication);
          onSubmitted?.(data as MembershipApplication);
          return;
        }
        throw new Error('STATIC_HOST');
      } catch {
        // Static-hosting fallback
        try {
          const storageKey = 'apca_local_memberships';
          const existingRaw = localStorage.getItem(storageKey);
          const existing: MembershipApplication[] = existingRaw ? JSON.parse(existingRaw) : [];
          const seq = String(existing.length + 1).padStart(4, '0');
          const localRecord: MembershipApplication = {
            ...form,
            id: `mem-local-${Date.now()}`,
            applicationRef: `APCA-${new Date().getFullYear()}-${seq}`,
            membershipNo: '',
            status: 'pending',
            submittedAt: new Date().toISOString(),
          };
          localStorage.setItem(storageKey, JSON.stringify([localRecord, ...existing]));
          setSubmittedRecord(localRecord);
          onSubmitted?.(localRecord);
        } catch {
          setErrorMsg('Could not save membership form. You can still send it on WhatsApp.');
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setForm(INITIAL_FORM);
    setViewMode('form');
    setErrorMsg(null);
  };

  if (submittedRecord) {
    const whatsappSubmitUrl = buildWhatsAppMembershipUrl(
      submittedRecord,
      siteSettings.whatsappNumber,
      submittedRecord.applicationRef
    );
    return (
      <section id="membership" className="border-b border-stone-300/80 bg-[#EDEFEE]">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
          <div className="no-print mb-6 rounded-lg border border-[#0F5132]/30 bg-white p-4 sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6 text-[#0F5132] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-stone-900">
                    Membership Form Saved
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-stone-700">
                    Ref:{' '}
                    <span className="font-mono font-bold text-[#0F5132]">
                      {submittedRecord.applicationRef}
                    </span>{' '}
                    · Saved on website
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={whatsappSubmitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0F5132] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#0B3D26]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-stone-800 hover:bg-stone-50"
                >
                  <Printer className="h-4 w-4" />
                  <span>Print</span>
                </button>
                <a
                  href={siteSettings.whatsappChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0F5132] hover:bg-stone-50"
                >
                  <span>WhatsApp Channel</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-md border border-stone-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-stone-700 hover:bg-stone-50"
                >
                  New Form
                </button>
              </div>
            </div>
          </div>

          <PrintableMembershipSheet
            data={submittedRecord}
            applicationRef={submittedRecord.applicationRef}
            membershipNo={submittedRecord.membershipNo}
          />
        </div>
      </section>
    );
  }

  const directWhatsAppUrl = buildWhatsAppMembershipUrl(form, siteSettings.whatsappNumber);

  return (
    <section id="membership" className="border-b border-stone-300/80 bg-[#EDEFEE]">
      <div className="mx-auto max-w-[1200px] px-4 py-9 sm:px-6 sm:py-14">
        <RevealBlock>
          <div className="no-print flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-1.5">
              <p className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#0F5132] uppercase">
                Quick Registration · Columns 01–11
              </p>
              <h2
                className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                APCA Membership Form
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-stone-600">
                Simple step-by-step form. Save directly on the website or send via WhatsApp.
              </p>
            </div>

            <div
              className="flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-100 p-1 w-fit"
              role="tablist"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'form'}
                onClick={() => setViewMode('form')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'form'
                    ? 'bg-white text-[#0F5132] shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Fill Form
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'preview'}
                onClick={() => setViewMode('preview')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'preview'
                    ? 'bg-white text-[#0F5132] shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Paper Preview</span>
              </button>
            </div>
          </div>
        </RevealBlock>

        {viewMode === 'preview' ? (
          <div className="mt-5 space-y-4">
            <div className="no-print flex flex-wrap items-center justify-between gap-2 rounded-md border border-stone-300/80 bg-white px-3.5 py-2.5 text-xs text-stone-700">
              <button
                type="button"
                onClick={() => setViewMode('form')}
                className="font-semibold text-[#0F5132] hover:underline"
              >
                ← Edit Form
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded border border-stone-300 bg-white px-3 py-1 font-semibold text-stone-800 hover:bg-stone-50"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print</span>
              </button>
            </div>

            <PrintableMembershipSheet data={form} />

            <div className="no-print flex flex-wrap items-center justify-between gap-2.5 rounded-md border border-stone-300/80 bg-white p-3.5">
              <button
                type="button"
                onClick={() => setViewMode('form')}
                className="rounded-md border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50"
              >
                ← Back to Edit Form
              </button>
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#0F5132] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B3D26]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Send on WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="no-print mt-6 space-y-5">
            {errorMsg && (
              <div
                role="alert"
                className="rounded-md border border-[#991B1B]/40 bg-red-50 px-4 py-3 text-xs sm:text-sm font-medium text-[#991B1B]"
              >
                {errorMsg}
              </div>
            )}

            {/* Step 1: CNIC, District & Province */}
            <div className="rounded-lg border border-stone-300/80 bg-white p-4 sm:p-6">
              <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[#0F5132]">
                Step 1 · Identity &amp; Location
              </p>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                <div className="md:col-span-6">
                  <label
                    htmlFor="member-cnic"
                    className="block text-xs font-semibold text-stone-700"
                  >
                    CNIC # (13 Digits) <span className="text-[#991B1B]">*</span>
                  </label>
                  <input
                    id="member-cnic"
                    type="text"
                    inputMode="numeric"
                    required
                    value={formatCnic(form.cnic)}
                    onChange={handleCnicChange}
                    placeholder="41201-1234567-1"
                    className="mt-1.5 w-full rounded-md border border-stone-300 bg-white px-3 py-2 font-mono text-sm sm:text-base tracking-wider text-stone-900 placeholder:text-stone-400 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                  />
                  {/* Compact CNIC Digit Boxes */}
                  <div className="mt-2 hidden sm:flex flex-wrap items-center gap-0.5 font-mono text-xs tabular-nums">
                    {Array.from({ length: 13 }, (_, idx) => (
                      <span key={idx} className="inline-flex items-center">
                        <span className="inline-flex h-5 w-4 items-center justify-center rounded-xs border border-stone-300 bg-white text-[11px] font-semibold text-stone-800">
                          {form.cnic[idx] || ''}
                        </span>
                        {(idx === 4 || idx === 11) && (
                          <span className="mx-0.5 text-stone-500">-</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-3">
                  <label
                    htmlFor="member-district"
                    className="block text-xs font-semibold text-stone-700"
                  >
                    District <span className="text-[#991B1B]">*</span>
                  </label>
                  <input
                    id="member-district"
                    type="text"
                    list="pakistan-districts"
                    required
                    value={form.district}
                    onChange={(e) => updateField('district', e.target.value)}
                    placeholder="Type or select district"
                    className="mt-1.5 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs sm:text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                  />
                  <datalist id="pakistan-districts">
                    {DISTRICT_SUGGESTIONS.map((d) => (
                      <option key={d} value={d} />
                    ))}
                  </datalist>
                </div>

                <div className="md:col-span-3">
                  <label
                    htmlFor="member-province"
                    className="block text-xs font-semibold text-stone-700"
                  >
                    Assembly / Province <span className="text-[#991B1B]">*</span>
                  </label>
                  <select
                    id="member-province"
                    required
                    value={form.province}
                    onChange={(e) => updateField('province', e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs sm:text-sm text-stone-900 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                  >
                    {PROVINCES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Step 2: Columns 01–11 Clean 2-Column Grid */}
            <div className="rounded-lg border border-stone-200 bg-white p-4 sm:p-6">
              <p className="mb-4 text-xs font-bold uppercase tracking-wide text-[#0F5132]">
                Step 2 · Member Particulars (01 – 11)
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="col-01" className="block text-xs font-semibold text-stone-800">
                    01. Name <span className="text-[#991B1B]">*</span>
                  </label>
                  <input
                    id="col-01"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Full Name as per CNIC"
                    className="mt-1.5 w-full rounded-md border border-stone-300 px-3 py-2 text-xs sm:text-sm text-stone-900 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                  />
                </div>

                <div>
                  <label htmlFor="col-02" className="block text-xs font-semibold text-stone-800">
                    02. Father&apos;s Name with Caste <span className="text-[#991B1B]">*</span>
                  </label>
                  <input
                    id="col-02"
                    type="text"
                    required
                    value={form.fatherNameWithCaste}
                    onChange={(e) => updateField('fatherNameWithCaste', e.target.value)}
                    placeholder="Father's name and caste"
                    className="mt-1.5 w-full rounded-md border border-stone-300 px-3 py-2 text-xs sm:text-sm text-stone-900 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                  />
                </div>

                <div>
                  <label htmlFor="col-03" className="block text-xs font-semibold text-stone-800">
                    03. Designation <span className="text-[#991B1B]">*</span>
                  </label>
                  <input
                    id="col-03"
                    type="text"
                    required
                    value={form.designation}
                    onChange={(e) => updateField('designation', e.target.value)}
                    placeholder="e.g. Junior Clerk / Senior Clerk / Assistant"
                    className="mt-1.5 w-full rounded-md border border-stone-300 px-3 py-2 text-xs sm:text-sm text-stone-900 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                  />
                </div>

                <div>
                  <label htmlFor="col-09" className="block text-xs font-semibold text-stone-800">
                    09. Mobile / WhatsApp No. <span className="text-[#991B1B]">*</span>
                  </label>
                  <input
                    id="col-09"
                    type="tel"
                    required
                    value={form.mobileWhatsApp}
                    onChange={(e) => updateField('mobileWhatsApp', e.target.value)}
                    placeholder="03XX-XXXXXXX"
                    className="mt-1.5 w-full rounded-md border border-stone-300 px-3 py-2 font-mono text-xs sm:text-sm text-stone-900 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                  />
                </div>

                <div>
                  <label htmlFor="col-04" className="block text-xs font-semibold text-stone-800">
                    04. Date of Birth <span className="text-[#991B1B]">*</span>
                  </label>
                  <input
                    id="col-04"
                    type="date"
                    required
                    value={form.dateOfBirth}
                    onChange={(e) => updateField('dateOfBirth', e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-stone-300 px-3 py-2 font-mono text-xs sm:text-sm text-stone-900 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                  />
                </div>

                <div>
                  <label htmlFor="col-05" className="block text-xs font-semibold text-stone-800">
                    05. Date of Appointment <span className="text-[#991B1B]">*</span>
                  </label>
                  <input
                    id="col-05"
                    type="date"
                    required
                    value={form.dateOfAppointment}
                    onChange={(e) => updateField('dateOfAppointment', e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-stone-300 px-3 py-2 font-mono text-xs sm:text-sm text-stone-900 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="col-06" className="block text-xs font-semibold text-stone-800">
                    06. Department &amp; Place of Posting with Full Postal Address{' '}
                    <span className="text-[#991B1B]">*</span>
                  </label>
                  <input
                    id="col-06"
                    type="text"
                    required
                    value={form.departmentAddress}
                    onChange={(e) => updateField('departmentAddress', e.target.value)}
                    placeholder="Department name, office, and postal address"
                    className="mt-1.5 w-full rounded-md border border-stone-300 px-3 py-2 text-xs sm:text-sm text-stone-900 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="col-07" className="block text-xs font-semibold text-stone-800">
                    07. Full Residential Postal Address <span className="text-[#991B1B]">*</span>
                  </label>
                  <input
                    id="col-07"
                    type="text"
                    required
                    value={form.residentialAddress}
                    onChange={(e) => updateField('residentialAddress', e.target.value)}
                    placeholder="House / Street / Mohalla, City, District"
                    className="mt-1.5 w-full rounded-md border border-stone-300 px-3 py-2 text-xs sm:text-sm text-stone-900 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                  />
                </div>

                <div>
                  <label htmlFor="col-08" className="block text-xs font-semibold text-stone-800">
                    08. Office Telephone No. (Optional)
                  </label>
                  <input
                    id="col-08"
                    type="tel"
                    value={form.officePhone}
                    onChange={(e) => updateField('officePhone', e.target.value)}
                    placeholder="e.g. 022-9200000"
                    className="mt-1.5 w-full rounded-md border border-stone-300 px-3 py-2 font-mono text-xs sm:text-sm text-stone-900 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                  />
                </div>

                <div>
                  <label htmlFor="col-10" className="block text-xs font-semibold text-stone-800">
                    10. Email Address (Optional)
                  </label>
                  <input
                    id="col-10"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="example@gmail.com"
                    className="mt-1.5 w-full rounded-md border border-stone-300 px-3 py-2 text-xs sm:text-sm text-stone-900 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="col-11" className="block text-xs font-semibold text-stone-800">
                    11. Blood Group (Optional — tap to select)
                  </label>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {BLOOD_GROUPS.map((bg) => {
                      const active = form.bloodGroup === bg;
                      return (
                        <button
                          key={bg}
                          type="button"
                          onClick={() => updateField('bloodGroup', active ? '' : bg)}
                          className={`rounded-md border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                            active
                              ? 'border-[#0F5132] bg-[#0F5132] text-white'
                              : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
                          }`}
                        >
                          {bg}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Documents & Declaration */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-stone-300/80 bg-white p-4">
                <p className="text-xs sm:text-sm font-semibold text-stone-900">
                  CNIC Copy (Optional / Recommended)
                </p>
                <label className="mt-2.5 inline-flex cursor-pointer items-center gap-2 rounded-md border border-stone-300 bg-[#EDEFEE]/60 px-3.5 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100">
                  <Upload className="h-3.5 w-3.5 text-[#0F5132]" />
                  <span>
                    {uploadingField === 'cnicCopyDataUrl'
                      ? 'Uploading...'
                      : form.cnicCopyDataUrl
                        ? 'Change CNIC Copy'
                        : 'Upload CNIC'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    disabled={uploadingField !== null}
                    onChange={(e) => handleImageUpload(e, 'cnicCopyDataUrl')}
                    className="sr-only"
                  />
                </label>
                {form.cnicCopyDataUrl && (
                  <div className="mt-2.5 flex items-center gap-2.5">
                    <img
                      src={form.cnicCopyDataUrl}
                      alt="Uploaded CNIC Copy"
                      className="h-12 w-20 rounded border border-stone-300 object-cover bg-white"
                    />
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F5132]">
                      <FileCheck className="h-3.5 w-3.5" />
                      Attached
                    </span>
                  </div>
                )}
              </div>

              <div className="rounded-lg border border-stone-300/80 bg-white p-4">
                <p className="text-xs sm:text-sm font-semibold text-stone-900">
                  Passport Photo (Optional / Recommended)
                </p>
                <label className="mt-2.5 inline-flex cursor-pointer items-center gap-2 rounded-md border border-stone-300 bg-[#EDEFEE]/60 px-3.5 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100">
                  <Upload className="h-3.5 w-3.5 text-[#0F5132]" />
                  <span>
                    {uploadingField === 'photoDataUrl'
                      ? 'Uploading...'
                      : form.photoDataUrl
                        ? 'Change Photo'
                        : 'Upload Photo'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    disabled={uploadingField !== null}
                    onChange={(e) => handleImageUpload(e, 'photoDataUrl')}
                    className="sr-only"
                  />
                </label>
                {form.photoDataUrl && (
                  <div className="mt-2.5 flex items-center gap-2.5">
                    <img
                      src={form.photoDataUrl}
                      alt="Uploaded Applicant Photograph"
                      className="h-12 w-10 rounded border border-stone-300 object-cover bg-white"
                    />
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F5132]">
                      <FileCheck className="h-3.5 w-3.5" />
                      Attached
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-lg border border-stone-300/80 bg-white p-4 sm:p-6 space-y-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={form.declarationAccepted}
                  onChange={(e) => updateField('declarationAccepted', e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-stone-400 text-[#0F5132] focus:ring-[#0F5132]"
                />
                <span className="text-xs sm:text-sm leading-relaxed text-stone-800">
                  I shall abide by all the contents of Memorandum of the Association (APCA
                  &lsquo;Shaheed Saqi&rsquo; Pakistan) &amp; all the By-laws promulgated therein
                  under from time to time.
                </span>
              </label>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="member-signature"
                      className="block text-xs font-semibold text-stone-700"
                    >
                      Applicant Signature <span className="text-[#991B1B]">*</span>
                    </label>
                    {form.name && form.signatureName !== form.name && (
                      <button
                        type="button"
                        onClick={() => updateField('signatureName', form.name)}
                        className="text-[11px] font-semibold text-[#0F5132] hover:underline"
                      >
                        Use My Name
                      </button>
                    )}
                  </div>
                  <input
                    id="member-signature"
                    type="text"
                    required
                    value={form.signatureName}
                    onChange={(e) => updateField('signatureName', e.target.value)}
                    placeholder="Type full name"
                    className="mt-1.5 w-full rounded-md border border-stone-300 bg-white px-3 py-2 font-display italic text-sm sm:text-base text-stone-900 focus:border-[#0F5132] focus:outline-none focus:ring-1 focus:ring-[#0F5132]"
                  />
                </div>

                <div className="lg:col-span-7 flex flex-wrap items-center gap-3 lg:justify-end">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 sm:flex-initial rounded-md bg-[#0F5132] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#0B3D26] disabled:opacity-60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
                  >
                    {submitting ? 'Saving...' : 'Save on Website'}
                  </button>

                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-md border border-[#0F5132] bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0F5132] hover:bg-[#0F5132]/5 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

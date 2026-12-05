import type { MembershipPayload } from '../types';
import { formatCnic } from '../utils/imageCompress';
import { ApcaEmblem } from './ApcaEmblem';

interface PrintableMembershipSheetProps {
  data: MembershipPayload;
  applicationRef?: string;
  membershipNo?: string;
}

export function PrintableMembershipSheet({
  data,
  applicationRef,
  membershipNo,
}: PrintableMembershipSheetProps) {
  const rawCnic = data.cnic.replace(/\D/g, '');
  const cnicClean = rawCnic.padEnd(13, ' ').slice(0, 13);
  const cnicBoxes = Array.from({ length: 13 }, (_, idx) => cnicClean[idx]?.trim() || '');
  const cnicPart1 = rawCnic.slice(0, 5).padEnd(5, '_');
  const cnicPart2 = rawCnic.slice(5, 12).padEnd(7, '_');
  const cnicPart3 = rawCnic.slice(12, 13).padEnd(1, '_');

  const memNoClean = (membershipNo || '').padEnd(6, ' ').slice(0, 6);
  const memNoBoxes = Array.from({ length: 6 }, (_, idx) => memNoClean[idx]?.trim() || '');

  const rows: Array<{ sr: string; label: string; value: string; optional?: boolean }> = [
    { sr: '01', label: 'Name', value: data.name },
    { sr: '02', label: "Father's Name with Caste", value: data.fatherNameWithCaste },
    { sr: '03', label: 'Designation', value: data.designation },
    { sr: '04', label: 'Date of Birth', value: data.dateOfBirth },
    { sr: '05', label: 'Date of Appointment', value: data.dateOfAppointment },
    {
      sr: '06',
      label: 'Department & Place of Posting with Full Postal Address',
      value: data.departmentAddress,
    },
    { sr: '07', label: 'Full Residential Postal Address', value: data.residentialAddress },
    { sr: '08', label: 'Office Telephone No. with code', value: data.officePhone || '', optional: true },
    { sr: '09', label: 'Mobile / WhatsApp No.', value: data.mobileWhatsApp },
    { sr: '10', label: 'Email Address if any', value: data.email || '', optional: true },
    { sr: '11', label: 'Blood Group', value: data.bloodGroup || '', optional: true },
  ];

  return (
    <div className="print-only-sheet mx-auto max-w-[820px] rounded-md border border-stone-300 bg-white p-3.5 text-stone-900 shadow-xs sm:p-8">
      {/* Header matching the official paper form */}
      <div className="text-center">
        <h2 className="font-display text-base font-extrabold tracking-tight text-[#14532D] sm:text-3xl">
          ALL PAKISTAN CLERKS ASSOCIATION
        </h2>
        <p className="mt-0.5 font-display text-xs font-extrabold tracking-tight sm:text-xl">
          <span className="text-[#14532D]">(APCA) </span>
          <span className="text-[#991B1B]">SHAHEED SAAQI </span>
          <span className="text-[#14532D]">PAKISTAN</span>
        </p>
        <p className="mx-auto mt-1.5 max-w-2xl text-[10px] font-medium leading-relaxed text-stone-700 sm:text-[11px]">
          In accordance with Article 17 (1) of the Constitution of the Islamic Republic of Pakistan,
          Recognized by the Government of Pakistan, Cabinet Secretariat Establishment Division,
          vide letter No. 17/7/75-F-I, Islamabad, dated 09-04-1974
        </p>

        <div className="mt-2.5 flex items-center justify-center gap-3 sm:gap-4">
          <ApcaEmblem size="sm" />
          {data.photoDataUrl && (
            <img
              src={data.photoDataUrl}
              alt="Applicant Passport Photograph"
              className="h-14 w-12 rounded-xs border border-stone-400 object-cover sm:h-16 sm:w-14"
            />
          )}
        </div>

        <div className="mt-2.5 border-y-2 border-stone-900 bg-[#EDEFEE] py-1 text-center text-xs font-bold tracking-[0.12em] text-stone-900 sm:bg-transparent sm:text-sm">
          MEMBERSHIP FORM
        </div>
      </div>

      {/* Mobile CNIC Card (cleanly formatted without wrapping digit boxes) */}
      <div className="mt-3 rounded border border-stone-300 bg-[#EDEFEE] p-2.5 sm:hidden print:hidden">
        <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-stone-600">
          <span>Member CNIC #</span>
          {applicationRef && (
            <span className="font-mono text-[#0F5132] normal-case">Ref: {applicationRef}</span>
          )}
        </div>
        <div className="mt-1.5 flex items-center gap-1 font-mono text-xs font-bold tabular-nums text-stone-950">
          <span className="rounded border border-stone-400 bg-white px-2 py-1 tracking-widest">
            {rawCnic ? formatCnic(rawCnic).split('-')[0] : cnicPart1}
          </span>
          <span className="text-stone-500">-</span>
          <span className="rounded border border-stone-400 bg-white px-2 py-1 tracking-widest">
            {rawCnic.length > 5 ? formatCnic(rawCnic).split('-')[1] || cnicPart2 : cnicPart2}
          </span>
          <span className="text-stone-500">-</span>
          <span className="rounded border border-stone-400 bg-white px-2 py-1">
            {rawCnic.length === 13 ? rawCnic[12] : cnicPart3}
          </span>
        </div>
      </div>

      {/* Desktop / Print CNIC Digit Boxes */}
      <div className="mt-3 hidden sm:flex print:flex flex-wrap items-center justify-between gap-2 border border-stone-800 px-2.5 py-1.5 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-bold">Member</span>
          <span className="border-x border-stone-400 px-2 font-mono font-semibold tracking-widest">
            CNIC #
          </span>
          <div className="flex items-center gap-0.5 font-mono font-bold tabular-nums">
            {cnicBoxes.map((digit, idx) => (
              <span key={idx} className="inline-flex items-center">
                <span className="inline-flex h-6 w-5 items-center justify-center border border-stone-700 text-xs">
                  {digit}
                </span>
                {(idx === 4 || idx === 11) && <span className="mx-0.5 font-bold">-</span>}
              </span>
            ))}
          </div>
        </div>
        {applicationRef && (
          <span className="font-mono text-[11px] font-semibold text-[#14532D]">
            Ref: {applicationRef}
          </span>
        )}
      </div>

      {/* Mobile Clean Paper Ledger (replaces cramped 3-column table on small screens) */}
      <div className="mt-2.5 space-y-2.5 sm:hidden print:hidden">
        <div className="grid grid-cols-2 divide-x divide-stone-300 rounded border border-stone-300 bg-white">
          <div className="p-2.5 min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-stone-500">
              District
            </p>
            <p className="mt-0.5 text-xs font-bold text-stone-950 break-words">
              {data.district || <span className="font-normal text-stone-400">Not filled</span>}
            </p>
          </div>
          <div className="p-2.5 min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-stone-500">
              Assembly / Province
            </p>
            <p className="mt-0.5 text-xs font-bold text-stone-950 break-words">
              {data.province || <span className="font-normal text-stone-400">Not filled</span>}
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded border border-stone-300 bg-white divide-y divide-stone-200">
          <div className="bg-stone-100 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-700">
            Member Particulars (SR# 01 – 11)
          </div>
          {rows.map((row) => (
            <div key={row.sr} className="px-3 py-2">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-[11px] font-bold text-[#0F5132] tabular-nums shrink-0">
                  {row.sr}
                </span>
                <span className="text-[11px] font-medium text-stone-600 leading-snug">
                  {row.label}
                </span>
              </div>
              <p className="mt-0.5 pl-6 text-[13px] font-semibold text-stone-950 break-words">
                {row.value ? (
                  row.value
                ) : (
                  <span className="text-xs font-normal text-stone-400">
                    {row.optional ? '—' : 'Not filled'}
                  </span>
                )}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop & Print Official 3-Column Paper Table */}
      <table className="mt-2 hidden w-full border-collapse border border-stone-800 text-xs sm:table print:table">
        <thead>
          <tr className="bg-stone-50">
            <th className="w-12 border border-stone-800 px-2 py-1.5 text-center font-bold">
              SR#
            </th>
            <th className="w-56 border border-stone-800 px-2 py-1.5 text-center font-bold">
              Description
            </th>
            <th className="border border-stone-800 px-2 py-1.5 text-center font-bold">
              To be filled by Member who are willing to Join All Pakistan Clerks Association (APCA)
            </th>
          </tr>
          <tr>
            <td colSpan={3} className="border border-stone-800 px-3 py-1.5 text-center font-semibold">
              District:{' '}
              <span className="inline-block min-w-32 border-b border-dotted border-stone-700 px-2 font-bold">
                {data.district || '____________'}
              </span>
              <span className="mx-4"></span>
              Assembly / Province:{' '}
              <span className="inline-block min-w-32 border-b border-dotted border-stone-700 px-2 font-bold">
                {data.province || '____________'}
              </span>
            </td>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.sr}>
              <td className="border border-stone-800 px-2 py-1.5 text-center font-mono font-semibold tabular-nums">
                {row.sr}
              </td>
              <td className="border border-stone-800 px-2.5 py-1.5 text-center font-medium text-stone-800">
                {row.label}
              </td>
              <td className="border border-stone-800 px-3 py-1.5 font-medium text-stone-950">
                {row.value || '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Declaration & Signature */}
      <p className="mt-3 rounded border border-stone-200 bg-[#EDEFEE] p-2.5 text-[11px] leading-relaxed text-stone-800 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
        I shall abide by all the contents of Memorandum of the Association (APCA &lsquo;Shaheed
        Saqi&rsquo; Pakistan) &amp; all the By-laws promulgated therein under from time to time. My
        Bio-data and service particulars as mentioned supra.
      </p>

      <div className="mt-3.5 flex flex-col gap-3 sm:mt-5 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div className="rounded border border-stone-200 bg-white p-2.5 text-[11px] text-stone-700 sm:border-0 sm:p-0">
          <p className="font-bold uppercase tracking-wide text-stone-800 sm:underline sm:normal-case">
            Attachments:
          </p>
          <ul className="mt-1 space-y-0.5">
            <li>
              • CNIC Copy:{' '}
              <span className={data.cnicCopyDataUrl ? 'font-semibold text-[#0F5132]' : 'text-stone-500'}>
                {data.cnicCopyDataUrl ? 'Attached' : 'Not attached'}
              </span>
            </li>
            <li>
              • Passport Photo:{' '}
              <span className={data.photoDataUrl ? 'font-semibold text-[#0F5132]' : 'text-stone-500'}>
                {data.photoDataUrl ? 'Attached' : 'Not attached'}
              </span>
            </li>
          </ul>
        </div>
        <div className="rounded border border-stone-200 bg-[#EDEFEE] p-2.5 text-center sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
          <p className="min-w-44 border-b border-stone-800 pb-1 font-display italic text-sm font-semibold text-stone-900">
            {data.signatureName || (
              <span className="not-italic text-xs font-normal text-stone-400">Pending signature</span>
            )}
          </p>
          <p className="mt-1 text-[11px] font-medium text-stone-600">(Applicant Signature)</p>
        </div>
      </div>

      {/* Office Use Box & Footer Seal */}
      <div className="mt-3.5 flex flex-col gap-3 border-t border-stone-300 pt-3 text-xs sm:mt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-stone-800">Membership No.</span>
          <div className="flex items-center gap-0.5 font-mono font-bold tabular-nums">
            {memNoBoxes.map((ch, i) => (
              <span
                key={i}
                className="inline-flex h-6 w-5 items-center justify-center border border-stone-700 text-xs sm:w-6"
              >
                {ch}
              </span>
            ))}
          </div>
          <span className="text-[11px] text-stone-500">(Office use)</span>
        </div>

        <div className="sm:text-right">
          <p className="text-[11px] font-semibold text-stone-800 sm:text-xs">
            President / Secretary General
          </p>
        </div>
      </div>

      {data.cnicCopyDataUrl && (
        <div className="mt-3.5 border-t border-dashed border-stone-300 pt-3">
          <p className="mb-1.5 text-[11px] font-semibold text-stone-600">
            Attached CNIC Copy:
          </p>
          <img
            src={data.cnicCopyDataUrl}
            alt="Applicant CNIC Copy"
            className="max-h-36 rounded border border-stone-300 object-contain sm:max-h-40"
          />
        </div>
      )}
    </div>
  );
}

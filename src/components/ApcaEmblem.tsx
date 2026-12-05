import { useState } from 'react';

export const APCA_EMBLEM_URL =
  'https://i.postimg.cc/d1y1nhGH/Whats-App-Image-2026-12-04-at-6-42-12-PM.jpg';

interface ApcaEmblemProps {
  size?: 'xs' | 'header' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ApcaEmblemProps['size']>, string> = {
  xs: 'w-11 aspect-[6/5]',
  header: 'w-16 sm:w-18 aspect-[6/5]',
  sm: 'w-16 aspect-[6/5]',
  md: 'w-24 aspect-[6/5]',
  lg: 'w-40 sm:w-48 aspect-[6/5]',
  xl: 'w-52 sm:w-60 aspect-[6/5]',
};

export function ApcaEmblem({ size = 'lg', className = '' }: ApcaEmblemProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div
        className={`${SIZE_CLASSES[size]} ${className} flex items-center justify-center rounded-md border border-[#0F5132]/25 bg-[#EDEFEE] p-1.5 shrink-0`}
        role="img"
        aria-label="All Pakistan Clerks Association (APCA) Shaheed Saaqi Pakistan Emblem"
      >
        <svg viewBox="0 0 200 200" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="94" fill="#FFFFFF" stroke="#0F5132" strokeWidth="4" />
          <circle cx="100" cy="100" r="84" fill="none" stroke="#111827" strokeWidth="1.5" />
          <path
            d="M 45 140 L 155 60 M 155 140 L 45 60"
            stroke="#0F5132"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="100" cy="100" r="36" fill="#FFFFFF" stroke="#991B1B" strokeWidth="2.5" />
          <path
            d="M 108 82 A 16 16 0 1 0 108 118 A 12 12 0 1 1 108 82 Z"
            fill="#0F5132"
          />
          <polygon
            points="114,93 116,98 121,98 117,101 118,106 114,103 110,106 111,101 107,98 112,98"
            fill="#0F5132"
          />
          <text
            x="100"
            y="164"
            textAnchor="middle"
            fill="#0F5132"
            fontSize="16"
            fontWeight="700"
            fontFamily="serif"
          >
            APCA
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`${SIZE_CLASSES[size]} ${className} overflow-hidden rounded-md bg-[#EDEFEE] ring-1 ring-stone-300/70 shadow-xs shrink-0 flex items-center justify-center`}
    >
      <img
        src={APCA_EMBLEM_URL}
        alt="All Pakistan Clerks Association (APCA) Shaheed Saaqi Pakistan Official Emblem"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover object-[50%_38%] origin-[50%_40%] scale-[1.10] select-none"
      />
    </div>
  );
}

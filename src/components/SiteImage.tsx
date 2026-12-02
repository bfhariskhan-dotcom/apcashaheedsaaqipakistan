import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SiteImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SiteImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: SiteImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-stone-100 to-stone-200 text-stone-500 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-6 w-6 text-stone-400" />
        {fallbackTitle && (
          <p className="mt-2 text-xs font-medium text-stone-600">{fallbackTitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

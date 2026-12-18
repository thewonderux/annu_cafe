import { useState } from 'react';
import { Flame } from 'lucide-react';

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export function FoodImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}: FoodImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1D1417] via-[#140E10] to-[#2A1410] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flame className="h-7 w-7 text-[#FF4D1C] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-[#FFF3E0]/80 line-clamp-2">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

import { useState } from 'react';
import { HeartHandshake } from 'lucide-react';
import { assetUrl } from '../utils/fisiozannaLogic';

interface ClinicImageProps {
  filename: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ClinicImage({
  filename,
  alt,
  className = '',
  loading = 'lazy',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F3F6FB] text-[#10214B]/60 p-6 text-center ${className}`}
      >
        <HeartHandshake className="w-8 h-8 mb-2 text-[#6E9F29]" aria-hidden="true" />
        <span className="text-xs font-medium leading-snug max-w-[180px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={assetUrl(filename)}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

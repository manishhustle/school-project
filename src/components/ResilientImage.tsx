import { useState } from 'react';
import { GraduationCap } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Centre Scolaire Georges Defour',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0C2340] to-[#163661] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <GraduationCap className="w-10 h-10 text-[#C98A1B] mb-3" strokeWidth={1.5} />
        <p className="font-display text-lg font-semibold tracking-tight">{fallbackTitle}</p>
        <p className="text-xs text-slate-300 mt-1">Nyamirambo, Kigali · Archdiocese of Kigali</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

import React, { useState } from 'react';
import { User } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackText?: string;
  fallbackBg?: string;
  cropZoom?: number;
  cropX?: number;
  cropY?: number;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackText,
  fallbackBg = '#334155',
  cropZoom = 1,
  cropX = 50,
  cropY = 50,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    const initials = (fallbackText || alt)
      .split(' ')
      .filter(Boolean)
      .slice(-2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');

    return (
      <div
        role="img"
        aria-label={alt}
        style={{ backgroundColor: fallbackBg }}
        className={`flex items-center justify-center text-white font-bold select-none ${className}`}
      >
        {initials ? (
          <span className="text-2xl tracking-tight">{initials}</span>
        ) : (
          <User className="w-1/2 h-1/2 opacity-90" />
        )}
      </div>
    );
  }

  const hasCrop = cropZoom !== 1 || cropX !== 50 || cropY !== 50;

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      draggable={false}
      onError={() => setHasError(true)}
      style={
        hasCrop
          ? {
              objectPosition: `${cropX}% ${cropY}%`,
              transform: `scale(${cropZoom})`,
              transformOrigin: `${cropX}% ${cropY}%`,
            }
          : undefined
      }
      className={className}
    />
  );
};

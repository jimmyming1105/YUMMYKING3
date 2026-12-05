import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  ariaHidden?: boolean;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  ariaHidden = false,
  fallbackLabel,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-light-surface-container text-light-on-surface-variant p-4 text-center ${className}`}
        aria-hidden={ariaHidden || undefined}
      >
        <span className="material-symbols-outlined text-[28px] text-light-primary/70" aria-hidden="true">
          inventory_2
        </span>
        {(fallbackLabel || alt) && !ariaHidden && (
          <span className="font-label text-label-sm text-light-on-surface-variant line-clamp-2">
            {fallbackLabel || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      aria-hidden={ariaHidden || undefined}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

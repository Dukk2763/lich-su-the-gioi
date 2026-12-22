import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
  hideOnError?: boolean;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  fallbackLabel,
  hideOnError = false,
  className = '',
  alt = '',
  onError,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    if (hideOnError) return null;
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'Tư liệu ảnh'}
        className={`flex flex-col items-center justify-center gap-1.5 bg-[#191815] border border-stone-800 text-stone-500 text-[11px] px-2 text-center select-none ${className}`}
      >
        <ImageOff className="w-4 h-4 opacity-70" />
        {fallbackLabel && <span className="truncate max-w-full">{fallbackLabel}</span>}
      </div>
    );
  }

  return (
    <img
      loading="lazy"
      decoding="async"
      alt={alt}
      className={className}
      onError={(e) => {
        setFailed(true);
        onError?.(e);
      }}
      {...rest}
    />
  );
};

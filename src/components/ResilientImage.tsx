import React, { useState } from 'react';
import { Droplets } from 'lucide-react';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
  wrapperClassName?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  wrapperClassName = '',
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'Rahelu Plumbing & Heating'}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAF4F9] to-[#D6E8F3] text-[#113453] p-6 text-center ${wrapperClassName} ${className}`}
      >
        <Droplets className="w-8 h-8 text-[#1765B3] mb-2" aria-hidden="true" />
        <span className="font-display font-bold text-sm tracking-tight">
          {fallbackLabel || alt || 'Rahelu Plumbing & Heating Ltd.'}
        </span>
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
      {...rest}
    />
  );
};

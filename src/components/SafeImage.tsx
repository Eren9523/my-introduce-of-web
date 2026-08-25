import React, { useState, useEffect } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  fallbackText?: string;
  showFallbackPlaceholder?: boolean;
}

export function SafeImage({
  src,
  fallbackSrc = '/logo.png',
  fallbackText,
  alt = 'Image',
  className = '',
  showFallbackPlaceholder = true,
  ...rest
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState<string | undefined>(src);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setHasError(false);
    setIsLoaded(false);
  }, [src]);

  const handleError = () => {
    if (currentSrc !== fallbackSrc && fallbackSrc) {
      // Try fallback source once
      setCurrentSrc(fallbackSrc);
    } else {
      setHasError(true);
    }
  };

  if (hasError && showFallbackPlaceholder) {
    return (
      <div 
        className={`flex flex-col items-center justify-center bg-slate-100 text-slate-400 p-4 rounded-xl border border-slate-200/80 ${className}`}
      >
        <ImageOff className="w-6 h-6 mb-1 opacity-50 text-indigo-400" />
        <span className="text-xs font-medium text-slate-500 line-clamp-1">{fallbackText || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      onError={handleError}
      onLoad={() => setIsLoaded(true)}
      referrerPolicy="no-referrer"
      loading="lazy"
      className={`${className} ${!isLoaded ? 'opacity-90 blur-[0.5px]' : 'opacity-100'} transition-opacity duration-300`}
      {...rest}
    />
  );
}

export default SafeImage;

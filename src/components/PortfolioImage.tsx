import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface PortfolioImageProps {
  src?: string;
  alt: string;
  title?: string;
  className?: string;
  aspectClass?: string;
}

export const PortfolioImage: React.FC<PortfolioImageProps> = ({
  src,
  alt,
  title,
  className = '',
  aspectClass = 'aspect-video',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`${aspectClass} w-full rounded-sm bg-gradient-to-br from-light-surface-container to-light-surface-container-high dark:from-dark-surface-container dark:to-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex flex-col items-center justify-center gap-2 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageIcon className="w-6 h-6 text-light-secondary dark:text-dark-secondary" aria-hidden="true" />
        {title && (
          <span className="font-body text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-[24ch] text-balance">
            {title}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`${aspectClass} w-full overflow-hidden rounded-sm bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
};

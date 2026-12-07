import {useState} from 'react';
import {Image as ImageIcon} from 'lucide-react';
import {resolveAssetUrl} from '../data/profile';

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
  fallbackTitle = 'Karya Dina Ma’rifah',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 p-6 text-center ${className}`}
      >
        <ImageIcon className="w-8 h-8 opacity-60" strokeWidth={1.5} />
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  const resolvedSrc = resolveAssetUrl(src);

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

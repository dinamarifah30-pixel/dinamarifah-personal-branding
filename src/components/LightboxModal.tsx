import {useEffect, useState} from 'react';
import {X} from 'lucide-react';
import {ShowcaseItem, resolveAssetUrl} from '../data/profile';
import {ResilientImage} from './ResilientImage';

interface LightboxModalProps {
  item: ShowcaseItem | null;
  onClose: () => void;
  accentColor: 'pink' | 'blue';
}

export function LightboxModal({item, onClose, accentColor}: LightboxModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const images =
    item.gallery && item.gallery.length > 0
      ? item.gallery
      : [{src: item.image, alt: item.imageAlt, label: item.title}];
  const currentImage = images[activeIndex] ?? images[0];

  const accentText =
    accentColor === 'pink'
      ? 'text-pink-600 dark:text-pink-400'
      : 'text-blue-600 dark:text-blue-400';

  const accentRing =
    accentColor === 'pink'
      ? 'border-pink-600 dark:border-pink-400'
      : 'border-blue-600 dark:border-blue-400';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-8 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup tampilan detail"
          className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-950/85 text-white hover:bg-zinc-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col bg-zinc-100 dark:bg-zinc-900">
            <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] max-h-[460px] flex items-center justify-center overflow-hidden">
              <ResilientImage
                key={currentImage.src}
                src={currentImage.src}
                alt={currentImage.alt}
                fallbackTitle={item.title}
                className="h-full max-h-[460px] w-full object-contain bg-zinc-100 dark:bg-zinc-900"
              />
            </div>

            {images.length > 1 && (
              <div className="flex flex-wrap items-center gap-2.5 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3">
                {images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`flex items-center gap-2 rounded-lg border p-1.5 pr-3 text-xs font-medium transition-colors cursor-pointer ${
                      idx === activeIndex
                        ? `${accentRing} bg-zinc-50 dark:bg-zinc-900 text-zinc-950 dark:text-white`
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400'
                    }`}
                  >
                    <img
                      src={resolveAssetUrl(img.src)}
                      alt=""
                      className="h-9 w-9 rounded object-cover shrink-0"
                    />
                    <span className="whitespace-nowrap">{img.label ?? `Foto ${idx + 1}`}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 gap-6">
            <div className="space-y-4">
              <p className={`text-xs font-medium tracking-normal ${accentText}`}>
                {item.categoryLabel}
              </p>
              <h3
                id="lightbox-title"
                className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
              >
                {item.title}
              </h3>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                {item.subtitle}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                {item.description}
              </p>
            </div>

            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              {item.meta.map((m, idx) => (
                <span key={m} className="inline-flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>{m}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

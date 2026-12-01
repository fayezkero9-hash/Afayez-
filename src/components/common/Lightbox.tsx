import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { SafeImage } from './SafeImage';

interface LightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  items,
  currentIndex,
  onClose,
  onChangeIndex,
}) => {
  const { t, isRtl } = useLanguage();

  useEffect(() => {
    if (currentIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, items.length, onClose, onChangeIndex]);

  if (currentIndex === null || !items[currentIndex]) return null;
  const current = items[currentIndex];

  const handlePrev = () => onChangeIndex((currentIndex - 1 + items.length) % items.length);
  const handleNext = () => onChangeIndex((currentIndex + 1) % items.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(current.title)}
      className="fixed inset-0 z-50 bg-[#1B1323]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute top-5 end-5 p-3 rounded-full bg-white/10 text-white hover:bg-[#C6A66B] hover:text-[#392A46] transition-colors focus-visible:outline-2 focus-visible:outline-[#C6A66B]"
      >
        <X className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (isRtl) handleNext();
          else handlePrev();
        }}
        aria-label="Previous image"
        className="hidden sm:flex absolute start-6 p-3 rounded-full bg-white/10 text-white hover:bg-[#C6A66B] hover:text-[#392A46] transition-colors focus-visible:outline-2 focus-visible:outline-[#C6A66B]"
      >
        {isRtl ? <ChevronRight className="w-6 h-6" /> : <ChevronLeft className="w-6 h-6" />}
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-4xl w-full flex flex-col items-center"
      >
        <div className="w-full max-h-[72vh] aspect-[16/10] rounded-xl overflow-hidden border border-[#C6A66B]/30 shadow-2xl">
          <SafeImage mediaKey={current.mediaKey} className="w-full h-full object-cover" loading="eager" />
        </div>
        <div className="mt-5 text-center max-w-xl">
          <h3 className="font-display text-2xl text-[#F8F5EF]">{t(current.title)}</h3>
          <p className="mt-1 text-sm text-[#F8F5EF]/75">{t(current.caption)}</p>
          <div className="mt-4 flex items-center justify-center gap-4 sm:hidden">
            <button
              type="button"
              onClick={handlePrev}
              className="px-4 py-2 rounded-full bg-white/10 text-white text-xs"
            >
              Prev
            </button>
            <span className="text-xs text-[#C6A66B] tabular-nums">
              {currentIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="px-4 py-2 rounded-full bg-white/10 text-white text-xs"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (isRtl) handlePrev();
          else handleNext();
        }}
        aria-label="Next image"
        className="hidden sm:flex absolute end-6 p-3 rounded-full bg-white/10 text-white hover:bg-[#C6A66B] hover:text-[#392A46] transition-colors focus-visible:outline-2 focus-visible:outline-[#C6A66B]"
      >
        {isRtl ? <ChevronLeft className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
      </button>
    </div>
  );
};

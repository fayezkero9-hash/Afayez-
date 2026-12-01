import React, { useState } from 'react';
import { MEDIA_ASSETS } from '../../data/media';
import { useLanguage } from '../../context/LanguageContext';
import { LavenderMark } from './LavenderMark';

interface SafeImageProps {
  mediaKey: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

const PALETTE_CLASSES: Record<string, string> = {
  plum: 'from-[#392A46] via-[#4A375B] to-[#2B1F36] text-[#F8F5EF]',
  cream: 'from-[#F8F5EF] via-[#EFE9DE] to-[#E6DEC8] text-[#392A46]',
  sage: 'from-[#2F3B34] via-[#3F4E45] to-[#26302A] text-[#F8F5EF]',
  gold: 'from-[#3F3144] via-[#534056] to-[#34273A] text-[#F8F5EF]',
};

const MotifArtwork: React.FC<{ motif: string }> = ({ motif }) => {
  switch (motif) {
    case 'coastal':
      return (
        <svg viewBox="0 0 240 120" fill="none" className="w-40 h-20 opacity-75" aria-hidden="true">
          <circle cx="120" cy="48" r="22" stroke="#C6A66B" strokeWidth="1.2" />
          <path d="M20 78 Q70 64 120 78 T220 78" stroke="#A8B5A0" strokeWidth="1.4" />
          <path d="M35 92 Q85 80 135 92 T205 92" stroke="#B7A2D5" strokeWidth="1.1" strokeOpacity="0.7" />
        </svg>
      );
    case 'floral':
      return (
        <div className="flex flex-col items-center gap-2">
          <LavenderMark className="w-12 h-12 text-[#C6A66B]" />
          <div className="h-[1px] w-16 bg-[#C6A66B]/50" />
        </div>
      );
    case 'music':
      return (
        <svg viewBox="0 0 180 90" fill="none" className="w-36 h-16 opacity-80" aria-hidden="true">
          <path d="M18 45 C48 20, 72 70, 102 45 C132 20, 152 62, 165 45" stroke="#C6A66B" strokeWidth="1.4" />
          <path d="M18 58 C48 34, 72 80, 102 58 C132 34, 152 72, 165 58" stroke="#B7A2D5" strokeWidth="1" strokeOpacity="0.65" />
          <circle cx="90" cy="45" r="28" stroke="#C6A66B" strokeWidth="0.8" strokeOpacity="0.4" />
        </svg>
      );
    case 'beverage':
      return (
        <svg viewBox="0 0 120 120" fill="none" className="w-20 h-20 opacity-85" aria-hidden="true">
          <path d="M38 28 H82 L65 62 V94 M50 94 H70" stroke="#C6A66B" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="76" cy="36" r="7" stroke="#A8B5A0" strokeWidth="1.2" />
          <path d="M45 42 H75" stroke="#B7A2D5" strokeWidth="1.2" />
        </svg>
      );
    default:
      return <LavenderMark className="w-11 h-11 text-[#C6A66B]" />;
  }
};

export const SafeImage: React.FC<SafeImageProps> = ({
  mediaKey,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
}) => {
  const { t } = useLanguage();
  const [failed, setFailed] = useState(false);
  const asset = MEDIA_ASSETS[mediaKey] ?? MEDIA_ASSETS.heroOfficial;

  if (!asset.url || failed) {
    const paletteClass = PALETTE_CLASSES[asset.palette] ?? PALETTE_CLASSES.plum;
    const isLight = asset.palette === 'cream';

    return (
      <div
        role="img"
        aria-label={t(asset.alt)}
        className={`w-full h-full bg-gradient-to-br ${paletteClass} relative flex flex-col items-center justify-center p-6 text-center overflow-hidden`}
      >
        <div
          className={`absolute inset-3 rounded-xl border pointer-events-none ${
            isLight ? 'border-[#392A46]/12' : 'border-[#C6A66B]/30'
          }`}
        />
        <div className="relative z-10 flex flex-col items-center gap-3 max-w-xs">
          <MotifArtwork motif={asset.motif} />
          {asset.eyebrow && (
            <span
              className={`text-[11px] uppercase tracking-[0.22em] font-medium ${
                isLight ? 'text-[#8B6F43]' : 'text-[#C6A66B]'
              }`}
            >
              {t(asset.eyebrow)}
            </span>
          )}
          <p
            className={`font-display text-lg sm:text-xl leading-snug ${
              isLight ? 'text-[#392A46]' : 'text-[#F8F5EF]'
            }`}
          >
            {t(asset.alt)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={asset.url}
      alt={t(asset.alt)}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'start';
  light?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}) => {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-start items-start';

  return (
    <div className={`flex flex-col max-w-3xl ${alignment}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-3 mb-3">
          <span className="h-[1px] w-7 bg-[#C6A66B]" />
          <span
            className={`text-xs uppercase tracking-[0.22em] font-medium ${
              light ? 'text-[#B7A2D5]' : 'text-[#9B7B46]'
            }`}
          >
            {eyebrow}
          </span>
          <span className="h-[1px] w-7 bg-[#C6A66B]" />
        </div>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.15] ${
          light ? 'text-[#F8F5EF]' : 'text-[#392A46]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            light ? 'text-[#F8F5EF]/80' : 'text-[#392A46]/75'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

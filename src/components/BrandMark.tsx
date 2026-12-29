import React from 'react';

interface BrandMarkProps {
  className?: string;
  variant?: 'light' | 'dark';
  showWordmark?: boolean;
  subtitle?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'w-9 h-9',
  variant = 'dark',
  showWordmark = true,
  subtitle,
}) => {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="16" fill={isLight ? '#112240' : '#0A1628'} />
        <circle cx="32" cy="32" r="20" stroke="#0066CC" strokeWidth="2.5" />
        <circle
          cx="32"
          cy="32"
          r="13.5"
          stroke="#00B4D8"
          strokeWidth="1.75"
          strokeDasharray="4 3"
        />
        <path
          d="M21 32C24.8 25 39.2 25 43 32C39.2 39 24.8 39 21 32Z"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="32" r="4.25" fill="#00B4D8" />
        <circle cx="48" cy="17.5" r="2.75" fill="#00B4D8" />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-lg font-extrabold tracking-tight ${
              isLight ? 'text-white' : 'text-navy'
            }`}
          >
            Para<span className="text-medical">Vision</span>
          </span>
          {subtitle && (
            <span
              className={`text-[10px] font-medium tracking-wider uppercase mt-0.5 ${
                isLight ? 'text-slate-400' : 'text-charcoal-subtle'
              }`}
            >
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
};

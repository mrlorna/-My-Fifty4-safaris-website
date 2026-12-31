import React, { useState } from 'react';

interface CountryFlagProps {
  code: string;
  label?: string;
  className?: string;
}

const normalizeCode = (raw: string): string => {
  const val = raw.trim().toLowerCase();
  const map: Record<string, string> = {
    uganda: 'ug',
    ug: 'ug',
    kenya: 'ke',
    ke: 'ke',
    tanzania: 'tz',
    tz: 'tz',
    sw: 'tz',
    rwanda: 'rw',
    rw: 'rw',
    zambia: 'zm',
    zm: 'zm',
    'zambia & victoria falls': 'zm',
    'zanzibar & coast': 'tz-znz',
    zanzibar: 'tz-znz',
    nepal: 'np',
    np: 'np',
    en: 'gb',
    gb: 'gb',
    uk: 'gb',
    'united kingdom': 'gb',
    fr: 'fr',
    france: 'fr',
    us: 'us',
    usa: 'us',
    'united states': 'us'
  };
  return map[val] || val;
};

export const CountryFlag: React.FC<CountryFlagProps> = ({
  code,
  label,
  className = 'w-5 h-3.5'
}) => {
  const [imgError, setImgError] = useState(false);
  const iso = normalizeCode(code);
  const ariaLabel = label || `${iso.toUpperCase()} flag`;

  if (iso === 'ug') {
    return (
      <svg
        viewBox="0 0 30 20"
        className={`inline-block shrink-0 rounded-[2px] shadow-2xs ring-1 ring-black/10 ${className}`}
        role="img"
        aria-label={ariaLabel}
      >
        <rect width="30" height="3.34" y="0" fill="#000000" />
        <rect width="30" height="3.34" y="3.33" fill="#FCDC04" />
        <rect width="30" height="3.34" y="6.66" fill="#D90000" />
        <rect width="30" height="3.34" y="10" fill="#000000" />
        <rect width="30" height="3.34" y="13.33" fill="#FCDC04" />
        <rect width="30" height="3.34" y="16.66" fill="#D90000" />
        <circle cx="15" cy="10" r="3.4" fill="#FFFFFF" />
        <circle cx="15" cy="8.1" r="0.7" fill="#000000" />
        <path d="M14.2 8.7 L15.5 9.1 L15.8 10.6 L14.4 11.1 L13.8 10 Z" fill="#222222" />
        <path d="M14.6 7.5 L15.4 7.3" stroke="#D90000" strokeWidth="0.5" />
        <path d="M14.8 11 L14.5 12.6 M15.4 11 L15.8 12.5" stroke="#000000" strokeWidth="0.45" />
      </svg>
    );
  }

  if (iso === 'ke') {
    return (
      <svg
        viewBox="0 0 30 20"
        className={`inline-block shrink-0 rounded-[2px] shadow-2xs ring-1 ring-black/10 ${className}`}
        role="img"
        aria-label={ariaLabel}
      >
        <rect width="30" height="6" y="0" fill="#000000" />
        <rect width="30" height="1" y="6" fill="#FFFFFF" />
        <rect width="30" height="6" y="7" fill="#BB0000" />
        <rect width="30" height="1" y="13" fill="#FFFFFF" />
        <rect width="30" height="6" y="14" fill="#006600" />
        <line x1="11.5" y1="3.5" x2="18.5" y2="16.5" stroke="#FFFFFF" strokeWidth="0.7" />
        <line x1="18.5" y1="3.5" x2="11.5" y2="16.5" stroke="#FFFFFF" strokeWidth="0.7" />
        <ellipse cx="15" cy="10" rx="2.6" ry="5.1" fill="#BB0000" stroke="#000000" strokeWidth="0.5" />
        <path d="M15 5.2 C16.3 7.5, 16.3 12.5, 15 14.8 C13.7 12.5, 13.7 7.5, 15 5.2 Z" fill="#000000" />
        <line x1="15" y1="5.1" x2="15" y2="14.9" stroke="#FFFFFF" strokeWidth="0.45" />
        <circle cx="15" cy="10" r="0.65" fill="#FFFFFF" />
      </svg>
    );
  }

  if (iso === 'tz') {
    return (
      <svg
        viewBox="0 0 30 20"
        className={`inline-block shrink-0 rounded-[2px] shadow-2xs ring-1 ring-black/10 ${className}`}
        role="img"
        aria-label={ariaLabel}
      >
        <rect width="30" height="20" fill="#1EB53A" />
        <polygon points="0,20 30,0 30,20" fill="#00A3DD" />
        <line x1="0" y1="20" x2="30" y2="0" stroke="#FCD116" strokeWidth="6.4" />
        <line x1="0" y1="20" x2="30" y2="0" stroke="#000000" strokeWidth="4.2" />
      </svg>
    );
  }

  if (iso === 'tz-znz') {
    return (
      <svg
        viewBox="0 0 30 20"
        className={`inline-block shrink-0 rounded-[2px] shadow-2xs ring-1 ring-black/10 ${className}`}
        role="img"
        aria-label={ariaLabel}
      >
        <rect width="30" height="6.67" y="0" fill="#00A3DD" />
        <rect width="30" height="6.67" y="6.67" fill="#000000" />
        <rect width="30" height="6.67" y="13.33" fill="#1EB53A" />
        <rect width="10" height="6.67" x="0" y="0" fill="#1EB53A" />
        <polygon points="0,6.67 10,0 10,6.67" fill="#00A3DD" />
        <line x1="0" y1="6.67" x2="10" y2="0" stroke="#FCD116" strokeWidth="2.1" />
        <line x1="0" y1="6.67" x2="10" y2="0" stroke="#000000" strokeWidth="1.3" />
      </svg>
    );
  }

  if (iso === 'rw') {
    return (
      <svg
        viewBox="0 0 30 20"
        className={`inline-block shrink-0 rounded-[2px] shadow-2xs ring-1 ring-black/10 ${className}`}
        role="img"
        aria-label={ariaLabel}
      >
        <rect width="30" height="10" y="0" fill="#00A1DE" />
        <rect width="30" height="5" y="10" fill="#FAD201" />
        <rect width="30" height="5" y="15" fill="#20603D" />
        <circle cx="24" cy="4.6" r="2.1" fill="#E5BE01" />
      </svg>
    );
  }

  if (iso === 'zm') {
    return (
      <svg
        viewBox="0 0 30 20"
        className={`inline-block shrink-0 rounded-[2px] shadow-2xs ring-1 ring-black/10 ${className}`}
        role="img"
        aria-label={ariaLabel}
      >
        <rect width="30" height="20" fill="#198A00" />
        <rect width="3.33" height="11" x="20" y="9" fill="#DE2010" />
        <rect width="3.33" height="11" x="23.33" y="9" fill="#000000" />
        <rect width="3.34" height="11" x="26.66" y="9" fill="#EF7D00" />
        <path d="M21 6.5 L25 4.2 L29 6.5 L27 6.8 L25 5.8 L23 6.8 Z" fill="#EF7D00" />
      </svg>
    );
  }

  if (iso === 'np') {
    return (
      <svg
        viewBox="0 0 30 20"
        className={`inline-block shrink-0 rounded-[2px] shadow-2xs ring-1 ring-black/10 bg-white ${className}`}
        role="img"
        aria-label={ariaLabel}
      >
        <path
          d="M7 1.5 L20.5 9.5 L12.5 9.5 L21.5 18.5 L7 18.5 Z"
          fill="#DC143C"
          stroke="#003893"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="11.2" cy="7.3" r="1.4" fill="#FFFFFF" />
        <circle cx="11.2" cy="6.8" r="1.15" fill="#DC143C" />
        <circle cx="11.6" cy="14.2" r="1.7" fill="#FFFFFF" />
      </svg>
    );
  }

  if (iso === 'gb') {
    return (
      <svg
        viewBox="0 0 30 20"
        className={`inline-block shrink-0 rounded-[2px] shadow-2xs ring-1 ring-black/10 ${className}`}
        role="img"
        aria-label={ariaLabel}
      >
        <rect width="30" height="20" fill="#012169" />
        <path d="M0 0 L30 20 M30 0 L0 20" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M0 0 L30 20 M30 0 L0 20" stroke="#C8102E" strokeWidth="2" />
        <path d="M15 0 V20 M0 10 H30" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M15 0 V20 M0 10 H30" stroke="#C8102E" strokeWidth="3.5" />
      </svg>
    );
  }

  if (iso === 'fr') {
    return (
      <svg
        viewBox="0 0 30 20"
        className={`inline-block shrink-0 rounded-[2px] shadow-2xs ring-1 ring-black/10 ${className}`}
        role="img"
        aria-label={ariaLabel}
      >
        <rect width="10" height="20" x="0" fill="#002395" />
        <rect width="10" height="20" x="10" fill="#FFFFFF" />
        <rect width="10" height="20" x="20" fill="#ED2939" />
      </svg>
    );
  }

  if (!/^[a-z]{2}$/.test(iso) || imgError) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-[2px] bg-neutral-200 text-neutral-600 text-[9px] font-bold uppercase ${className}`}
        role="img"
        aria-label={ariaLabel}
      >
        {iso.toUpperCase().slice(0, 2)}
      </span>
    );
  }

  return (
    <img
      src={`https://flagcdn.com/w40/${iso}.png`}
      alt={ariaLabel}
      loading="lazy"
      onError={() => setImgError(true)}
      className={`inline-block shrink-0 object-cover rounded-[2px] shadow-2xs ring-1 ring-black/10 ${className}`}
    />
  );
};

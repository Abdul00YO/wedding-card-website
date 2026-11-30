import React from 'react';

export const GoldDivider = ({ className = "w-36 my-6" }) => (
  <div className={`mx-auto flex items-center justify-center gap-2 text-gold-deep/80 ${className}`}>
    <svg viewBox="0 0 160 18" className="h-3.5 w-full max-w-[160px]" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <path d="M2 12c22 0 34-9 50-9s20 7 28 7 12-7 28-7 28 9 50 9" />
      <path d="M62 11c6-4 12-4 18 0" />
      <circle cx="80" cy="6" r="2" fill="currentColor" stroke="none" />
    </svg>
  </div>
);

export const GoldDividerInverted = ({ className = "w-36 my-6" }) => (
  <div className={`mx-auto flex items-center justify-center gap-2 text-gold-deep/80 rotate-180 ${className}`}>
    <svg viewBox="0 0 160 18" className="h-3.5 w-full max-w-[160px]" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <path d="M2 12c22 0 34-9 50-9s20 7 28 7 12-7 28-7 28 9 50 9" />
      <path d="M62 11c6-4 12-4 18 0" />
      <circle cx="80" cy="6" r="2" fill="currentColor" stroke="none" />
    </svg>
  </div>
);

export const FloralCorner = ({ className = "" }) => (
  <svg viewBox="0 0 40 40" className={`w-8 h-8 text-gold/60 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M2 38V12C2 6.477 6.477 2 12 2H38" />
    <path d="M6 38V14C6 9.582 9.582 6 14 6H38" strokeWidth="0.8" opacity="0.6" />
    <circle cx="14" cy="14" r="3" fill="currentColor" stroke="none" opacity="0.7" />
  </svg>
);

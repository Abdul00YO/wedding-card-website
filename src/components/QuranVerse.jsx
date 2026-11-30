import React from 'react';
import { GoldDivider, GoldDividerInverted } from './Ornaments';

export default function QuranVerse({ quran }) {
  if (!quran) return null;

  return (
    <section className="px-6 py-12 text-center relative border-t border-b border-rose-light/20 bg-burgundy/5">
      <div className="max-w-[340px] mx-auto">
        <GoldDivider className="w-24 my-3" />

        {/* Arabic verse */}
        <p 
          dir="rtl" 
          lang="ar" 
          className="font-arabic text-2xl sm:text-3xl leading-[2.2] text-burgundy font-normal my-4"
        >
          {quran.arabic}
        </p>

        {/* Translation */}
        <p className="font-serif italic text-sm sm:text-base text-burgundy-soft leading-relaxed max-w-[320px] mx-auto mt-4">
          &ldquo;{quran.translation}&rdquo;
        </p>

        {/* Reference */}
        <p className="font-serif text-xs sm:text-sm uppercase tracking-[0.2em] font-bold text-gold-deep mt-3">
          — {quran.reference}
        </p>

        <GoldDividerInverted className="w-24 my-3" />
      </div>
    </section>
  );
}

import React from 'react';
import { GoldDivider, GoldDividerInverted, FloralCorner } from './Ornaments';
import { ChevronDown, Calendar, MapPin } from 'lucide-react';

export default function Hero({ data }) {
  const { couple, invitationWording, bismillah, media, events } = data;
  const mainEvent = events[0];

  return (
    <header className="relative pt-12 pb-10 px-6 text-center overflow-hidden">
      {/* Corner Ornaments */}
      <FloralCorner className="absolute top-4 left-4" />
      <FloralCorner className="absolute top-4 right-4 -scale-x-100" />

      {/* Bismillah Calligraphy */}
      <div className="mb-8">
        <p dir="rtl" lang="ar" className="font-arabic text-3xl sm:text-4xl text-burgundy font-medium leading-relaxed">
          {bismillah.arabic}
        </p>
        <p className="font-serif italic text-sm sm:text-base text-burgundy-soft/90 mt-2 max-w-sm mx-auto">
          {bismillah.translation}
        </p>
      </div>

      <GoldDivider className="w-36 my-5" />

      {/* Family Invitation Intro */}
      <div className="max-w-[380px] mx-auto mb-6">
        <p className="font-serif text-2xl sm:text-3xl md:text-[32px] text-burgundy font-bold tracking-wide leading-tight">
          {invitationWording.parents}
        </p>
        <p className="font-serif italic text-base sm:text-lg text-burgundy-soft leading-relaxed mt-2.5">
          {invitationWording.header}
        </p>
      </div>

      {/* Arch Portrait Frame */}
      <div className="relative mx-auto my-7 w-[200px] h-[260px] md:w-[220px] md:h-[290px]">
        {/* Arch Shadow & Golden Ring */}
        <div 
          className="absolute inset-0 rounded-t-full border-2 border-gold/60 shadow-[0_12px_35px_rgba(70,20,30,0.18)]"
          style={{ borderBottomLeftRadius: '12px', borderBottomRightRadius: '12px' }}
        />
        
        {/* Arch Photo Container */}
        <div 
          className="absolute inset-[5px] rounded-t-full overflow-hidden bg-blush-deep/50"
          style={{ borderBottomLeftRadius: '8px', borderBottomRightRadius: '8px' }}
        >
          <img 
            src={media.heroImage} 
            alt="Wedding Celebration Arch"
            className="w-full h-full object-cover object-center filter brightness-[1.02] contrast-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/30 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Bride & Groom Names */}
      <div className="mt-7 space-y-1">
        <h1 className="font-script text-4xl sm:text-[46px] text-burgundy leading-none tracking-wide py-0.5">
          {couple.bride.name}
        </h1>
        
        <div className="flex items-center justify-center gap-3 py-1">
          <span className="h-[1px] w-10 bg-gold/50" />
          <span className="font-serif italic text-lg sm:text-xl text-rose font-medium">with</span>
          <span className="h-[1px] w-10 bg-gold/50" />
        </div>

        <h1 className="font-script text-4xl sm:text-[46px] text-burgundy leading-none tracking-wide py-0.5">
          {couple.groom.name}
        </h1>
      </div>

      <GoldDividerInverted className="w-36 my-6" />

      {/* Quick Event Summary Card */}
      <div className="flex justify-center max-w-[280px] mx-auto text-center">
        <div className="w-full flex flex-col items-center gap-1 px-4 py-2.5 rounded-xl bg-burgundy/5 border border-rose-light/30">
          <span className="font-serif text-[11px] uppercase tracking-wider text-gold-deep font-bold">
            {mainEvent.title}
          </span>
          <span className="text-xs sm:text-sm font-serif text-burgundy font-semibold">
            {mainEvent.day}, {mainEvent.date}
          </span>
          <span className="text-[11px] font-serif text-burgundy-soft/85 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-gold-deep flex-shrink-0" />
            <span>{mainEvent.venueName}</span>
          </span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="mt-8 flex flex-col items-center text-gold-deep/70 animate-bounce">
        <span className="font-serif text-[10px] tracking-[0.25em] uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4 mt-0.5" />
      </div>
    </header>
  );
}

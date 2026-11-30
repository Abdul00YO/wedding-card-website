import React from 'react';
import { Clock, MapPin, ExternalLink, Navigation } from 'lucide-react';
import { GoldDivider, FloralCorner } from './Ornaments';

export default function WalimaInvitation({ walimaEvent, couple, image = "/walima-flowers.jpg" }) {
  if (!walimaEvent) return null;

  return (
    <section className="relative px-5 sm:px-6 py-12 text-center bg-gradient-to-b from-[#faf5ee] via-[#f5ede2] to-[#faf5ee] border-t border-b border-gold/40 shadow-sm my-4">
      {/* Corner Ornaments */}
      <FloralCorner className="absolute top-3 left-3 opacity-60" />
      <FloralCorner className="absolute top-3 right-3 -scale-x-100 opacity-60" />

      {/* Decorative Invitation Header */}
      <div className="max-w-[360px] mx-auto">
        <span className="inline-block px-4 py-1.5 rounded-full bg-burgundy text-gold-shimmer font-serif text-xs uppercase tracking-[0.25em] font-semibold shadow-sm mb-3">
          Walima Ceremony
        </span>

        <p className="font-serif italic text-base sm:text-lg text-burgundy-soft leading-relaxed mt-2">
          Request the pleasure of your company to celebrate the auspicious occasion of the
        </p>

        <h2 className="font-script text-4xl sm:text-5xl text-burgundy mt-2 leading-tight">
          Walima Reception
        </h2>

        {/* Arch Photo Frame for Walima */}
        <div className="relative mx-auto my-7 w-[190px] h-[245px] sm:w-[210px] sm:h-[270px]">
          {/* Outer Gold Border & Shadow */}
          <div 
            className="absolute inset-0 rounded-t-full border-2 border-gold/60 shadow-[0_12px_35px_rgba(70,20,30,0.18)]"
            style={{ borderBottomLeftRadius: '12px', borderBottomRightRadius: '12px' }}
          />
          
          {/* Photo Container */}
          <div 
            className="absolute inset-[5px] rounded-t-full overflow-hidden bg-blush-deep/50"
            style={{ borderBottomLeftRadius: '8px', borderBottomRightRadius: '8px' }}
          >
            <img 
              src={image} 
              alt="Walima Reception Celebration"
              className="w-full h-full object-cover object-center filter brightness-[1.02] contrast-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/25 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        <p className="font-serif italic text-sm text-rose font-medium mt-2">of</p>

        <div className="mt-1 space-y-0.5">
          <p className="font-script text-[33px] sm:text-[38px] text-burgundy leading-snug">
            {couple.groom.name}
          </p>
          <p className="font-serif italic text-lg text-rose font-medium">with</p>
          <p className="font-script text-[33px] sm:text-[38px] text-burgundy leading-snug">
            {couple.bride.name}
          </p>
        </div>

        <GoldDivider className="w-28 my-4" />
      </div>

      {/* Walima Event & Venue Card */}
      <div className="max-w-[400px] mx-auto mt-4 rounded-2xl p-6 bg-white/95 border border-gold/40 shadow-[0_8px_30px_rgba(60,15,25,0.08)] relative overflow-hidden">
        {/* Date Display */}
        <div className="text-center pb-4 border-b border-rose-light/20">
          <p className="font-serif text-xs uppercase tracking-[0.2em] text-gold-deep font-bold">
            On the Blessed Day of
          </p>
          <p className="font-serif text-xl sm:text-2xl font-bold text-burgundy mt-1">
            {walimaEvent.day}, {walimaEvent.date}
          </p>
        </div>

        {/* Schedule Timeline */}
        {walimaEvent.schedule && walimaEvent.schedule.length > 0 && (
          <div className="my-5 space-y-2.5">
            {walimaEvent.schedule.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-sm sm:text-base font-serif px-3.5 py-2.5 rounded-xl bg-burgundy/5 border border-gold/20">
                <span className="text-burgundy font-medium">{item.label}</span>
                <span className="text-rose font-semibold flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-gold-deep" />
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Venue & Location Details */}
        <div className="mt-5 text-center">
          <div className="flex items-center justify-center gap-1.5 text-burgundy font-serif font-bold text-lg sm:text-xl">
            <MapPin className="w-4 h-4 text-gold-deep flex-shrink-0" />
            <span>{walimaEvent.venueName}</span>
          </div>
          <p className="font-serif text-sm text-burgundy-soft/85 mt-1">
            {walimaEvent.city}
          </p>
          <p className="font-serif text-xs text-burgundy-soft/70 mt-0.5">
            {walimaEvent.address}
          </p>

          {/* Embedded Interactive Google Map */}
          {walimaEvent.mapsEmbedUrl && (
            <div className="mt-4 rounded-xl overflow-hidden border border-gold/30 shadow-inner h-44 w-full">
              <iframe
                title={walimaEvent.venueName}
                src={walimaEvent.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          )}

          {/* Google Maps Button */}
          {walimaEvent.mapsUrl && (
            <a
              href={walimaEvent.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-burgundy hover:bg-burgundy-deep text-gold-shimmer font-serif text-sm uppercase tracking-wider font-semibold shadow-md transition-all active:scale-[0.98]"
            >
              <Navigation className="w-4 h-4 text-gold" />
              <span>Open Location in Google Maps</span>
              <ExternalLink className="w-4 h-4 opacity-70" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

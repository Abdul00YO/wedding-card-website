import React from 'react';
import { Calendar, Clock, MapPin, ExternalLink, Navigation } from 'lucide-react';
import { GoldDivider, GoldDividerInverted } from './Ornaments';

export default function EventDetails({ events }) {
  if (!events || !events.length) return null;

  return (
    <section className="px-6 py-10">
      <div className="text-center mb-6">
        <p className="font-serif text-xs sm:text-sm uppercase tracking-[0.25em] text-gold-deep font-bold">
          Wedding Functions
        </p>
        <h2 className="font-script text-4xl sm:text-5xl text-burgundy mt-1">
          The Celebrations
        </h2>
        <GoldDivider className="w-28 my-3.5" />
      </div>

      <div className="space-y-6 max-w-[400px] mx-auto">
        {events.map((evt) => (
          <div
            key={evt.id}
            className="rounded-2xl p-6 bg-white/85 border border-gold/40 shadow-[0_8px_30px_rgba(60,15,25,0.08)] relative overflow-hidden"
          >
            {/* Top decorative badge */}
            <div className="text-center pb-4 border-b border-rose-light/20">
              <span className="inline-block px-4 py-1.5 rounded-full bg-burgundy text-gold-shimmer font-serif text-sm uppercase tracking-widest font-semibold shadow-sm">
                {evt.title}
              </span>
              <p className="font-serif text-xl sm:text-2xl font-bold text-burgundy mt-3.5">
                {evt.day}, {evt.date}
              </p>
            </div>

            {/* Schedule Timeline */}
            {evt.schedule && evt.schedule.length > 0 && (
              <div className="my-5 space-y-3">
                {evt.schedule.map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-sm sm:text-base font-serif px-3 py-2 rounded-lg bg-burgundy/5">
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
                <span>{evt.venueName}</span>
              </div>
              <p className="font-serif text-sm text-burgundy-soft/85 mt-1">
                {evt.city}
              </p>

              {/* Embedded Interactive Google Map */}
              {evt.mapsEmbedUrl && (
                <div className="mt-4 rounded-xl overflow-hidden border border-gold/30 shadow-inner h-44 w-full">
                  <iframe
                    title={evt.venueName}
                    src={evt.mapsEmbedUrl}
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
              {evt.mapsUrl && (
                <a
                  href={evt.mapsUrl}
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
        ))}
      </div>
    </section>
  );
}

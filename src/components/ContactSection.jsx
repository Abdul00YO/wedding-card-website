import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { GoldDivider } from './Ornaments';

export default function ContactSection({ contacts }) {
  if (!contacts || !contacts.length) return null;

  return (
    <section className="px-5 sm:px-6 py-10 text-center">
      <div className="max-w-[400px] mx-auto">
        <p className="font-serif text-xs sm:text-sm uppercase tracking-[0.25em] text-gold-deep font-bold">
          R.S.V.P &amp; Inquiries
        </p>
        <h2 className="font-script text-4xl sm:text-5xl text-burgundy mt-1">
          Contact Numbers
        </h2>
        <GoldDivider className="w-28 my-3.5" />

        <div className="mt-6 space-y-3.5 text-left">
          {contacts.map((person, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white/95 border border-gold/40 shadow-[0_4px_16px_rgba(60,15,25,0.05)] hover:border-gold/70 transition-all"
            >
              {/* Person Name & Phone Number */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-burgundy leading-snug whitespace-normal">
                    {person.name}
                  </h3>
                  <a
                    href={`tel:${person.phone}`}
                    className="font-serif text-sm sm:text-base text-burgundy-soft/90 hover:text-burgundy font-medium tracking-wide inline-block mt-0.5"
                  >
                    {person.displayPhone}
                  </a>
                </div>

                <div className="w-8 h-8 rounded-full bg-burgundy/10 text-burgundy flex-shrink-0 flex items-center justify-center font-serif font-bold text-sm border border-gold/30 mt-0.5">
                  {person.name.charAt(0)}
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="grid grid-cols-2 gap-2.5 mt-3.5 pt-3 border-t border-rose-light/25">
                {/* Direct Call Button */}
                <a
                  href={`tel:${person.phone}`}
                  className="py-2 px-3 rounded-xl bg-burgundy/10 hover:bg-burgundy text-burgundy hover:text-gold-shimmer text-xs sm:text-sm font-serif font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-95 shadow-sm"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-deep" />
                  <span>Call</span>
                </a>

                {/* WhatsApp Chat Button */}
                <a
                  href={`https://wa.me/${person.whatsapp}?text=${encodeURIComponent("Assalam-o-Alaikum, regarding Dr. Ali Raza & Ruhma's Wedding Ceremony:")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-3 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366] text-[#0d6338] hover:text-white text-xs sm:text-sm font-serif font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-95 shadow-sm"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

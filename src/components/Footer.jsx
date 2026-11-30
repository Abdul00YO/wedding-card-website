import React from 'react';
import { Heart, MessageCircle, Sparkles } from 'lucide-react';
import { GoldDivider, GoldDividerInverted } from './Ornaments';

export default function Footer({ gifts, closing }) {
  return (
    <footer className="px-6 pt-10 pb-12 text-center border-t border-rose-light/25 bg-burgundy/5">
      <div className="max-w-[340px] mx-auto">
        {/* Gifts blessing note */}
        {gifts && (
          <div className="mb-8 p-4 rounded-xl bg-white/60 border border-gold/30">
            <Heart className="w-4 h-4 text-rose mx-auto mb-2" />
            <p className="font-serif text-sm uppercase tracking-widest text-gold-deep font-bold">
              Best Wishes
            </p>
            <p className="font-serif italic text-sm sm:text-base text-burgundy-soft leading-relaxed mt-1.5">
              {gifts.message}
            </p>
          </div>
        )}

        <GoldDivider className="w-28 my-3.5" />

        {/* Closing Warm Message */}
        <p className="font-script text-3xl sm:text-4xl text-burgundy leading-snug">
          {closing.message}
        </p>

        {closing.signature && (
          <p className="font-serif text-base sm:text-lg tracking-[0.15em] text-burgundy font-bold uppercase mt-4">
            {closing.signature}
          </p>
        )}

        <GoldDividerInverted className="w-28 my-3.5" />

        <p className="font-serif text-xs uppercase tracking-widest text-rose/80 mt-6">
          Wedding Invitation of Ruhma Arshad with Dr. Ali Raza
        </p>

        {/* Custom Invitation Cards Service Contact CTA */}
        <div className="mt-10 pt-6 border-t border-gold/30">
          <p className="font-serif text-xs uppercase tracking-wider text-gold-deep font-bold mb-2 flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-gold-deep" />
            <span>Get Your Digital Invitation Card</span>
          </p>
          <a
            href={`https://wa.me/923200070059?text=${encodeURIComponent("Assalam-o-Alaikum, I would like to create a digital wedding invitation card website.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366]/15 hover:bg-[#25D366] text-[#0d6338] hover:text-white border border-[#25D366]/40 text-xs sm:text-sm font-serif font-semibold transition-all duration-300 shadow-sm active:scale-95 group mt-1"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366] group-hover:text-white transition-colors" />
            <span>Contact on WhatsApp</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { GoldDivider, GoldDividerInverted } from './Ornaments';

export default function Envelope({ onOpen, couple, envelopeTag }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    
    // Celebratory confetti burst
    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#c59d5f', '#cf929d', '#883a48', '#f3e3bc']
      });
    } catch (e) {
      // ignore
    }

    // Trigger parent audio play and scroll unlock
    if (onOpen) onOpen();

    // After animation finishes, fade out envelope overlay
    setTimeout(() => {
      setIsRemoved(true);
    }, 1300);
  };

  if (isRemoved) return null;

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden transition-all duration-700 ${
        isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        backgroundColor: 'rgba(26, 8, 13, 0.95)',
        backdropFilter: 'blur(8px)'
      }}
    >
      {/* Background soft glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,50,68,0.18)_0%,transparent_65%)]" />

      <div className="relative w-full max-w-[420px] px-5" style={{ perspective: '1200px' }}>
        {/* Envelope Container */}
        <div className="relative mx-auto aspect-[3/4.3] w-full max-w-[370px]">
          {/* Main Envelope Body Shadow */}
          <div className="absolute inset-0 rounded-[8px] bg-[#6e222e] shadow-[0_24px_60px_rgba(40,10,18,0.65)]" />

          {/* Letter Card Inside (slides upward when opened) */}
          <div 
            className={`absolute inset-x-[7%] top-[8%] bottom-[16%] rounded-[6px] bg-[#faf5ee] shadow-[0_10px_30px_rgba(50,15,25,0.3)] transition-all duration-[1000ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
              isOpen ? '-translate-y-[28%] scale-[1.03] opacity-100' : 'translate-y-[6%] opacity-0'
            }`}
          >
            <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
              <GoldDivider className="w-28 my-1" />
              <p className="font-serif text-sm uppercase tracking-[0.25em] text-gold-deep font-semibold">Wedding Invitation</p>
              
              <h2 className="font-script text-[2.1rem] sm:text-[2.3rem] leading-tight text-burgundy">
                {couple.bride.name}
              </h2>
              <p className="font-serif italic text-lg text-rose font-medium">with</p>
              <h2 className="font-script text-[2.1rem] sm:text-[2.3rem] leading-tight text-burgundy">
                {couple.groom.name}
              </h2>

              <GoldDividerInverted className="w-28 my-1" />
              <p className="font-serif text-xs uppercase tracking-[0.2em] text-burgundy-soft/90 font-medium mt-1">
                {envelopeTag || "Barat & Walima"}
              </p>
            </div>
          </div>

          {/* Envelope Bottom Pocket Folds */}
          <div 
            className="absolute inset-0 overflow-hidden rounded-[8px] border border-rose-light/25 shadow-[inset_0_10px_30px_rgba(40,10,18,0.3)]"
            style={{
              clipPath: 'polygon(0 32%, 50% 64%, 100% 32%, 100% 100%, 0 100%)',
              background: 'linear-gradient(180deg, #7a2634 0%, #571a24 100%)'
            }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,255,255,0.08)_0%,transparent_70%)]" />
          </div>

          {/* Envelope Border Trim */}
          <div className="pointer-events-none absolute inset-0 rounded-[8px] border border-gold/30" />

          {/* Top Flap (3D Folds open) */}
          <div 
            className="absolute inset-x-0 top-0 h-[64%] origin-top transition-transform duration-[1100ms] ease-[cubic-bezier(0.45,0.05,0.2,1)]"
            style={{
              transformStyle: 'preserve-3d',
              transform: isOpen ? 'rotateX(180deg)' : 'rotateX(0deg)',
              zIndex: isOpen ? 1 : 20,
            }}
          >
            <div 
              className="absolute inset-0 shadow-[0_8px_20px_rgba(40,10,18,0.4)]"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                background: 'linear-gradient(180deg, #872b3a 0%, #631c27 100%)',
                borderTop: '1px solid rgba(255,255,255,0.2)'
              }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.15),transparent_60%)]" />
            </div>
          </div>

          {/* Golden Wax Seal Button */}
          {!isOpen && (
            <button
              type="button"
              onClick={handleOpen}
              aria-label="Tap to open invitation"
              className="wax-seal absolute left-1/2 top-[58%] z-30 h-[92px] w-[92px] rounded-full active:scale-95 group flex items-center justify-center"
            >
              {/* Gold outer stamp ring */}
              <span className="absolute inset-[6px] rounded-full border border-gold-light/60 pointer-events-none" />
              <span className="absolute inset-[10px] rounded-full border border-gold-light/30 border-dashed pointer-events-none" />
              
              <div className="flex flex-col items-center justify-center leading-tight text-center">
                <span className="font-serif text-[10px] font-bold tracking-[0.25em] text-gold-shimmer uppercase">
                  TAP
                </span>
                <span className="font-script text-xs text-rose-soft">
                  to
                </span>
                <span className="font-serif text-[10px] font-bold tracking-[0.25em] text-gold-shimmer uppercase">
                  OPEN
                </span>
              </div>
            </button>
          )}

          {/* Invitation Invitation Label below */}
          <div className="absolute inset-x-0 bottom-[6%] flex flex-col items-center gap-1 z-10 pointer-events-none">
            <GoldDivider className="w-24 my-0.5" />
            <p className="font-serif text-[10px] tracking-[0.3em] font-semibold text-gold-light uppercase">
              YOU ARE INVITED
            </p>
            <GoldDividerInverted className="w-24 my-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
}

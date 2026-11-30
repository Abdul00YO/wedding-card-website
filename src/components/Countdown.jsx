import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';
import { GoldDivider } from './Ornaments';

export default function Countdown({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(targetDate) - new Date();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <section className="px-6 py-10 text-center">
      <div className="flex items-center justify-center gap-2 mb-2">
        <Clock className="w-4 h-4 text-gold-deep" />
        <span className="font-serif text-xs sm:text-sm uppercase tracking-[0.25em] text-gold-deep font-bold">
          Counting Down To The Big Day
        </span>
      </div>

      <GoldDivider className="w-28 my-3.5" />

      {/* Countdown Grid */}
      <div className="grid grid-cols-4 gap-2.5 max-w-[360px] mx-auto mt-5">
        {[
          { label: 'Days', value: timeLeft.days },
          { label: 'Hours', value: timeLeft.hours },
          { label: 'Mins', value: timeLeft.minutes },
          { label: 'Secs', value: timeLeft.seconds },
        ].map((item, idx) => (
          <div 
            key={idx} 
            className="flex flex-col items-center justify-center p-3.5 rounded-xl bg-white/70 border border-gold/30 shadow-[0_4px_12px_rgba(70,20,30,0.06)] backdrop-blur-sm"
          >
            <span className="font-serif text-3xl sm:text-4xl font-bold text-burgundy tracking-tight">
              {String(item.value).padStart(2, '0')}
            </span>
            <span className="font-serif text-xs uppercase tracking-wider text-rose font-semibold mt-1">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

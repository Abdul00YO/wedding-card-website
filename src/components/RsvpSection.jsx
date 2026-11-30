import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { GoldDivider } from './Ornaments';

export default function RsvpSection({ rsvp, contacts }) {
  const [attendance, setAttendance] = useState('attending');
  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState('1');
  const [wishes, setWishes] = useState('');
  const [selectedRecipient, setSelectedRecipient] = useState(contacts[0]?.whatsapp || '923200070059');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim()) {
      alert("Please enter your name.");
      return;
    }

    const attendanceText = attendance === 'attending' 
      ? 'Joyfully Attending' 
      : attendance === 'declining' 
      ? 'Regretfully Declining' 
      : 'Tentative';

    const message = 
      `*Wedding RSVP - Dr. Ali Raza & Ruhma*\n\n` +
      `*Guest Name:* ${guestName.trim()}\n` +
      `*Attendance:* ${attendanceText}\n` +
      `*Number of Guests:* ${guestCount}\n` +
      (wishes.trim() ? `*Warm Wishes:* ${wishes.trim()}\n` : '');

    const whatsappUrl = `https://wa.me/${selectedRecipient}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="px-6 py-10 bg-burgundy/5 border-t border-b border-rose-light/20">
      <div className="max-w-[380px] mx-auto text-center">
        <p className="font-serif text-[11px] uppercase tracking-[0.25em] text-gold-deep font-semibold">
          {rsvp.heading}
        </p>
        <h2 className="font-script text-3xl text-burgundy mt-1">
          Kindly Respond
        </h2>
        <p className="font-serif italic text-xs text-burgundy-soft/80 mt-1">
          {rsvp.subtitle}
        </p>
        <GoldDivider className="w-24 my-3" />

        <form onSubmit={handleSubmit} className="mt-5 text-left space-y-4 bg-white/80 p-5 rounded-2xl border border-gold/30 shadow-sm">
          {/* Attendance Radio Buttons */}
          <div>
            <label className="block font-serif text-xs font-semibold text-burgundy mb-2 uppercase tracking-wider">
              Will you be joining us?
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setAttendance('attending')}
                className={`py-2 px-3 rounded-lg text-xs font-serif font-medium flex items-center justify-center gap-1.5 border transition-all ${
                  attendance === 'attending'
                    ? 'bg-burgundy text-gold-shimmer border-burgundy shadow-sm'
                    : 'bg-white text-burgundy-soft border-rose-light/40 hover:bg-rose-soft/20'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Joyfully Attending
              </button>

              <button
                type="button"
                onClick={() => setAttendance('declining')}
                className={`py-2 px-3 rounded-lg text-xs font-serif font-medium flex items-center justify-center gap-1.5 border transition-all ${
                  attendance === 'declining'
                    ? 'bg-burgundy text-gold-shimmer border-burgundy shadow-sm'
                    : 'bg-white text-burgundy-soft border-rose-light/40 hover:bg-rose-soft/20'
                }`}
              >
                Regretfully Declining
              </button>
            </div>
          </div>

          {/* Guest Name */}
          <div>
            <label className="block font-serif text-xs font-semibold text-burgundy mb-1 uppercase tracking-wider">
              Your Full Name *
            </label>
            <input
              type="text"
              required
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="e.g. Mr. & Mrs. Farhan"
              className="w-full px-3 py-2 text-xs font-serif rounded-lg border border-rose-light/50 focus:outline-none focus:ring-1 focus:ring-gold bg-white"
            />
          </div>

          {/* Number of Guests */}
          {attendance === 'attending' && (
            <div>
              <label className="block font-serif text-xs font-semibold text-burgundy mb-1 uppercase tracking-wider">
                Total Number of Guests
              </label>
              <select
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                className="w-full px-3 py-2 text-xs font-serif rounded-lg border border-rose-light/50 focus:outline-none focus:ring-1 focus:ring-gold bg-white"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                ))}
              </select>
            </div>
          )}

          {/* Warm Wishes / Message */}
          <div>
            <label className="block font-serif text-xs font-semibold text-burgundy mb-1 uppercase tracking-wider">
              Message or Blessing (Optional)
            </label>
            <textarea
              rows={2}
              value={wishes}
              onChange={(e) => setWishes(e.target.value)}
              placeholder="Leave your heartfelt prayers for Dr. Ali Raza & Ruhma..."
              className="w-full px-3 py-2 text-xs font-serif rounded-lg border border-rose-light/50 focus:outline-none focus:ring-1 focus:ring-gold bg-white resize-none"
            />
          </div>

          {/* Send to which family contact */}
          <div>
            <label className="block font-serif text-xs font-semibold text-burgundy mb-1 uppercase tracking-wider">
              Send RSVP To:
            </label>
            <select
              value={selectedRecipient}
              onChange={(e) => setSelectedRecipient(e.target.value)}
              className="w-full px-3 py-2 text-xs font-serif rounded-lg border border-rose-light/50 focus:outline-none focus:ring-1 focus:ring-gold bg-white"
            >
              {contacts.map((c, i) => (
                <option key={i} value={c.whatsapp}>
                  {c.name} ({c.displayPhone})
                </option>
              ))}
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl bg-burgundy hover:bg-burgundy-deep text-gold-shimmer font-serif text-xs uppercase tracking-wider font-semibold shadow-md flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            <Send className="w-3.5 h-3.5 text-gold" />
            <span>Confirm RSVP via WhatsApp</span>
          </button>
        </form>
      </div>
    </section>
  );
}

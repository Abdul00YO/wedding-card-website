export const baratEvent = {
  id: "barat",
  title: "Barat Ceremony",
  day: "Saturday",
  date: "26 December 2026",
  isoDateTime: "2026-12-26T19:00:00+05:00",
  time: "07:00 PM",
  schedule: [
    { label: "Guest Arrival", time: "07:00 PM" },
    { label: "Dinner & Barat Reception", time: "08:00 PM" },
    { label: "Rukhsati", time: "09:00 PM" }
  ],
  venueName: "Hotel Javson",
  city: "Defence Road, Sialkot",
  address: "Hotel Javson, Defence Road, Sialkot",
  mapsUrl: "https://maps.app.goo.gl/88cjY5gVG5pktDBX9",
  mapsEmbedUrl: "https://www.google.com/maps?q=Hotel+Javson&ll=32.4957867,74.5003808&z=16&output=embed",
};

export const walimaEvent = {
  id: "walima",
  title: "Walima Ceremony",
  day: "Sunday",
  date: "27 December 2026",
  isoDateTime: "2026-12-27T13:00:00+05:00",
  time: "01:00 PM",
  schedule: [
    { label: "Reception", time: "01:00 PM" },
    { label: "Lunch", time: "02:00 PM" }
  ],
  venueName: "Noor by Jasmine",
  city: "Aziz Bhatti Shaheed Road, Sialkot Cantt",
  address: "Aziz Bhatti Shaheed Road, near Pakistan Chowk, Sialkot Cantonment",
  mapsUrl: "https://maps.app.goo.gl/LeHdRPHJqaAmnNdMA",
  mapsEmbedUrl: "https://www.google.com/maps?q=NUR+BY+JASMINE+EVENTS+Sialkot&output=embed",
};

export function getWeddingData(mode = 'both') {
  const isBaratOnly = mode === 'barat';

  return {
    mode: isBaratOnly ? 'barat' : 'both',
    envelopeTag: isBaratOnly ? "Hotel Javson • Barat" : "Barat & Walima",
    archTag: isBaratOnly ? "Barat" : "Barat & Walima",

    couple: {
      bride: {
        name: "Ruhma Arshad",
        title: "Bride",
      },
      groom: {
        name: "Dr. Ali Raza",
        title: "Groom",
      },
    },
    
    invitationWording: {
      parents: "Mr. and Mrs. Muhammad Arshad",
      header: isBaratOnly
        ? "Cordially Invite you to Celebrate the Barat Ceremony of Their Beloved Daughter"
        : "Cordially Invite you to Celebrate the Wedding Ceremony of Their Beloved Daughter",
    },

    bismillah: {
      arabic: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ",
      translation: "In the name of Allah, the Most Gracious, the Most Merciful",
    },

    quran: {
      arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
      translation: "And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy.",
      reference: "Surah Ar-Rum (30:21)",
    },

    events: isBaratOnly ? [baratEvent] : [baratEvent],
    baratEvent: baratEvent,
    walimaEvent: isBaratOnly ? null : walimaEvent,

    // Countdown targets Barat date/time
    countdownTarget: "2026-12-26T19:00:00+05:00",

    rsvp: {
      heading: "R.S.V.P",
      subtitle: "Your presence will be our greatest honor",
      family: "All Family & Friends",
      defaultWhatsApp: "923200070059",
    },

    contacts: [
      {
        name: "Muhammad Arshad",
        phone: "03009617398",
        displayPhone: "0300-9617398",
        whatsapp: "923009617398",
      },
      {
        name: "Muhammad Ahtisham",
        phone: "03201203102",
        displayPhone: "0320-1203102",
        whatsapp: "923201203102",
      },
      {
        name: "Muhammad Haris",
        phone: "03202612040",
        displayPhone: "0320-2612040",
        whatsapp: "923202612040",
      },
      {
        name: "Abdullah Arshad",
        phone: "03200070059",
        displayPhone: "0320-0070059",
        whatsapp: "923200070059",
      },
    ],

    gifts: {
      message: "Your prayers, love, and joyous presence are the most precious blessings for the couple.",
    },

    closing: {
      message: "We eagerly look forward to celebrating this blessed day with you and your family!",
      signature: "",
    },

    media: {
      heroImage: "/hero-arch.jpg",
      walimaImage: "/walima-flowers.jpg",
      audioUrl: "/music.mp3",
      audioTitle: "Traditional Shehnai & Sitar Melody",
    }
  };
}

export const weddingData = getWeddingData('both');

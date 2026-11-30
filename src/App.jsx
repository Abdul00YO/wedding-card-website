import React, { useRef, useState, useEffect } from 'react';
import { getWeddingData } from './config/weddingData';
import Envelope from './components/Envelope';
import AudioPlayer from './components/AudioPlayer';
import Hero from './components/Hero';
import QuranVerse from './components/QuranVerse';
import Countdown from './components/Countdown';
import EventDetails from './components/EventDetails';
import WalimaInvitation from './components/WalimaInvitation';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function getEventMode() {
  if (typeof window === 'undefined') return 'both';
  
  // 1. Check query parameters (?event=barat, ?invite=barat, ?type=barat)
  const searchParams = new URLSearchParams(window.location.search);
  const param = searchParams.get('event') || searchParams.get('invite') || searchParams.get('type');
  if (param) {
    return param.toLowerCase() === 'barat' ? 'barat' : 'both';
  }

  // 2. Check path (/barat) or hash (#/barat or #barat)
  const pathname = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();

  if (pathname.includes('barat') || hash.includes('barat')) {
    return 'barat';
  }

  // Default: both Barat and Walima
  return 'both';
}

export default function App() {
  const [mode, setMode] = useState(getEventMode);
  const currentWeddingData = getWeddingData(mode);
  const audioPlayerRef = useRef(null);
  const [hasOpened, setHasOpened] = useState(false);

  useEffect(() => {
    const handleRouteChange = () => {
      setMode(getEventMode());
    };
    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
    };
  }, []);

  const handleEnvelopeOpen = () => {
    setHasOpened(true);
    if (audioPlayerRef.current) {
      audioPlayerRef.current.playMusic();
    }
  };

  return (
    <div className="min-h-screen bg-[#1c0a10] py-0 sm:py-8 px-0 sm:px-4 flex items-center justify-center">
      {/* Interactive 3D Envelope Overlay */}
      <Envelope 
        onOpen={handleEnvelopeOpen} 
        couple={currentWeddingData.couple} 
        envelopeTag={currentWeddingData.envelopeTag} 
      />

      {/* Floating Audio Controller */}
      <AudioPlayer ref={audioPlayerRef} audioUrl={currentWeddingData.media.audioUrl} />

      {/* Main Luxury Invitation Card Container */}
      <main className="w-full max-w-[460px] paper-card min-h-screen shadow-card relative overflow-hidden sm:rounded-[24px] border sm:border-gold/30">
        {/* Subtle decorative inner border */}
        <div className="pointer-events-none absolute inset-2.5 sm:inset-3 rounded-[18px] border border-gold/25" />

        {/* Hero Section */}
        <Hero data={currentWeddingData} />

        {/* Quranic Verse */}
        <QuranVerse quran={currentWeddingData.quran} />

        {/* Live Countdown Timer */}
        <Countdown targetDate={currentWeddingData.countdownTarget} />

        {/* Barat Ceremony Details (Hotel Javson) */}
        <EventDetails events={[currentWeddingData.baratEvent]} />

        {/* Dedicated Walima Invitation Page / Section (Appears right below Hotel Javson when Walima is included) */}
        {currentWeddingData.mode === 'both' && currentWeddingData.walimaEvent && (
          <WalimaInvitation 
            walimaEvent={currentWeddingData.walimaEvent} 
            couple={currentWeddingData.couple} 
            image={currentWeddingData.media.walimaImage}
          />
        )}

        {/* Family Contact Directory with Quick Call & WhatsApp */}
        <ContactSection contacts={currentWeddingData.contacts} />

        {/* Footer & Blessing Note */}
        <Footer gifts={currentWeddingData.gifts} closing={currentWeddingData.closing} />
      </main>
    </div>
  );
}

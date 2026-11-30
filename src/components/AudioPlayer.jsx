import React, { useState, useRef, useEffect, forwardRef, useImperativeHandle } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

const AudioPlayer = forwardRef(({ audioUrl }, ref) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useImperativeHandle(ref, () => ({
    playMusic: () => {
      if (audioRef.current) {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch((err) => {
            console.log("Audio autoplay prevented by browser:", err);
          });
      }
    },
    pauseMusic: () => {
      if (audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    }
  }));

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(console.error);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={audioUrl} loop preload="auto" />
      
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={toggleMusic}
          aria-label={isPlaying ? "Mute wedding music" : "Play wedding music"}
          className="relative flex items-center gap-2.5 px-3.5 py-2.5 rounded-full bg-burgundy/90 hover:bg-burgundy text-gold-shimmer shadow-[0_4px_20px_rgba(40,10,18,0.5)] border border-gold/40 backdrop-blur-md transition-all duration-300 active:scale-95 group"
        >
          {isPlaying ? (
            <div className="flex items-center gap-0.5 h-4 w-4 justify-center">
              <span className="w-[3px] bg-gold rounded-full animate-[pulse_0.6s_ease-in-out_infinite] h-3"></span>
              <span className="w-[3px] bg-gold rounded-full animate-[pulse_0.8s_ease-in-out_infinite_0.2s] h-4"></span>
              <span className="w-[3px] bg-gold rounded-full animate-[pulse_0.7s_ease-in-out_infinite_0.4s] h-2.5"></span>
            </div>
          ) : (
            <VolumeX className="w-4 h-4 text-rose-light group-hover:text-gold transition-colors" />
          )}

          <span className="text-[11px] font-serif uppercase tracking-widest text-gold-light pr-1 hidden sm:inline-block">
            {isPlaying ? "Music Playing" : "Play Music"}
          </span>
        </button>
      </div>
    </>
  );
});

export default AudioPlayer;
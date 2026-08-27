import React, { useState, useEffect } from 'react';
import { Music, VolumeX, Sparkles } from 'lucide-react';
import { ambientMusic } from '../utils/audioSynth';

export const MusicButton: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);

  useEffect(() => {
    return () => {
      ambientMusic.stop();
    };
  }, []);

  const handleToggle = () => {
    setHasInteracted(true);
    const state = ambientMusic.toggle();
    setIsPlaying(state);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex items-center gap-3">
      <button
        onClick={handleToggle}
        id="music-toggle-btn"
        className={`group relative flex items-center gap-2.5 px-4 py-2.5 rounded-full shadow-lg transition-all duration-300 backdrop-blur-md border ${
          isPlaying
            ? 'bg-[#4A3E3D] text-[#FBF8F5] border-[#D4AF37]/50 shadow-[#D4AF37]/20 scale-105'
            : 'bg-white/85 text-[#6B5E5B] hover:text-[#4A3E3D] border-[#E8DCCF] hover:bg-white hover:shadow-xl'
        }`}
        title={isPlaying ? 'إيقاف الموسيقى الهادئة' : 'تشغيل موسيقى هادئة'}
        aria-label={isPlaying ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}
      >
        <div className="relative">
          {isPlaying ? (
            <Music className="w-5 h-5 text-[#D4AF37] animate-bounce" />
          ) : (
            <VolumeX className="w-5 h-5 text-[#8C7A75] group-hover:text-[#4A3E3D]" />
          )}
          {isPlaying && (
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]"></span>
            </span>
          )}
        </div>
        
        <span className="text-xs font-semibold tracking-wide">
          {isPlaying ? 'الموسيقى شغالة 🎵' : 'موسيقى هادية 🎵'}
        </span>
      </button>

      {!hasInteracted && !isPlaying && (
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F5EFEB] border border-[#E5DCD3] text-[#7A6B66] text-xs shadow-sm animate-pulse">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
          <span>ممكن تشغلي موسيقى رايقة هنا</span>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { BIRTHDAY_DATA } from '../data/birthdayData';
import { triggerCelebrationFireworks } from '../utils/confetti';
import { ambientMusic } from '../utils/audioSynth';
import { Sparkles, ArrowUp, PartyPopper, Heart } from 'lucide-react';

interface FinalCelebrationProps {
  onScrollToTop: () => void;
}

export const FinalCelebration: React.FC<FinalCelebrationProps> = ({ onScrollToTop }) => {
  const { finalCelebration } = BIRTHDAY_DATA;

  const handleCelebrateAgain = () => {
    ambientMusic.playChime();
    triggerCelebrationFireworks();
  };

  const handleTopClick = () => {
    ambientMusic.playPopSound();
    onScrollToTop();
  };

  return (
    <footer id="celebration-section" className="relative min-h-[80vh] flex flex-col justify-between items-center text-center px-4 py-16 sm:py-24 border-t border-[#DFCAAE] bg-gradient-to-b from-[#FAF7F2] via-[#F4ECE1] to-[#ECE1D2]">
      
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 sm:w-[600px] h-96 sm:h-[600px] bg-[#E6C687]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center my-auto">
        
        {/* Celebration Luxury Emblem */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-[#382B24] text-[#E6C687] flex items-center justify-center mb-8 shadow-2xl border border-[#8C6E5A] animate-bounce">
          <PartyPopper className="w-10 h-10 sm:w-12 sm:h-12" />
        </div>

        {/* Grand Headline */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#32231D] mb-5 font-display leading-tight tracking-tight">
          {finalCelebration.headline}
        </h2>

        {/* Middle Line */}
        <p className="text-xl sm:text-3xl font-extrabold text-[#63493C] mb-4 font-display">
          {finalCelebration.subheadline}
        </p>

        {/* Warm Closing Blessing */}
        <p className="text-base sm:text-xl text-[#786154] max-w-xl mx-auto mb-10 leading-relaxed font-medium">
          {finalCelebration.blessing}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <button
            onClick={handleCelebrateAgain}
            className="inline-flex items-center gap-2 px-9 py-4 rounded-full bg-[#382B24] text-[#FAF7F2] text-sm sm:text-base font-bold shadow-2xl hover:bg-[#281E19] hover:scale-105 transition-all duration-300 border border-[#8C6E5A]"
          >
            <Sparkles className="w-5 h-5 text-[#E6C687] animate-pulse" />
            <span>إطلاق ألعاب نارية واحتفال 🎊</span>
          </button>

          <button
            onClick={handleTopClick}
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full glass-luxury border border-[#DFCAAE] text-[#553E32] text-sm sm:text-base font-bold hover:bg-white transition-all shadow-md"
          >
            <ArrowUp className="w-4 h-4" />
            <span>العودة للبداية 🎈</span>
          </button>
        </div>
      </div>

      {/* Elegant Sincere Footer */}
      <div className="relative z-10 w-full pt-8 border-t border-[#DFCAAE]/70 text-xs sm:text-sm text-[#7E6457] font-semibold flex flex-col sm:flex-row items-center justify-center gap-2">
        <div className="flex items-center gap-1.5">
          <Heart className="w-3.5 h-3.5 text-[#B8860B] fill-[#B8860B]" />
          <span>{finalCelebration.footer}</span>
        </div>
        <span className="hidden sm:inline">•</span>
        <span>سنة 19 مليانة خير وبركة وتوفيق يا رب ✨</span>
      </div>
    </footer>
  );
};


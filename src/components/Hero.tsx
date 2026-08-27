import React from 'react';
import { BIRTHDAY_DATA } from '../data/birthdayData';
import { triggerGentleSparkles } from '../utils/confetti';
import { ambientMusic } from '../utils/audioSynth';
import { Sparkles, ArrowDown, Gift, Crown, Stars } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStart }) => {
  const { hero } = BIRTHDAY_DATA;

  const handleStart = () => {
    ambientMusic.playChime();
    triggerGentleSparkles();
    onStart();
  };

  return (
    <header className="relative min-h-[95vh] sm:min-h-screen flex items-center justify-center px-4 py-12 overflow-hidden">
      {/* Dynamic Luxury Radial Backdrops */}
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[420px] sm:w-[700px] h-[420px] sm:h-[700px] bg-gradient-to-b from-[#EEDDC8]/50 via-[#E4CEB8]/25 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-80 h-80 bg-[#DFCAAE]/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-80 h-80 bg-[#E6D4BE]/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Luxury Gold Monogram Emblem */}
        <div className="relative mb-6 group cursor-pointer" onClick={() => { ambientMusic.playChime(); triggerGentleSparkles(); }}>
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full glass-luxury border border-[#D5B992]/80 flex items-center justify-center shadow-lg shadow-[#8B6B4D]/10 group-hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-dashed border-[#B8860B]/60 flex flex-col items-center justify-center bg-gradient-to-tr from-[#FFFDF9] to-[#F5ECE1]">
              <Crown className="w-5 h-5 sm:w-6 sm:h-6 text-[#B8860B] animate-pulse" />
              <span className="font-serif-en text-xs sm:text-sm font-bold tracking-widest text-[#785E53]">19th</span>
            </div>
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#3B2C24] text-[#F3E5D4] text-[10px] sm:text-xs font-semibold tracking-wider shadow-sm uppercase">
            Special Edition
          </div>
        </div>

        {/* Subtle Top Luxury Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-luxury border border-[#D8C2AA] text-[#6E4F3E] text-sm sm:text-base font-medium shadow-sm mb-6 transition-all hover:border-[#B8860B]">
          <Sparkles className="w-4 h-4 text-[#B8860B]" />
          <span>{hero.badge}</span>
          <Stars className="w-3.5 h-3.5 text-[#B8860B]" />
        </div>

        {/* Main Grand Birthday Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-[#30231D] mb-6 leading-tight font-display">
          {hero.title}
        </h1>

        {/* Warm Subtitle with refined typography */}
        <p className="text-lg sm:text-2xl text-[#685348] font-normal max-w-2xl mx-auto mb-8 leading-relaxed">
          {hero.subtitle}
        </p>

        {/* Editorial Date & Age Pill */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 px-6 py-2.5 rounded-2xl glass-luxury border border-[#D8C4AE] mb-10 text-xs sm:text-sm text-[#5D4638] font-semibold">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#B8860B] animate-ping" />
            1 سبتمبر 2026
          </span>
          <span className="text-[#C4A98B]">|</span>
          <span>19 سنة من الطيبة والضحكة الحلوة ✨</span>
        </div>

        {/* Main CTA Button */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button
            id="hero-start-button"
            onClick={handleStart}
            className="group relative inline-flex items-center justify-center gap-3 px-9 sm:px-12 py-4 sm:py-5 rounded-full bg-gradient-to-r from-[#382B24] via-[#4E3D34] to-[#382B24] text-[#FAF7F2] text-lg sm:text-xl font-bold shadow-xl shadow-[#382B24]/20 hover:shadow-2xl hover:shadow-[#B8860B]/20 hover:-translate-y-1 active:translate-y-0 transition-all duration-300 border border-[#8C6D58]"
          >
            <Gift className="w-5 h-5 text-[#E6C687] group-hover:rotate-12 transition-transform duration-300" />
            <span>{hero.cta}</span>
            <ArrowDown className="w-4 h-4 text-[#D8C2B3] group-hover:translate-y-1 transition-transform duration-300" />
          </button>
        </div>

        {/* Subtle Indicator */}
        <div className="mt-12 flex flex-col items-center gap-2 opacity-70">
          <span className="text-xs text-[#7A6458] font-medium tracking-wide">
            استكشفي رحلة الـ 19 والمفاجآت بالأسفل
          </span>
          <div className="w-1.5 h-6 rounded-full bg-gradient-to-b from-[#B8860B] to-transparent animate-bounce" />
        </div>
      </div>
    </header>
  );
};


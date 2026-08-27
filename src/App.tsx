import React, { useState, useEffect } from 'react';
import { FloatingParticles } from './components/FloatingParticles';
import { MusicButton } from './components/MusicButton';
import { Hero } from './components/Hero';
import { Countdown } from './components/Countdown';
import { PersonalityCards } from './components/PersonalityCards';
import { Favorites } from './components/Favorites';
import { DreamSection } from './components/DreamSection';
import { Wishes } from './components/Wishes';
import { BirthdayMessage } from './components/BirthdayMessage';
import { GiftBox } from './components/GiftBox';
import { BirthdayCake } from './components/BirthdayCake';
import { FinalCelebration } from './components/FinalCelebration';
import { ambientMusic } from './utils/audioSynth';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');

  const scrollToSection = (id: string) => {
    ambientMusic.playPopSound();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    ambientMusic.playPopSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const chapters = [
    { id: 'hero-section', label: 'البداية' },
    { id: 'countdown-section', label: 'العد' },
    { id: 'personality-section', label: 'شهد' },
    { id: 'favorites-section', label: 'المفضلات' },
    { id: 'dream-section', label: 'الميزانية 🎓' },
    { id: 'wishes-section', label: 'الدعوات' },
    { id: 'message-section', label: 'الرسالة' },
    { id: 'gift-section', label: 'الهدية' },
    { id: 'cake-section', label: 'التورتة 🎂' },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#4A3E3D] relative overflow-x-hidden font-display selection:bg-[#E2D4C3] selection:text-[#382C29]">
      {/* Background Floating Shimmer & Particles */}
      <FloatingParticles />

      {/* Floating Audio Controller */}
      <MusicButton />

      {/* Top Subtle Sticky Header Bar */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/85 backdrop-blur-md border-b border-[#DFCAAE]/70 py-3 px-4 sm:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B8860B] animate-ping" />
          <span className="text-sm sm:text-base font-extrabold tracking-wide text-[#32231D]">
            Shahd's 19th Birthday • 1 September ✨
          </span>
        </div>
        
        {/* Desktop Quick Jump Pills */}
        <div className="hidden lg:flex items-center gap-1.5 overflow-x-auto max-w-xl py-1">
          {chapters.map((ch) => (
            <button
              key={ch.id}
              onClick={() => scrollToSection(ch.id)}
              className="px-2.5 py-1 rounded-full text-xs font-semibold text-[#6D5447] hover:text-[#32231D] hover:bg-[#EFE4D6] transition-all cursor-pointer whitespace-nowrap"
            >
              {ch.label}
            </button>
          ))}
        </div>

        <div className="text-xs font-bold text-[#6D5447] bg-[#EFE4D6] px-3.5 py-1 rounded-full border border-[#D8C2AA] flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#B8860B]" />
          <span>العام الـ 19 🎂</span>
        </div>
      </header>

      {/* Main Content Sections */}
      <main className="relative z-10 space-y-10 sm:space-y-16">
        {/* SECTION 1: Welcome Screen */}
        <Hero onStart={() => scrollToSection('countdown-section')} />

        {/* SECTION 2: Birthday Countdown */}
        <Countdown />

        {/* SECTION 3: Personality Cards ("شهد في كام كلمة؟ 👀") */}
        <PersonalityCards />

        {/* SECTION 4: Things Shahd Loves ("الحاجات اللي شهد بتحبها 🤍") */}
        <Favorites />

        {/* SECTION 5: Her Dream ("الحلم اللي مستنيها 🎓") */}
        <DreamSection />

        {/* SECTION 6: Birthday Wishes ("أمنياتي لشهد في سنتها الـ19 🌷") */}
        <Wishes />

        {/* SECTION 7: The Birthday Message (Typewriter Reveal 💌) */}
        <BirthdayMessage />

        {/* SECTION 9: Interactive Gift Box ("في حاجة أخيرة... 🎁") */}
        <GiftBox onContinue={() => scrollToSection('cake-section')} />

        {/* SECTION 10: Birthday Cake with 19 Candles ("اتمني أمنية قبل ما تطفي الشمع 🎂✨") */}
        <BirthdayCake />

        {/* SECTION 11: Final Celebration */}
        <FinalCelebration onScrollToTop={scrollToTop} />
      </main>
    </div>
  );
}


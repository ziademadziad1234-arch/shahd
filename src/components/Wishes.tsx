import React, { useState } from 'react';
import { BIRTHDAY_DATA } from '../data/birthdayData';
import { Heart, Sparkles, Star } from 'lucide-react';
import { ambientMusic } from '../utils/audioSynth';
import { triggerGentleSparkles } from '../utils/confetti';

export const Wishes: React.FC = () => {
  const { wishes } = BIRTHDAY_DATA;
  const [blessedCard, setBlessedCard] = useState<string | null>(null);

  const handleCardClick = (id: string) => {
    ambientMusic.playChime();
    setBlessedCard(blessedCard === id ? null : id);
    triggerGentleSparkles();
  };

  return (
    <section id="wishes-section" className="py-16 px-4 relative z-10 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#EFE4D6] border border-[#D8C2AA] text-[#63493C] text-xs sm:text-sm font-semibold mb-3">
          <Heart className="w-4 h-4 text-[#B8860B]" />
          <span>دعوات صادقة 🌷</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#32231D] mb-3 font-display">
          {wishes.title}
        </h2>
        <p className="text-[#6C5346] text-sm sm:text-base leading-relaxed">
          {wishes.subtitle}
        </p>
      </div>

      {/* 4 Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        {wishes.cards.map((wish) => {
          const isBlessed = blessedCard === wish.id;

          return (
            <div
              key={wish.id}
              onClick={() => handleCardClick(wish.id)}
              className={`group cursor-pointer rounded-3xl p-8 glass-luxury transition-all duration-300 flex items-start gap-5 hover:-translate-y-2 ${
                isBlessed
                  ? 'border-[#B8860B] ring-2 ring-[#B8860B]/30 shadow-2xl bg-gradient-to-b from-[#FFFDF9] to-[#F5ECE1]'
                  : 'hover:border-[#B8860B]/60 shadow-lg'
              }`}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FFFDF9] to-[#EFE4D6] border border-[#D8C2AA] flex items-center justify-center text-3xl shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-md">
                {wish.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1.5">
                  <h3 className="text-xl font-bold text-[#32231D] font-display">
                    {wish.title}
                  </h3>
                  {isBlessed && (
                    <Star className="w-4 h-4 text-[#B8860B] fill-[#B8860B] animate-pulse" />
                  )}
                </div>
                <p className="text-[#5C4539] text-sm sm:text-base leading-relaxed mb-3">
                  {wish.text}
                </p>
                <span className="text-[11px] font-semibold text-[#8B6E5F] group-hover:text-[#B8860B] transition-colors">
                  {isBlessed ? 'اللهم آمين يا رب 🤲' : 'اضغطي للتأمين على الدعوة ✨'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Large Final Wish Message Card */}
      <div className="rounded-3xl p-8 sm:p-12 glass-luxury border border-[#DFCAAE] shadow-xl text-center max-w-3xl mx-auto relative overflow-hidden">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#382B24] to-[#554035] text-[#E6C687] mx-auto flex items-center justify-center mb-5 shadow-lg">
          <Sparkles className="w-6 h-6 text-[#E6C687]" />
        </div>
        <p className="text-xl sm:text-3xl font-extrabold text-[#32231D] leading-relaxed font-display max-w-2xl mx-auto mb-3">
          "{wishes.finalMessage}"
        </p>
        <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#8B6E5F]">
          <span>سنة 19 مباركة ومليانة فرح ورضا وتوفيق</span>
        </div>
      </div>
    </section>
  );
};


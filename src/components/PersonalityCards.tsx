import React, { useState } from 'react';
import { BIRTHDAY_DATA } from '../data/birthdayData';
import { Coffee, Sparkles, Moon, Smile, CheckCircle2, Heart, Award } from 'lucide-react';
import { triggerGentleSparkles } from '../utils/confetti';
import { ambientMusic } from '../utils/audioSynth';

export const PersonalityCards: React.FC = () => {
  const { personality } = BIRTHDAY_DATA;
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Coffee':
        return <Coffee className="w-6 h-6 text-[#B8860B]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#B8860B]" />;
      case 'Moon':
        return <Moon className="w-6 h-6 text-[#B8860B]" />;
      default:
        return <Smile className="w-6 h-6 text-[#B8860B]" />;
    }
  };

  const handleCardClick = (id: string) => {
    ambientMusic.playChime();
    setActiveCard(activeCard === id ? null : id);
    triggerGentleSparkles();
  };

  return (
    <section id="personality-section" className="py-16 px-4 relative z-10 max-w-6xl mx-auto">
      {/* Section Heading */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#EFE4D6] border border-[#D8C2AA] text-[#63493C] text-xs sm:text-sm font-semibold mb-3">
          <Award className="w-4 h-4 text-[#B8860B]" />
          <span>عن قرب • شخصية استثنائية</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#32231D] mb-3 font-display">
          {personality.title}
        </h2>
        <p className="text-[#6C5346] text-sm sm:text-base leading-relaxed">
          {personality.subtitle}
        </p>
      </div>

      {/* Modern Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {personality.cards.map((card) => {
          const isSelected = activeCard === card.id;

          return (
            <div
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              className={`group cursor-pointer relative glass-luxury rounded-3xl p-8 transition-all duration-300 flex flex-col justify-between hover:-translate-y-2 ${
                isSelected
                  ? 'border-[#B8860B] ring-2 ring-[#B8860B]/30 shadow-2xl bg-gradient-to-b from-[#FFFDF9] to-[#F5ECE1]'
                  : 'hover:border-[#B8860B]/60 shadow-lg'
              }`}
            >
              {/* Top Accent Icon & Badge */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFFDF9] to-[#EFE4D6] border border-[#D8C2AA] flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    {getIcon(card.iconName)}
                  </div>
                  <span className="text-xs font-bold px-3.5 py-1 rounded-full bg-[#EFE4D6] text-[#5A3F31] border border-[#DFCBB5] shadow-2xs">
                    {card.badge}
                  </span>
                </div>

                {/* Card Title */}
                <h3 className="text-2xl font-bold text-[#32231D] mb-1 font-display">
                  {card.title}
                </h3>
                
                <span className="text-xs text-[#8B6E5F] font-semibold block mb-4">
                  {card.subtitle}
                </span>

                {/* Description */}
                <p className="text-[#5C4539] text-sm sm:text-base leading-relaxed mb-6">
                  {card.description}
                </p>
              </div>

              {/* Bottom Interactive Touch */}
              <div className="pt-4 border-t border-[#DFCAAE]/70 flex items-center justify-between text-xs font-semibold">
                <span className={`transition-colors ${isSelected ? 'text-[#B8860B]' : 'text-[#8A6C5D] group-hover:text-[#32231D]'}`}>
                  {isSelected ? 'صفة أصيلة ومضمونة 100%' : 'اضغطي للتصديق ✨'}
                </span>
                {isSelected ? (
                  <Heart className="w-4 h-4 text-[#B8860B] fill-[#B8860B] animate-pulse" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-[#C5AB96] group-hover:text-[#B8860B] transition-colors" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};


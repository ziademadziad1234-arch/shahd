import React, { useState } from 'react';
import { BIRTHDAY_DATA } from '../data/birthdayData';
import { ambientMusic } from '../utils/audioSynth';
import { triggerGentleSparkles } from '../utils/confetti';
import { Sparkles, HeartHandshake, Eye, Music, Volume2 } from 'lucide-react';

export const Favorites: React.FC = () => {
  const { favorites } = BIRTHDAY_DATA;
  const [selectedFavorite, setSelectedFavorite] = useState<string | null>(null);

  const handleCardClick = (id: string, category: string) => {
    setSelectedFavorite(selectedFavorite === id ? null : id);
    triggerGentleSparkles();

    // Contextual sound triggers based on the favorite item
    if (category.includes('أغاني') || id.includes('turkish')) {
      ambientMusic.playTurkishSnippet();
    } else {
      ambientMusic.playChime();
    }
  };

  return (
    <section id="favorites-section" className="py-16 px-4 relative z-10 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#EFE4D6] border border-[#D8C2AA] text-[#63493C] text-xs sm:text-sm font-semibold mb-3">
          <HeartHandshake className="w-4 h-4 text-[#B8860B]" />
          <span>المفضّلات • أشياء تصنع يومها</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#32231D] mb-3 font-display">
          {favorites.title}
        </h2>
        <p className="text-[#6C5346] text-sm sm:text-base leading-relaxed">
          {favorites.subtitle}
        </p>
      </div>

      {/* Grid with Luxury Bento Arrangement */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favorites.items.map((item, idx) => {
          const isSelected = selectedFavorite === item.id;
          const isWide = idx === 0 || idx === 3;

          return (
            <div
              key={item.id}
              onClick={() => handleCardClick(item.id, item.category)}
              className={`group cursor-pointer rounded-3xl p-7 transition-all duration-300 glass-luxury flex flex-col justify-between hover:-translate-y-2 ${
                isWide ? 'md:col-span-1 lg:col-span-1' : ''
              } ${
                isSelected
                  ? 'border-[#B8860B] ring-2 ring-[#B8860B]/30 shadow-2xl bg-gradient-to-b from-[#FFFDF9] to-[#F5ECE1]'
                  : 'hover:border-[#B8860B]/60 shadow-lg'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFFDF9] to-[#EFE4D6] border border-[#D8C2AA] flex items-center justify-center text-3xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-md">
                    {item.icon}
                  </div>
                  <div className="flex items-center gap-1.5">
                    {item.category.includes('أغاني') && (
                      <span className="p-1 rounded-full bg-[#EFE4D6] text-[#B8860B]">
                        <Music className="w-3 h-3 animate-bounce" />
                      </span>
                    )}
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#EFE4D6] text-[#5A3F31] border border-[#DFCBB5]">
                      {item.category}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#32231D] mb-2 font-display">
                  {item.title}
                </h3>
                <p className="text-[#5C4539] text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              <div>
                {item.quote && (
                  <div className="pt-3 border-t border-[#DFCAAE]/70 text-xs text-[#7A6458] font-medium italic flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#B8860B] shrink-0" />
                      <span>{item.quote}</span>
                    </div>
                    {item.category.includes('أغاني') && (
                      <Volume2 className="w-3.5 h-3.5 text-[#B8860B]" />
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 text-center">
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#6C5346] glass-luxury px-5 py-2 rounded-full border border-[#D8C2AA]">
          <Eye className="w-3.5 h-3.5 text-[#B8860B]" />
          <span>اضغطي على أي بطاقة لتشغيل النغمات والمؤثرات التفاعلية ✨</span>
        </span>
      </div>
    </section>
  );
};


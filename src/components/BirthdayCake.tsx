import React, { useState } from 'react';
import { BIRTHDAY_DATA } from '../data/birthdayData';
import { triggerCelebrationFireworks, triggerGentleSparkles } from '../utils/confetti';
import { ambientMusic } from '../utils/audioSynth';
import { Sparkles, Flame, RotateCcw, Heart, Wand2 } from 'lucide-react';

export const BirthdayCake: React.FC = () => {
  const { cake } = BIRTHDAY_DATA;
  const [blownCandles, setBlownCandles] = useState<boolean[]>(new Array(19).fill(false));
  const [screenGlow, setScreenGlow] = useState<boolean>(false);
  const [customWish, setCustomWish] = useState<string>('');
  const [wishSaved, setWishSaved] = useState<boolean>(false);

  const allBlownOut = blownCandles.every(Boolean);

  const handleBlowAll = () => {
    ambientMusic.playBlowSound();
    setBlownCandles(new Array(19).fill(true));
    setScreenGlow(true);

    setTimeout(() => {
      setScreenGlow(false);
      triggerCelebrationFireworks();
      ambientMusic.playChime();
    }, 500);
  };

  const handleTapCandle = (index: number) => {
    ambientMusic.playBlowSound();
    const newBlown = [...blownCandles];
    newBlown[index] = !newBlown[index];
    setBlownCandles(newBlown);

    if (newBlown.every(Boolean)) {
      triggerCelebrationFireworks();
      ambientMusic.playChime();
    } else {
      triggerGentleSparkles();
    }
  };

  const handleRelight = () => {
    ambientMusic.playChime();
    setBlownCandles(new Array(19).fill(false));
    setWishSaved(false);
  };

  return (
    <section id="cake-section" className="py-16 px-4 relative z-10 max-w-4xl mx-auto">
      {/* Screen glow flash effect upon blowing out candles */}
      {screenGlow && (
        <div className="fixed inset-0 bg-white/50 z-50 pointer-events-none transition-opacity duration-500 animate-out fade-out" />
      )}

      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#EFE4D6] border border-[#D8C2AA] text-[#63493C] text-xs sm:text-sm font-semibold mb-3">
          <Sparkles className="w-4 h-4 text-[#B8860B]" />
          <span>تورتة الـ 19 ربيعا 🎂</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#32231D] mb-3 font-display">
          {cake.wishPrompt}
        </h2>
        <p className="text-[#6C5346] text-sm sm:text-base leading-relaxed">
          19 شمعة ترمز لكل سنة حلوة.. اتمني أمنية واطفي الشمع بالضغط عليه أو بالزر السحري ✨
        </p>
      </div>

      {/* Interactive Birthday Cake Canvas */}
      <div className="glass-luxury rounded-3xl p-6 sm:p-12 border border-[#DFCAAE] shadow-2xl text-center relative overflow-hidden flex flex-col items-center">
        
        {/* Optional Custom Secret Wish Box */}
        {!allBlownOut && (
          <div className="w-full max-w-md mb-8 p-4 rounded-2xl bg-white/70 border border-[#E5D5C4] shadow-sm">
            <div className="flex items-center gap-2 mb-2 text-xs font-bold text-[#6D5447]">
              <Wand2 className="w-4 h-4 text-[#B8860B]" />
              <span>صندوق الأمنيات السري لشهد (اختياري) 🤫</span>
            </div>
            <input
              type="text"
              value={customWish}
              onChange={(e) => setCustomWish(e.target.value)}
              placeholder="اكتبي أمنيتك للعام الـ 19 هنا..."
              className="w-full px-4 py-2.5 rounded-xl border border-[#DFCAAE] bg-white text-right text-xs sm:text-sm text-[#32231D] focus:outline-none focus:border-[#B8860B]"
            />
          </div>
        )}

        {/* Cake Container */}
        <div className="relative w-full max-w-md my-4 flex flex-col items-center select-none">
          
          {/* 19 Interactive Candles Grid */}
          <div className="relative z-20 flex flex-wrap justify-center items-end gap-1.5 sm:gap-2 px-4 -mb-2.5 w-full">
            {blownCandles.map((isBlown, index) => (
              <div
                key={index}
                onClick={() => handleTapCandle(index)}
                className="group cursor-pointer flex flex-col items-center p-0.5 hover:scale-125 transition-transform"
                title={`شمعة سنة ${index + 1} - اضغطي لإطفائها`}
              >
                {/* Flame */}
                {!isBlown ? (
                  <div className="w-3 h-5 sm:w-3.5 sm:h-6 bg-gradient-to-t from-[#D97706] via-[#F59E0B] to-[#FEF08A] rounded-full animate-flame shadow-[0_0_10px_#F59E0B] mb-0.5" />
                ) : (
                  <div className="w-1.5 h-3 bg-gray-400/30 rounded-full mb-0.5 animate-pulse" />
                )}
                {/* Candle Stick */}
                <div
                  className={`w-1.5 sm:w-2.5 rounded-t-sm shadow-xs ${
                    index % 3 === 0
                      ? 'h-8 sm:h-11 bg-[#E8D7C3] border-t border-[#B8860B]'
                      : index % 3 === 1
                      ? 'h-9 sm:h-12 bg-[#D8C2B3] border-t border-[#8C6E5A]'
                      : 'h-8 sm:h-11 bg-[#FAF0E6] border-t border-[#C5A880]'
                  }`}
                />
              </div>
            ))}
          </div>

          {/* Top Layer of Cake */}
          <div className="relative z-10 w-72 sm:w-88 h-18 sm:h-22 bg-gradient-to-r from-[#ECDBC9] via-[#FBF5EE] to-[#E5D2BE] rounded-t-3xl border-t-4 border-[#B8860B]/60 shadow-lg flex items-center justify-center">
            {/* Frosting Drips */}
            <div className="absolute -bottom-2 inset-x-0 flex justify-around px-4">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="w-4 h-3 bg-[#FBF5EE] rounded-b-full shadow-xs" />
              ))}
            </div>
            <span className="text-xs sm:text-sm font-bold text-[#553E32] tracking-widest uppercase font-display">
              ✦ 19 YEARS OF SUCCESS ✦
            </span>
          </div>

          {/* Middle Decorative Luxury Ring */}
          <div className="w-80 sm:w-96 h-7 bg-[#48352C] shadow-inner flex items-center justify-center text-[11px] text-[#FAF0E6] font-bold tracking-wider">
            <span>✨ HAPPY 19TH BIRTHDAY SHAHD ✨</span>
          </div>

          {/* Bottom Cake Base Layer */}
          <div className="w-88 sm:w-[420px] h-22 sm:h-26 bg-gradient-to-r from-[#2E211A] via-[#43322B] to-[#251A14] rounded-b-3xl shadow-2xl flex items-center justify-center relative overflow-hidden border-b-4 border-[#1E1510]">
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            <div className="relative z-10 text-center">
              <span className="text-2xl sm:text-3xl font-black text-[#E6C687] font-display">
                19
              </span>
            </div>
          </div>

          {/* Cake Stand Plate */}
          <div className="w-full sm:w-[460px] h-5 bg-gradient-to-r from-[#D5C2AF] via-[#FAF4ED] to-[#C2AE9A] rounded-full shadow-2xl mt-1 border-t border-white" />
        </div>

        {/* Post-blow or Pre-blow Status Area */}
        <div className="mt-8">
          {!allBlownOut ? (
            <button
              onClick={handleBlowAll}
              id="blow-candles-btn"
              className="inline-flex items-center gap-2.5 px-9 py-4 rounded-full bg-[#382B24] text-[#FAF7F2] text-base sm:text-lg font-bold shadow-2xl hover:scale-105 transition-all duration-300 border border-[#8C6E5A]"
            >
              <Flame className="w-5 h-5 text-[#FBBF24] animate-bounce" />
              <span>{cake.blowButton}</span>
            </button>
          ) : (
            <div className="flex flex-col items-center animate-in fade-in zoom-in duration-500">
              <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF9] border border-[#DFCAAE] max-w-lg mb-6 shadow-xl text-center">
                <p className="text-2xl sm:text-3xl font-extrabold text-[#32231D] mb-2 font-display">
                  {cake.fulfilledText}
                </p>
                <p className="text-sm sm:text-base text-[#5C4539] font-medium leading-relaxed mb-3">
                  {cake.storyText}
                </p>
                {customWish && (
                  <div className="mt-3 p-3 rounded-xl bg-[#EFE4D6]/60 text-xs text-[#553E32] font-semibold border border-[#D8C2AA]">
                    أمنيتك المسجلة: "{customWish}" — محققة بإذن الله 🤲✨
                  </div>
                )}
              </div>

              <button
                onClick={handleRelight}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#DFCAAE] text-[#553E32] text-xs sm:text-sm font-bold hover:bg-[#FAF4ED] transition-colors shadow-sm"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{cake.relightButton}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};


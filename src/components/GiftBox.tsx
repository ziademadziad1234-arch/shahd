import React, { useState } from 'react';
import { BIRTHDAY_DATA } from '../data/birthdayData';
import { triggerCelebrationFireworks, triggerGentleSparkles } from '../utils/confetti';
import { ambientMusic } from '../utils/audioSynth';
import { Gift, Sparkles, ArrowDown, RotateCcw, Award } from 'lucide-react';

interface GiftBoxProps {
  onContinue: () => void;
}

export const GiftBox: React.FC<GiftBoxProps> = ({ onContinue }) => {
  const { gift } = BIRTHDAY_DATA;
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleOpenGift = () => {
    if (!isOpen) {
      setIsOpen(true);
      ambientMusic.playChime();
      triggerCelebrationFireworks();
    }
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    ambientMusic.playPopSound();
    setIsOpen(false);
  };

  return (
    <section
      id="gift-section"
      className={`py-16 px-4 relative z-10 max-w-4xl mx-auto transition-all duration-700`}
    >
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#EFE4D6] border border-[#D8C2AA] text-[#63493C] text-xs sm:text-sm font-semibold mb-3">
          <Gift className="w-4 h-4 text-[#B8860B]" />
          <span>مفاجأة خاصة لشهد 🎁</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#32231D] mb-3 font-display">
          {gift.prompt}
        </h2>
        <p className="text-[#6C5346] text-sm sm:text-base leading-relaxed">
          {!isOpen ? gift.subtitle : 'تم فتح صندوق المفاجآت بنجاح ✨'}
        </p>
      </div>

      {/* 3D Gift Box Interactive Area */}
      <div className="flex flex-col items-center justify-center min-h-[380px] relative">
        {!isOpen ? (
          <div
            onClick={handleOpenGift}
            className="group cursor-pointer flex flex-col items-center justify-center p-8 transition-transform hover:scale-105 duration-300"
          >
            {/* CSS 3D Luxury Gift Box */}
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 flex flex-col items-center justify-center">
              {/* Gold Ribbon Bow */}
              <div className="relative z-20 -mb-4 flex justify-center items-center">
                <div className="w-12 h-12 rounded-full border-4 border-[#E6C687] bg-gradient-to-br from-[#B8860B] to-[#D5B992] shadow-xl group-hover:scale-110 transition-transform -rotate-12" />
                <div className="w-12 h-12 rounded-full border-4 border-[#E6C687] bg-gradient-to-br from-[#B8860B] to-[#D5B992] shadow-xl group-hover:scale-110 transition-transform rotate-12 -mr-4" />
              </div>

              {/* Gift Box Lid */}
              <div className="relative z-10 w-48 sm:w-56 h-14 bg-gradient-to-r from-[#2D201A] via-[#48352C] to-[#2D201A] rounded-t-2xl shadow-2xl border-b-2 border-[#E6C687] flex items-center justify-center group-hover:-translate-y-2 transition-transform">
                <div className="w-10 h-full bg-gradient-to-b from-[#E6C687] to-[#B8860B] shadow-inner" />
              </div>

              {/* Gift Box Body */}
              <div className="w-44 sm:w-52 h-36 bg-gradient-to-b from-[#382B24] via-[#2A1E18] to-[#1E1510] rounded-b-3xl shadow-2xl flex justify-center relative overflow-hidden border border-white/10">
                <div className="w-10 h-full bg-gradient-to-b from-[#E6C687] to-[#B8860B] shadow-inner" />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/10" />
              </div>

              {/* Sparkle Badges */}
              <div className="absolute -top-3 -right-3 animate-bounce">
                <Sparkles className="w-8 h-8 text-[#E6C687]" />
              </div>
            </div>

            <button className="mt-8 px-8 py-3.5 rounded-full bg-[#382B24] text-[#FAF7F2] text-sm font-bold shadow-xl group-hover:bg-[#281E19] group-hover:scale-105 transition-all border border-[#8C6E5A]">
              اضغطي هنا لفتح الهدية 🎁
            </button>
          </div>
        ) : (
          /* Opened Gift State & Reveal Card */
          <div className="w-full max-w-xl mx-auto glass-luxury rounded-3xl p-8 sm:p-12 border-2 border-[#D5B992] shadow-2xl text-center relative overflow-hidden animate-float">
            {/* Top Shimmer Badge */}
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#382B24] to-[#544136] text-[#E6C687] mx-auto flex items-center justify-center mb-6 shadow-xl animate-bounce">
              <Award className="w-8 h-8" />
            </div>

            <span className="text-xs uppercase tracking-widest font-bold text-[#B8860B] block mb-2 font-display">
              SPECIAL 19TH BIRTHDAY REVEAL
            </span>

            <h3 className="text-2xl sm:text-4xl font-extrabold text-[#32231D] mb-4 font-display">
              🎂 {gift.cardTitle} 🎂
            </h3>

            <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#B8860B] to-transparent mx-auto mb-6" />

            <p className="text-base sm:text-lg text-[#553E32] font-medium leading-relaxed mb-8 whitespace-pre-line">
              {gift.cardMessage}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={onContinue}
                id="continue-after-gift-btn"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-9 py-3.5 rounded-full bg-[#382B24] text-[#FAF7F2] text-sm sm:text-base font-bold shadow-xl hover:bg-[#281E19] hover:scale-105 transition-all duration-300 border border-[#8C6E5A]"
              >
                <span>{gift.nextButton}</span>
                <ArrowDown className="w-4 h-4 text-[#E6C687]" />
              </button>

              <button
                onClick={handleReset}
                className="p-3.5 rounded-full bg-white/80 border border-[#DFCAAE] text-[#63493C] hover:bg-[#FAF4ED] transition-colors shadow-sm"
                title="إغلاق الهدية للتجربة مرة ثانية"
                aria-label="إغلاق الهدية"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};


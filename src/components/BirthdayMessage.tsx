import React, { useState, useEffect } from 'react';
import { BIRTHDAY_DATA } from '../data/birthdayData';
import { Mail, Sparkles, RefreshCw, Check, Stamp, Heart } from 'lucide-react';
import { triggerGentleSparkles } from '../utils/confetti';
import { ambientMusic } from '../utils/audioSynth';

export const BirthdayMessage: React.FC = () => {
  const { letter } = BIRTHDAY_DATA;
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [displayedText, setDisplayedText] = useState<string>('');
  const [isDone, setIsDone] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  useEffect(() => {
    if (!isOpen) return;

    let index = 0;
    const fullText = letter.content;
    setDisplayedText('');
    setIsDone(false);

    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1));
        index++;
      } else {
        setIsDone(true);
        clearInterval(interval);
      }
    }, 28);

    return () => clearInterval(interval);
  }, [isOpen, letter.content]);

  const handleOpenEnvelope = () => {
    ambientMusic.playPopSound();
    triggerGentleSparkles();
    setIsOpen(true);
  };

  const handleRevealAll = () => {
    setDisplayedText(letter.content);
    setIsDone(true);
    triggerGentleSparkles();
  };

  const handleRestart = () => {
    setDisplayedText('');
    setIsDone(false);
    let index = 0;
    const fullText = letter.content;

    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1));
        index++;
      } else {
        setIsDone(true);
        clearInterval(interval);
      }
    }, 28);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(letter.content);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  return (
    <section id="message-section" className="py-16 px-4 relative z-10 max-w-4xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#EFE4D6] border border-[#D8C2AA] text-[#63493C] text-xs sm:text-sm font-semibold mb-3">
          <Mail className="w-4 h-4 text-[#B8860B]" />
          <span>رسالة تقدير واحترام 💌</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#32231D] mb-3 font-display">
          {letter.title}
        </h2>
      </div>

      {!isOpen ? (
        /* Sealed Luxury Envelope State */
        <div
          onClick={handleOpenEnvelope}
          className="group cursor-pointer max-w-2xl mx-auto glass-luxury rounded-3xl p-10 sm:p-14 border border-[#DFCAAE] shadow-2xl text-center relative overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:border-[#B8860B]"
        >
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-[#8B2635] via-[#A83244] to-[#751E2B] border-4 border-[#E6C687] flex flex-col items-center justify-center text-[#F5EDE4] shadow-xl group-hover:rotate-12 transition-transform duration-300 mb-6">
            <Stamp className="w-8 h-8 text-[#E6C687] animate-pulse" />
            <span className="text-[10px] font-bold tracking-widest text-[#E6C687] uppercase">S • 19</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#32231D] mb-2 font-display">
            رسالة خاصة موجهة لشهد
          </h3>
          <p className="text-[#6D5447] text-sm sm:text-base mb-6 max-w-md mx-auto">
            مختومة بالتقدير والأمنيات الصادقة، اضغطي لكسر الختم وفتح الرسالة ✨
          </p>

          <button className="px-8 py-3 rounded-full bg-[#382B24] text-[#FAF7F2] text-sm font-bold shadow-lg group-hover:bg-[#2B201A] transition-all">
            فتح الرسالة ✉️
          </button>
        </div>
      ) : (
        /* Open Letter Card */
        <div className="relative rounded-3xl p-8 sm:p-12 glass-luxury border border-[#DFCAAE] shadow-2xl overflow-hidden animate-float">
          <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#DFCAAE]/70">
            <div className="flex items-center gap-2 text-sm font-bold text-[#553E32]">
              <Sparkles className="w-4 h-4 text-[#B8860B]" />
              <span>رسالة يوم الميلاد الـ 19</span>
            </div>
            {!isDone && (
              <button
                onClick={handleRevealAll}
                className="text-xs text-[#8A6D5D] hover:text-[#32231D] font-semibold underline cursor-pointer"
              >
                عرض النص كاملاً
              </button>
            )}
          </div>

          {/* Typewriter Output Area */}
          <div className="min-h-[220px] text-[#3D2C24] text-base sm:text-lg leading-relaxed sm:leading-loose whitespace-pre-line font-medium text-right">
            {displayedText}
            {!isDone && (
              <span className="inline-block w-2 h-5 bg-[#B8860B] mr-1 animate-pulse" />
            )}
          </div>

          {/* Bottom Actions */}
          <div className="pt-8 mt-6 border-t border-[#DFCAAE]/70 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs font-semibold text-[#7E6457] flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-[#B8860B] fill-[#B8860B]" />
              <span>مكتوبة بكل مودة واحترام وتقدير للأخت والصديقة العزيزة</span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={handleRestart}
                className="p-2.5 rounded-full bg-[#EFE4D6] text-[#553E32] hover:bg-[#E2D2C0] transition-colors"
                title="إعادة القراءة"
                aria-label="إعادة القراءة"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#382B24] text-[#FAF7F2] text-xs font-bold hover:bg-[#291F1A] transition-all shadow-sm"
              >
                {isCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#A8E6CF]" />
                    <span>تم نسخ الرسالة بنجاح</span>
                  </>
                ) : (
                  <>
                    <span>نسخ الكلمات 📋</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};


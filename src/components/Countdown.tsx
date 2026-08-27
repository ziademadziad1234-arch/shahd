import React, { useState, useEffect } from 'react';
import { BIRTHDAY_DATA } from '../data/birthdayData';
import { triggerCelebrationFireworks } from '../utils/confetti';
import { ambientMusic } from '../utils/audioSynth';
import { Clock, Calendar, Sparkles, PartyPopper, Flame } from 'lucide-react';

export const Countdown: React.FC = () => {
  const { countdown } = BIRTHDAY_DATA;
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isBirthday: boolean;
  }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isBirthday: false,
  });

  const [forceBirthdayMode, setForceBirthdayMode] = useState<boolean>(false);

  useEffect(() => {
    const calculateTime = () => {
      if (forceBirthdayMode) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isBirthday: true });
        return;
      }

      const now = new Date();
      const currentYear = now.getFullYear();

      // September 1st of current year
      let targetDate = new Date(currentYear, 8, 1, 0, 0, 0);
      const isTodaySept1 = now.getMonth() === 8 && now.getDate() === 1;

      if (isTodaySept1) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isBirthday: true });
        return;
      }

      if (now.getTime() > targetDate.getTime() && !isTodaySept1) {
        targetDate = new Date(currentYear + 1, 8, 1, 0, 0, 0);
      }

      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isBirthday: true });
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds, isBirthday: false });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [forceBirthdayMode]);

  const handleCelebrate = () => {
    ambientMusic.playChime();
    triggerCelebrationFireworks();
  };

  const timeUnits = [
    { label: 'أيام', value: timeLeft.days, max: 365, sub: 'باقي على الفرحة' },
    { label: 'ساعات', value: timeLeft.hours, max: 24, sub: 'ساعة من الانتظار' },
    { label: 'دقائق', value: timeLeft.minutes, max: 60, sub: 'دقيقة حماس' },
    { label: 'ثواني', value: timeLeft.seconds, max: 60, sub: 'ثانية نبض' },
  ];

  return (
    <section id="countdown-section" className="py-16 px-4 relative z-10 max-w-5xl mx-auto">
      <div className="glass-luxury rounded-3xl p-8 sm:p-12 border border-[#DFCAAE] shadow-xl text-center relative overflow-hidden">
        
        {/* Subtle decorative background ring */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#EAD8C7]/35 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#F2E5D5]/40 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFE4D6] border border-[#D8C2AA] text-[#63493C] text-xs sm:text-sm font-semibold mb-4">
          <Calendar className="w-4 h-4 text-[#B8860B]" />
          <span>1 سبتمبر • اليوم المنتظر لشهد</span>
        </div>

        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#35251F] mb-3 font-display">
          {timeLeft.isBirthday ? countdown.activeTitle : countdown.preTitle}
        </h2>

        <p className="text-[#6D5447] text-sm sm:text-base max-w-lg mx-auto mb-10 leading-relaxed">
          {timeLeft.isBirthday ? countdown.birthdayTodayMessage : countdown.description}
        </p>

        {/* Dynamic Display */}
        {timeLeft.isBirthday ? (
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-tr from-[#F5ECE1] via-[#FFFDF9] to-[#EBD5BE] border border-[#D5B992] shadow-xl max-w-xl mx-auto flex flex-col items-center animate-float">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#382B24] to-[#544136] text-[#E6C687] flex items-center justify-center mb-5 shadow-lg animate-bounce">
              <PartyPopper className="w-10 h-10" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#382B24] mb-2 font-display">
              النهارده أحلى يوم في السنة! 🎉
            </h3>
            <p className="text-[#685348] text-sm sm:text-base mb-6 text-center leading-relaxed">
              19 سنة من النقاء والضحكة الحلوة، كل ثانية في اليوم ده معمولة عشان تفرحي
            </p>
            <button
              onClick={handleCelebrate}
              className="px-8 py-3.5 rounded-full bg-[#382B24] text-[#FAF7F2] text-sm sm:text-base font-bold shadow-lg hover:bg-[#2A1F1A] hover:scale-105 transition-all duration-300 flex items-center gap-2 border border-[#8A6D58]"
            >
              <Sparkles className="w-4 h-4 text-[#B8860B]" />
              <span>احتفلي باليوم ده 🎊</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {timeUnits.map((unit, idx) => (
              <div
                key={idx}
                className="group relative bg-gradient-to-b from-[#FFFDF9] to-[#F8F1E8] rounded-2xl p-6 border border-[#E3D1BE] shadow-md flex flex-col items-center justify-center transition-all duration-300 hover:border-[#B8860B] hover:shadow-lg hover:-translate-y-1"
              >
                <div className="absolute top-2 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Flame className="w-3.5 h-3.5 text-[#B8860B]" />
                </div>
                <span className="text-4xl sm:text-6xl font-black text-[#382B24] font-display mb-1 tabular-nums tracking-tight">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="text-sm font-bold text-[#7E5E4E] mb-1">
                  {unit.label}
                </span>
                <span className="text-[10px] text-[#A68F81] font-medium hidden sm:block">
                  {unit.sub}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Interactive Mode Switcher for Testing/Previewing */}
        <div className="mt-10 pt-6 border-t border-[#DFCAAE]/60 flex flex-wrap items-center justify-center gap-2 text-xs text-[#7E6557]">
          <Clock className="w-3.5 h-3.5 text-[#B8860B]" />
          <span>العد دقيق بتوقيتك المحلي</span>
          <span className="mx-1">•</span>
          <button
            onClick={() => {
              ambientMusic.playChime();
              setForceBirthdayMode(!forceBirthdayMode);
            }}
            className="text-[#4E392E] font-semibold underline hover:text-[#B8860B] transition-colors cursor-pointer"
          >
            {forceBirthdayMode ? 'العودة للعد التنازلي الحقيقي' : 'تجربة شكل يوم 1 سبتمبر 🎉'}
          </button>
        </div>
      </div>
    </section>
  );
};


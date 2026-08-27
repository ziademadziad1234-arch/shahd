import React, { useState } from 'react';
import { BIRTHDAY_DATA } from '../data/birthdayData';
import { ambientMusic } from '../utils/audioSynth';
import { triggerGentleSparkles, triggerCelebrationFireworks } from '../utils/confetti';
import { Calculator, BookOpen, TrendingUp, GraduationCap, Award, Compass, Check, Sparkles, FileSpreadsheet } from 'lucide-react';

export const DreamSection: React.FC = () => {
  const { dream } = BIRTHDAY_DATA;
  const [stamped, setStamped] = useState(false);
  const [activeTab, setActiveTab] = useState<'balance' | 'career'>('balance');

  const handleStamp = () => {
    ambientMusic.playPopSound();
    triggerCelebrationFireworks();
    setStamped(true);
  };

  return (
    <section id="dream-section" className="py-16 px-4 relative z-10 max-w-6xl mx-auto">
      <div className="relative rounded-3xl p-8 sm:p-14 text-white shadow-2xl overflow-hidden border border-[#D5B992]/30 bg-gradient-to-br from-[#2D211B] via-[#43322B] to-[#251A15]">
        
        {/* Subtle Luxury Ambient Shimmers */}
        <div className="absolute -top-10 -right-10 w-96 h-96 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-[#C5A880]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Header Badge */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[#E6C687] text-xs sm:text-sm font-semibold mb-4">
              <Compass className="w-4 h-4 text-[#E6C687]" />
              <span>{dream.title}</span>
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black mb-4 font-display text-[#FAF7F2] tracking-tight">
              {dream.mainText}
            </h2>

            <p className="text-[#D8C7BA] text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
              {dream.subText}
            </p>
          </div>

          {/* Interactive Switcher: Career Goals vs Interactive Balance Sheet */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <button
              onClick={() => { ambientMusic.playChime(); setActiveTab('balance'); }}
              className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'balance'
                  ? 'bg-[#E6C687] text-[#2D211B] shadow-lg shadow-[#E6C687]/20 scale-105'
                  : 'bg-white/10 text-[#E0D1C5] hover:bg-white/15'
              }`}
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>ميزانية الـ 19 التفاعلية 📊</span>
            </button>
            <button
              onClick={() => { ambientMusic.playChime(); setActiveTab('career'); }}
              className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'career'
                  ? 'bg-[#E6C687] text-[#2D211B] shadow-lg shadow-[#E6C687]/20 scale-105'
                  : 'bg-white/10 text-[#E0D1C5] hover:bg-white/15'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>محطات النجاح القادمة 🎓</span>
            </button>
          </div>

          {activeTab === 'balance' ? (
            /* Interactive Balance Sheet (Creative & Funny for Accounting Student) */
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 shadow-xl mb-10">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-5 border-b border-white/15 mb-6 text-center sm:text-right">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#FAF7F2] font-display flex items-center gap-2 justify-center sm:justify-start">
                    <Calculator className="w-5 h-5 text-[#E6C687]" />
                    <span>قائمة المركز المالي لشهد - العام الـ 19</span>
                  </h3>
                  <span className="text-xs text-[#C5B4A5]">تم التدقيق والمطابقة في 1 سبتمبر 2026</span>
                </div>
                <div className="px-3.5 py-1 rounded-full bg-[#E6C687]/20 border border-[#E6C687]/40 text-[#E6C687] text-xs font-bold">
                  الحالة: متزنة ومزدهرة 100%
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Assets (الأصول) */}
                <div className="bg-black/20 rounded-2xl p-5 border border-white/10">
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/10">
                    <span className="text-sm font-bold text-[#E6C687]">الأصول الثابتة والمتداولة</span>
                    <span className="text-xs text-[#A8988B]">القيمة</span>
                  </div>
                  <ul className="space-y-3 text-xs sm:text-sm">
                    <li className="flex items-center justify-between text-[#F3E8DD]">
                      <span>🧠 رصيد الذكاء والشطارة</span>
                      <span className="font-mono text-[#E6C687] font-bold">+10,000 pt</span>
                    </li>
                    <li className="flex items-center justify-between text-[#F3E8DD]">
                      <span>🍫 مخزون الشوكولاتة والحلويات</span>
                      <span className="font-mono text-[#E6C687] font-bold">+999 Bar</span>
                    </li>
                    <li className="flex items-center justify-between text-[#F3E8DD]">
                      <span>📖 ساعات قراءة الروايات وإيكادولي</span>
                      <span className="font-mono text-[#E6C687] font-bold">+365 hrs</span>
                    </li>
                    <li className="flex items-center justify-between text-[#F3E8DD]">
                      <span>✨ طيبة قلب وضحكة صافية</span>
                      <span className="text-[#E6C687] font-bold">لا تُقدّر بثمن 💎</span>
                    </li>
                  </ul>
                </div>

                {/* Liabilities & Equity (الخصوم وحقوق الملكية) */}
                <div className="bg-black/20 rounded-2xl p-5 border border-white/10">
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/10">
                    <span className="text-sm font-bold text-[#E6C687]">الالتزامات وصافي السعادة</span>
                    <span className="text-xs text-[#A8988B]">التقييم</span>
                  </div>
                  <ul className="space-y-3 text-xs sm:text-sm">
                    <li className="flex items-center justify-between text-[#F3E8DD]">
                      <span>☕ مصاريف قهوة المذاكرة</span>
                      <span className="font-mono text-[#A8E6CF] font-bold">0 ج.م (معفية)</span>
                    </li>
                    <li className="flex items-center justify-between text-[#F3E8DD]">
                      <span>🥱 ضرائب النعاس والكسل</span>
                      <span className="font-mono text-[#A8E6CF] font-bold">معدومة</span>
                    </li>
                    <li className="flex items-center justify-between text-[#F3E8DD]">
                      <span>🎓 أسهم التفوق والنجاح</span>
                      <span className="font-mono text-[#E6C687] font-bold">في صعود مستمر 📈</span>
                    </li>
                    <li className="flex items-center justify-between text-[#F3E8DD]">
                      <span>🌟 رأس مال السنة الجديدة</span>
                      <span className="text-[#E6C687] font-bold">19 سنة من الخير 🤍</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            /* 4 Core Pillars */
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 mb-10">
              <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-5 flex flex-col items-center justify-center transition-all hover:bg-white/10 hover:border-[#E6C687]/50 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-[#E6C687]/15 flex items-center justify-center mb-3 text-[#E6C687]">
                  <Calculator className="w-6 h-6" />
                </div>
                <span className="text-sm font-bold text-[#F5EDE4] mb-1">دقة المحاسبة</span>
                <span className="text-[11px] text-[#C0ADA1] text-center">أرقام وميزانيات مظبوطة</span>
              </div>

              <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-5 flex flex-col items-center justify-center transition-all hover:bg-white/10 hover:border-[#E6C687]/50 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-[#E6C687]/15 flex items-center justify-center mb-3 text-[#E6C687]">
                  <BookOpen className="w-6 h-6" />
                </div>
                <span className="text-sm font-bold text-[#F5EDE4] mb-1">دفاتر وسجلات</span>
                <span className="text-[11px] text-[#C0ADA1] text-center">خطوات دراسية ثابتة</span>
              </div>

              <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-5 flex flex-col items-center justify-center transition-all hover:bg-white/10 hover:border-[#E6C687]/50 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-[#E6C687]/15 flex items-center justify-center mb-3 text-[#E6C687]">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <span className="text-sm font-bold text-[#F5EDE4] mb-1">تحليل مالي</span>
                <span className="text-[11px] text-[#C0ADA1] text-center">مستقبل مهني مشرق</span>
              </div>

              <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-5 flex flex-col items-center justify-center transition-all hover:bg-white/10 hover:border-[#E6C687]/50 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-[#E6C687]/15 flex items-center justify-center mb-3 text-[#E6C687]">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <span className="text-sm font-bold text-[#F5EDE4] mb-1">يوم التخرج</span>
                <span className="text-[11px] text-[#C0ADA1] text-center">فرحة مستحقة للكل</span>
              </div>
            </div>
          )}

          {/* Interactive Graduation Stamp Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-white/10 via-white/15 to-white/10 border border-[#E6C687]/30 max-w-2xl mx-auto shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-right">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#E6C687] text-[#362A26] flex items-center justify-center shrink-0 shadow-lg">
                <Award className="w-7 h-7" />
              </div>
              <div>
                <p className="text-sm sm:text-base font-bold text-[#FDF9F3] leading-relaxed">
                  "{dream.quote}"
                </p>
                <span className="text-xs text-[#E6C687] mt-1 block">
                  دعوة من القلب بالتوفيق في كل خطوة قادمة
                </span>
              </div>
            </div>

            <button
              onClick={handleStamp}
              disabled={stamped}
              className={`shrink-0 px-6 py-3 rounded-2xl font-bold text-xs sm:text-sm transition-all duration-300 flex items-center gap-2 ${
                stamped
                  ? 'bg-[#E6C687] text-[#2D211B] shadow-lg cursor-default scale-105'
                  : 'bg-white/20 text-[#FAF7F2] hover:bg-[#E6C687] hover:text-[#2D211B] border border-[#E6C687]/50'
              }`}
            >
              {stamped ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>معتمدة كأشطر محاسبة 🎓✨</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-[#E6C687]" />
                  <span>اعتماد شهادة الشطارة 📜</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};


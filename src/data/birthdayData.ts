export interface PersonalityTrait {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  badge: string;
}

export interface FavoriteItem {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: string;
  accent: string;
  quote?: string;
}

export interface WishItem {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const BIRTHDAY_DATA = {
  name: "شهد",
  nameEn: "Shahd",
  age: 19,
  birthMonth: 8, // 0-indexed: 8 is September
  birthDay: 1,
  
  hero: {
    badge: "🎉 اليوم مش يوم عادي",
    title: "شهد بقت 19 سنة! 🎂",
    subtitle: "سنة جديدة من عمرك، وأيام جديدة مستنياكي ✨",
    cta: "ابدئي المفاجأة 🎁",
  },

  countdown: {
    preTitle: "فاضل على يوم شهد الكبير 🎂",
    activeTitle: "النهارده اليوم المنتظر! 🎉",
    description: "كل ثانية بتعدي بتقربنا ليوم مميز جدًا لإنسانة غالية",
    birthdayTodayMessage: "كل ثانية في اليوم ده معمولة عشان تفرحي بيها!",
  },

  personality: {
    title: "شهد في كام كلمة؟ 👀",
    subtitle: "صفات بتميز شهد وتخليها شخصية فريدة من نوعها",
    cards: [
      {
        id: "lazy",
        title: "كسولة شوية 😂",
        subtitle: "ملكة الروقان",
        description: "الراحة بالنسبة لشهد مش رفاهية... دي أسلوب حياة وخط أحمر.",
        iconName: "Coffee",
        badge: "وضع الاسترخاء"
      },
      {
        id: "short",
        title: "قصيرة شوية 🤏😂",
        subtitle: "كاريزما مركزة",
        description: "الحجم صغير، بس الشخصية موجودة وبقوة وتملى المكان حضور وطيبة.",
        iconName: "Sparkles",
        badge: "حجم الجيب"
      },
      {
        id: "pretty",
        title: "قمورة 🌙✨",
        subtitle: "ملامح هادية",
        description: "ودي الحقيقة مش محتاجة شرح كتير... واضحة ومفيش عليها أي خلاف.",
        iconName: "Moon",
        badge: "بدر منور"
      }
    ]
  },

  favorites: {
    title: "الحاجات اللي شهد بتحبها 🤍",
    subtitle: "عالم شهد الصغير والحاجات اللي بتعدل مزاجها في ثانية",
    items: [
      {
        id: "chocolate",
        title: "الشوكولاتة",
        category: "علاج المزاج 🍫",
        description: "الشوكولاتة دايمًا اختيار مضمون في أي وقت وتحت أي ظرف.",
        icon: "🍫",
        accent: "from-[#8D5B4C] to-[#5C382C]",
        quote: "السعادة في قطعة شوكولاتة بتدوب ✨"
      },
      {
        id: "beige",
        title: "اللون البيج",
        category: "الذوق الرايق 🤎",
        description: "لون هادي وشيك على ذوقها، بيدي إحساس بالدفء والراحة.",
        icon: "🤎",
        accent: "from-[#D8C7B5] to-[#BFA894]",
        quote: "البساطة والأناقة في لون واحد"
      },
      {
        id: "turkish",
        title: "الأغاني التركية",
        category: "روقان ونغم 🎵",
        description: "شوية أغاني تركي وندخل المود والإحساس الرايق فورًا.",
        icon: "🎵",
        accent: "from-[#C48B71] to-[#A36850]",
        quote: "نغمات هادية بتسافر بيكي بعيد 🎶"
      },
      {
        id: "cartoons",
        title: "أفلام الكرتون",
        category: "روح الطفولة 🎬",
        description: "لسه أفلام الكرتون ليها مكانها الخاص وسحرها اللي مبيخلصش.",
        icon: "🎬",
        accent: "from-[#DDA15E] to-[#BC6C25]",
        quote: "عالم من الخيال والذكريات الجميلة"
      },
      {
        id: "novels",
        title: "قراءة الروايات",
        category: "عالم الخيال 📚",
        description: "عشق خاص للغوص بين صفحات الروايات، وأهم وأقرب رواية لقلبها: «إيكادولي» ومملكة البلاغة الساحرة.",
        icon: "📚",
        accent: "from-[#9E7B66] to-[#765341]",
        quote: "رواية «إيكادولي» وسحر الكلمات ✨"
      }
    ]
  },

  dream: {
    title: "الحلم اللي مستنيها 🎓",
    subtitle: "طريق النجاح والمستقبل المشرق",
    mainText: "شهد نفسها تطلع محاسبة 💼📊",
    quote: "من أول خطوة لحد يوم التخرج، أتمنى أشوفك وصلتي لكل اللي نفسك فيه.",
    subText: "الأرقام والحسابات مش بس شغل، دي شطارة ودقة هتتميزي فيها دايمًا.",
    highlights: [
      { icon: "Calculator", label: "دقة في الحسابات", desc: "أرقام وموازين مظبوطة بالملي" },
      { icon: "BookOpen", label: "اجتهاد ودراسة", desc: "خطوات ثابتة نحو التفوق" },
      { icon: "TrendingUp", label: "مستقبل باهر", desc: "نجاحات مالية وإدارية واعدة" },
      { icon: "GraduationCap", label: "قبعة التخرج", desc: "اليوم اللي الكل هيفخر بيكي فيه" }
    ]
  },

  wishes: {
    title: "أمنياتي لشهد في سنتها الـ19 🌷",
    subtitle: "دعوات طالعة من القلب لسنة تليق بجمال قلبك",
    cards: [
      {
        id: "w1",
        icon: "🎓",
        title: "نمو وتألق",
        text: "تطولي وتكبري في كل حاجة حلوة وتزيدي نضج وجمال."
      },
      {
        id: "w2",
        icon: "📚",
        title: "التخرج والتفوق",
        text: "تتخرجي وتوصلي للمكان اللي نفسك فيه وتكوني أشطر محاسبة."
      },
      {
        id: "w3",
        icon: "✨",
        title: "راحة وسعادة",
        text: "تكوني دايمًا فرحانة ومرتاحة ومطمنة البال."
      },
      {
        id: "w4",
        icon: "🎯",
        title: "تحقيق الأحلام",
        text: "تحققي كل اللي نفسك فيه خطوة خطوة وبكل سهولة."
      }
    ],
    finalMessage: "يا رب سنتك الجديدة تكون بداية لحاجات كتير حلوة، وتلاقي فيها نجاح وفرحة وراحة بال أكتر مما تتمني."
  },

  quiz: {
    title: "نشوف بقى مين يعرف شهد 😌",
    subtitle: "اختبار صغير وبسيط نختبر بيه معلوماتك عن شهد",
    questions: [
      {
        id: 1,
        question: "إيه أكتر حاجة شهد بتحبها؟",
        options: ["الشوكولاتة 🍫", "القهوة ☕", "البيتزا 🍕", "الآيس كريم 🍦"],
        correctIndex: 0,
        explanation: "الشوكولاتة هي نقطة الضعف الأولى والمعروفة عنها! 🍫"
      },
      {
        id: 2,
        question: "شهد بتحب تسمع إيه؟",
        options: ["أغاني تركي 🎵", "راب 🎤", "روك 🎸", "جاز 🎷"],
        correctIndex: 0,
        explanation: "الأغاني التركية بتدخلها المود الرايق في ثواني! 🎶"
      },
      {
        id: 3,
        question: "شهد نفسها تبقى إيه؟",
        options: ["مهندسة 📐", "محاسبة 💼", "دكتورة 🩺", "مصممة 🎨"],
        correctIndex: 1,
        explanation: "محاسبة شاطرة ومتميزة إن شاء الله 🎓"
      },
      {
        id: 4,
        question: "إيه لون من الألوان بتحبه شهد؟",
        options: ["بيج 🤎", "أخضر 💚", "بنفسجي 💜", "أحمر ❤️"],
        correctIndex: 0,
        explanation: "البيج هو عنوان الذوق الهادي والشياكة 🤎"
      }
    ],
    feedbackCorrect: "صح! 👏",
    feedbackWrong: "قربت 😂 جربي تاني.",
    completionTitle: "واضح إنك عارفة شهد كويس 👀🎉",
    completionSubtitle: "جاوبتي على كل الأسئلة بنجاح!"
  },

  letter: {
    title: "رسالة صغيرة لشهد 💌",
    content: `كل سنة وانتي طيبة يا شهد ❤️

دخلتي سنة جديدة من عمرك، ويا رب تكون سنة مختلفة وحلوة عليكي.

أتمنى تفضلي دايمًا فرحانة، وتوصلي لكل حاجة نفسك فيها، وتتخرجي وتبقي المحاسبة الشاطرة اللي نفسك تكونيها.

ويا رب أيامك الجاية تكون فيها نجاح كتير، وضحك أكتر، وحاجات حلوة تستاهليها.

19 سنة بدأت... وإن شاء الله اللي جاي أحلى بكتير.

عيد ميلاد سعيد يا شهد 🎂✨`
  },

  gift: {
    prompt: "في حاجة أخيرة... 🎁",
    subtitle: "اضغطي على الهدية عشان تفتحي المفاجأة",
    cardTitle: "HAPPY 19TH BIRTHDAY SHAHD",
    cardMessage: "كل سنة وانتي طيبة يا شهد،\nويا رب الـ19 تكون سنة مليانة نجاح وفرحة وتحقيق أحلام ✨",
    nextButton: "كملي المفاجأة 🎉"
  },

  cake: {
    title: "تورتة الـ 19 سنة 🎂",
    wishPrompt: "اتمني أمنية قبل ما تطفي الشمع 🎂✨",
    blowButton: "اطفي الشمع 🕯️",
    relightButton: "نوري الشمع تاني 🕯️✨",
    fulfilledText: "أمنيتك هتتحقق إن شاء الله ✨",
    storyText: "19 سنة من هنا تبدأ حكاية جديدة 🎉"
  },

  finalCelebration: {
    headline: "🎉 كل سنة وانتي طيبة يا شهد 🎉",
    subheadline: "19 سنة... ولسه الجاي أحلى.",
    blessing: "أتمنى السنة دي تكون بداية لكل حاجة نفسك توصليلها.",
    footer: "Made with care for Shahd's 19th Birthday 🎂"
  }
};

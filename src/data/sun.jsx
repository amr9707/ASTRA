import { LeafIcon } from "../components/Icons.jsx";

// Quick facts shown at the bottom of the hero image
export const SUN_HERO_STATS = [
  { label: "النوع الطيفي", value: "قزم أصفر (G2V)", highlight: true },
  { label: "الكتلة الكلية", value: "99.86% من المنظومة", highlight: true },
  { label: "القطر النجمي", value: "1,392,700 كم", highlight: true },
  { label: "حرارة السطح", value: "5,500° مئوية", highlight: false },
  { label: "حرارة اللب", value: "15,000,000° م", highlight: false },
  { label: "زمن وصول الضوء", value: "8 د 20 ثانية", highlight: true },
];

export const SUN_METRICS = [
  { label: "معدل حجم الشمس مقارنة بالأرض", value: "1.3 مليون ضعف الأرض" },
  {
    label: "الجاذبية السطحية (Surface Gravity)",
    value: "274 m/s² (28 ضعف الأرض)",
  },
  { label: "سرعة الإفلات المداري (Escape Velocity)", value: "617.5 km/s" },
  {
    label: "العمر التقديري للنجم الحالي",
    value: "4.6 مليار سنة (في منتصف العمر)",
  },
  {
    label: "دورة الدوران التفاضلية حول المحور",
    value: "25 يوماً (الاستواء) - 35 يوماً (القطبين)",
  },
];

// The five layers of the Sun, from the core outwards
export const SUN_LAYERS = [
  {
    number: 1,
    badgeClass: "bg-[#f2a516] text-[#3a2206] text-[20px]",
    en: "THE SOLAR CORE",
    enClass: "text-[#e8bf74]",
    title: "اللب الفائق",
    text: "مركز الشمس ومرجلها النووي، يشغل 25% من نصف قطرها وتصل حرارته إلى 15 مليون درجة مئوية تحت ضغط يسحق الذرات.",
    temp: "الحرارة: 15,000,000° م",
    tempClass: "text-[#e3b46b]",
  },
  {
    number: 2,
    badgeClass: "text-white text-[22px]",
    en: "RADIATIVE ZONE",
    enClass: "text-white/85",
    title: "منطقة الإشعاع",
    text: "طبقة سميكة تنتقل فيها الطاقة عن طريق الإشعاع الكهرومغناطيسي، حيث تتصادم فوتونات الضوء ملايين المرات لتعبر ببطء شديد.",
    temp: "الحرارة: 7,000,000° إلى 2,000,000° م",
    tempClass: "text-white",
  },
  {
    number: 3,
    badgeClass: "text-[#e3b46b] text-[22px]",
    en: "CONVECTIVE ZONE",
    enClass: "text-[#c79059]",
    title: "منطقة الحمل الحراري",
    titleClass: "leading-[1.75]", // long title wraps to two lines
    text: "تيارات البلازما الضخمة التي تغلي كالمرجل الساخن، حيث تصعد المادة الحارة للأعلى وتهبط الباردة لأسفل لنقل الحرارة.",
    temp: "الحرارة: 2,000,000° م",
    tempClass: "text-[#e3b46b]",
  },
  {
    number: 4,
    badgeClass: "bg-[#f2a516] text-[#3a2206] text-[20px]",
    en: "PHOTOSPHERE",
    enClass: "text-white/85",
    title: "الغلاف الضوئي",
    text: "سطح الشمس المرئي لأعيننا، ومنه ينبعث الضوء المرئي نحو الفضاء وتظهر عليه البقع الشمسية الناتجة عن تعقد المجال المغناطيسي.",
    temp: "الحرارة: 5,500° م",
    tempClass: "text-[#e3b46b]",
  },
  {
    number: 5,
    badgeClass: "bg-[#8ef0f6] text-[#0b2a33] text-[20px]",
    en: "SOLAR CORONA",
    enClass: "text-[#c79059]",
    title: "الهالة التاجية",
    text: "الغلاف الجوي الخارجي الممتد لملايين الكيلومترات، في لغز فيزيائي ترتفع فيه الحرارة مجدداً لتتجاوز مليون درجة بشكل صادم.",
    temp: "الحرارة: 1,000,000° إلى 3,000,000° م",
    tempClass: "text-[#e3b46b]",
  },
];

export const SPACE_WEATHER_EFFECTS = [
  {
    title: "تهديد الأقمار الصناعية وشبكات الطاقة",
    text: "العواصف الجيومغناطيسية العنيفة قادرة على تعطيل أنظمة الملاحة (GPS)، وإتلاف الدوائر الكهربائية في الأقمار وإسقاط شبكات الكهرباء القارية.",
    icon: (
      <svg
        className="w-5 h-5 mt-0.5 shrink-0 text-gold"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <rect
          x="9"
          y="9"
          width="6"
          height="6"
          rx="1"
          transform="rotate(45 12 12)"
        />
        <path d="m5 5 3 3M16 16l3 3M3 9l3-3M18 21l3-3" />
      </svg>
    ),
  },
  {
    title: "روعة الشفق القطبي (Aurora)",
    text: "يقوم الغلاف المغناطيسي الأرضي بحمايتنا عبر توجيه الجسيمات القاتلة إلى القطبين، لتصطدم بذرات الأكسجين والنيتروجين مشكلة ستائر ضوئية ساحرة.",
    icon: (
      <svg
        className="w-5 h-5 mt-0.5 shrink-0 text-gold"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="M4 8h16M4 12h16M4 16h16M8 4v16M12 4v16M16 4v16" />
      </svg>
    ),
  },
];

export const LIFE_REASONS = [
  {
    title: "عملية التمثيل الضوئي",
    text: "تستقبل النباتات والعوالق البحرية فوتونات الضوء الشمسي لتحول الماء وثاني أكسيد الكربون إلى سكريات وأكسجين، وهو الأساس الكيميائي الذي يبني سلاسل الغذاء لجميع الكائنات الحية.",
    icon: <LeafIcon />,
  },
  {
    title: "دورة المياه الهيدرولوجية",
    text: "تقوم الحرارة الشمسية بتبخير مياه المحيطات والبحار ورفعها إلى الغلاف الجوي لتتكاثف كغيوم وتسقط أمطاراً عذبة تغذي الأنهار والمياه الجوفية وتحافظ على استقرار اليابسة.",
    icon: (
      <svg
        className="w-6 h-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z" />
      </svg>
    ),
  },
  {
    title: "المناخ واستقرار الفصول",
    text: "التسخين الشمسي غير المتساوي لسطح الأرض وميلان محورها يولد الرياح، ويحرك التيارات المحيطية الدافئة، ويصنع الفصول الأربعة المنظمة للحياة الطبيعية والزراعة.",
    icon: (
      <svg
        className="w-6 h-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M3 8h11a3 3 0 1 0-3-3" />
        <path d="M3 12h16a3 3 0 1 1-3 3" />
        <path d="M3 16h7" />
      </svg>
    ),
  },
];

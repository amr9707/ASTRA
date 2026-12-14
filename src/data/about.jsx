// Content for the About & Contact page.

export const ABOUT_STATS = [
  {
    value: "100%",
    label: "محتوى باللغة العربية",
    valueClass: "",
    icon: (
      <svg
        className="w-6 h-6 text-cyan-300"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <path d="M14 14h3v3h-3zM18 18h3v3h-3z" />
      </svg>
    ),
  },
  {
    value: "8 كواكب",
    label: "صفحات تفاعلية",
    valueClass: "text-gold",
    icon: (
      <svg
        className="w-6 h-6 text-gold"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-25 12 12)" />
      </svg>
    ),
  },
  {
    value: "أكاديمي",
    label: "مفتوح المصدر بالكامل",
    valueClass: "",
    icon: (
      <svg
        className="w-6 h-6 text-violet-300"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="m2 9 10-5 10 5-10 5z" />
        <path d="M6 11v5c2 2 10 2 12 0v-5" />
      </svg>
    ),
  },
];

export const TECH_STACK = [
  {
    name: "React 19 + React Router",
    tag: "Component SPA",
    dot: "bg-cyan-300",
    tagClass: "text-cyan-300",
  },
  {
    name: "Tailwind CSS / Design Tokens",
    tag: "Glassmorphism",
    dot: "bg-gold",
    tagClass: "text-gold",
  },
  {
    name: "Vite Build Tooling (ESM)",
    tag: "RTL Native 100%",
    dot: "bg-violet-300",
    tagClass: "text-violet-300",
  },
];

// Accent styles for the team cards
const ACCENTS = {
  cyan: {
    avatar: "bg-cyan-400/10 text-cyan-300 border-cyan-300/30",
    text: "text-cyan-300",
  },
  gold: { avatar: "bg-gold/10 text-gold border-gold/30", text: "text-gold" },
  violet: {
    avatar: "bg-violet-400/10 text-violet-300 border-violet-300/30",
    text: "text-violet-300",
  },
};

export const TEAM = [
  {
    id: "12503453",
    name: "حمزة مصطفى حسن",
    initial: "ح",
    role: "UI/UX & Frontend Lead",
    bio: "صمّم واجهات الموقع وتجربة المستخدم وبنى الصفحات الأساسية بدعم كامل للغة العربية (RTL).",
    accent: ACCENTS.cyan,
  },
  {
    id: "12543541",
    name: "عمرو بشار عامودي",
    initial: "ع",
    role: "Astronomy Data & Research",
    bio: "جمع وراجع البيانات الفلكية للكواكب والشمس ومجرة درب التبانة وصاغ المحتوى العلمي.",
    accent: ACCENTS.gold,
  },
  {
    id: "12325155",
    name: "عمر احمد هزيم",
    initial: "ع",
    role: "Interaction & Scripting",
    bio: "برمج العناصر التفاعلية في الموقع باستخدام React مثل القوائم والنماذج.",
    accent: ACCENTS.violet,
  },
  {
    id: "12506348",
    name: "اسلام بدر احسون",
    initial: "إ",
    role: "Responsive Design & QA",
    bio: "اختبر الموقع على مختلف الشاشات والأجهزة وتأكد من سهولة الوصول وجودة التصميم.",
    accent: ACCENTS.cyan,
  },
];

export const CONTACT_SUBJECTS = [
  { value: "academic", label: "ملاحظة أكاديمية" },
  { value: "content", label: "تصحيح أو إضافة لمحتوى فلكي" },
  { value: "bug", label: "الإبلاغ عن مشكلة تقنية" },
  { value: "other", label: "استفسار عام" },
];

export const QUICK_LINKS = [
  {
    title: "كلية علوم الحاسب",
    subtitle: "قسم علوم وهندسة البرمجيات",
    hover: "hover:border-cyan-300/30",
    icon: (
      <svg
        className="w-6 h-6 shrink-0 text-cyan-300"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="m3 9 9-5 9 5" />
        <path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" />
      </svg>
    ),
  },
  {
    title: "مقرر برمجة الويب 1",
    subtitle: "مفردات المنهج والمشاريع المعتمدة",
    hover: "hover:border-gold/30",
    icon: (
      <svg
        className="w-6 h-6 shrink-0 text-gold"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="M2 5c3-1 7-1 10 1 3-2 7-2 10-1v14c-3-1-7-1-10 1-3-2-7-2-10-1z" />
        <path d="M12 6v14" />
      </svg>
    ),
  },
];

export const FAQ = [
  {
    q: "هل يتطلب الموقع أي تثبيت لمحركات خارجية؟",
    a: "كلا. صُمم الموقع ليعمل بكفاءة 100% مباشرة عبر أي متصفح ويب حديث دون الحاجة لأي إضافات أو مكتبات خارجية ثقيلة، محققاً زمن استجابة قياسي.",
  },
  {
    q: "من أين تم استيراد القياسات الفلكية؟",
    a: "اعتمدنا على البيانات المنشورة علناً من وكالة ناسا (NASA) ووكالة الفضاء الأوروبية (ESA) ومراصد الرصد الشمسي مثل SOHO وSDO، مع مراجعة الأرقام وتوحيد الوحدات.",
  },
  {
    q: "هل كود المنصة متاح للاستفادة التعليمية؟",
    a: "نعم، الكود متاح لزملائنا الطلبة لأغراض التعلم غير التجاري وفق رخصة CC-BY-NC 4.0، مع ذكر فريق أسترا كمصدر.",
  },
];

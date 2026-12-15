import PlanetOverview from "./PlanetOverview";
import sun from "../assets/sun-hero.png";

const overview = {
  name: "نبتون",
  hero: {
    image: "/art/7.jpg",
    label: "الكوكب الثامن من الشمس",
    subtitle: "مملكة الرياح العاتية",
    description:
      "في أقصى مدارات الكواكب الثمانية، تدفع رياح نبتون السحب عبر غلافه الجوي بسرعات تتجاوز ألفي كيلومتر في الساعة.",
    button: "استكشف نبتون",
    style: {
      maskImage:
        "radial-gradient(ellipse at top left, transparent 20%, black 38%)",
    },
  },
  stats: [
    {
      title: "المسافة عن الشمس",
      value: "4.5 مليار كم",
    },
    {
      title: "طول اليوم",
      value: "16h 06m",
    },
    {
      title: "متوسط الحرارة",
      value: "−201°C",
    },
    {
      title: "القطر",
      value: "49,244 كم",
    },
  ],
  question: "ما الذي يحدث في سماء نبتون؟",
  features: [
    {
      icon: "💨",
      title: "تيارات سريعة",
      description:
        "تعبر الرياح الغلاف الجوي بسرعات تصل إلى نحو ٢١٠٠ كم في الساعة.",
    },
    {
      icon: "🌀",
      title: "البقعة المظلمة",
      description: "رصد فوياجر ٢ عاصفة ضخمة بحجم الأرض تقريبًا عام ١٩٨٩.",
    },
    {
      icon: "☁️",
      title: "سحب بيضاء",
      description: "تبرز سحب جليد الميثان الفاتحة فوق الطبقات الزرقاء.",
    },
    {
      icon: "🔭",
      title: "عواصف متغيّرة",
      description: "تظهر بقع داكنة جديدة وتختفي أخرى مع مرور السنين.",
    },
  ],
  topic: {
    title: "لماذا يبدو نبتون أزرق؟",
    description:
      "يمتص الميثان بعض الأطوال الموجية الحمراء من ضوء الشمس. يوضح الرسم النسب التقريبية للغازين الرئيسيين، ويتكوّن الباقي من الميثان وغازات أخرى.",
    image: "/planets/neptune.webp",
    bars: [
      {
        label: "هيدروجين",
        value: 80,
        color: "bg-blue-500",
      },
      {
        label: "هيليوم",
        value: 19,
        color: "bg-yellow-500",
      },
    ],
  },
  moon: {
    image: "/art/8.jpg",
    label: "أكبر أقمار نبتون",
    title: "تريتون ومداره المعاكس",
    description:
      "يدور تريتون بعكس اتجاه دوران نبتون حول نفسه. وعلى سطحه المتجمد رصد فوياجر ٢ أعمدة من غاز النيتروجين والغبار ترتفع عدة كيلومترات.",
  },
  facts: [
    {
      title: "اكتشاف بالحساب",
      description:
        "قاد اضطراب مدار أورانوس علماء الفلك إلى توقّع موقع نبتون قبل رصده عام ١٨٤٦.",
    },
    {
      title: "سنة نبتونية",
      description: "أكمل نبتون عام ٢٠١١ أول دورة كاملة حول الشمس منذ اكتشافه.",
    },
    {
      title: "أقواس الحلقات",
      description:
        "يتجمع الغبار في أجزاء من حلقاته ليكوّن أقواسًا أكثر سطوعًا من محيطها.",
    },
  ],
  next: {
    name: "الشمس",
    path: "/sun",
    image: sun,
    description:
      "عُد إلى مركز المجموعة الشمسية واكتشف كيف يولّد نجمنا الضوء والحرارة.",
  },
};

export default function Neptune() {
  return <PlanetOverview {...overview} />;
}

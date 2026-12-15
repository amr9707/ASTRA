import PlanetOverview from "./PlanetOverview";

const overview = {
  name: "زحل",
  hero: {
    image: "/art/0.jpg",
    label: "الكوكب السادس من الشمس",
    subtitle: "ملك الحلقات",
    description:
      "تطوّق زحل حلقات لامعة من الجليد والصخور. ومن بعيد تبدو كقرص واحد، لكن الاقتراب منها يكشف آلاف الحلقات الدقيقة والفجوات بينها.",
    button: "استكشف زحل",
    style: { top: "-12%", backgroundPosition: "center 48%" },
  },
  stats: [
    {
      title: "المسافة عن الشمس",
      value: "1.43 مليار كم",
    },
    {
      title: "طول اليوم",
      value: "10h 33m",
    },
    {
      title: "متوسط الحرارة",
      value: "−140°C",
    },
    {
      title: "القطر",
      value: "116,460 كم",
    },
  ],
  question: "ما الذي يميّز زحل عن بقية الكواكب؟",
  features: [
    {
      icon: "🪐",
      title: "الحلقات",
      description: "تدور كل قطعة جليد في مدارها الخاص حول زحل.",
    },
    {
      icon: "💨",
      title: "الغلاف الجوي",
      description: "يتكوّن معظمه من الهيدروجين والهيليوم.",
    },
    {
      icon: "💧",
      title: "الكثافة",
      description: "زحل أقل كثافة من الماء رغم حجمه الهائل.",
    },
    {
      icon: "🌙",
      title: "إنسيلادوس",
      description: "تقذف شقوق سطحه الجليدي بخار الماء نحو الفضاء.",
    },
  ],
  topic: {
    title: "ممّ تتكوّن حلقات زحل؟",
    description:
      "يعكس الجليد ضوء الشمس فيمنح الحلقات لمعانها. يوضّح الشريطان التركيب التقريبي لمادتها.",
    image: "/art/1.jpg",
    bars: [
      {
        label: "جليد الماء",
        value: 99,
        color: "bg-blue-500",
      },
      {
        label: "غبار ومواد أخرى",
        value: 1,
        color: "bg-yellow-500",
      },
    ],
  },
  moon: {
    image: "/art/2.jpg",
    label: "أكبر أقمار زحل",
    title: "تيتان وعالم البحيرات",
    description:
      "تحت الغلاف الجوي البرتقالي الكثيف لتيتان، تتجمّع سوائل الميثان والإيثان في أنهار وبحيرات، وتهطل أمطار الميثان على السطح.",
  },
  facts: [
    {
      title: "فاصل كاسيني",
      description: "تفصل فجوة بعرض نحو ٤٨٠٠ كم بين الحلقتين A وB.",
    },
    {
      title: "هبوط هويغنز",
      description: "عام ٢٠٠٥ هبط المسبار على تيتان وأرسل صورًا من سطحه.",
    },
    {
      title: "نهاية رحلة كاسيني",
      description: "أنهى المسبار رحلته عام ٢٠١٧ بالغوص في الغلاف الجوي لزحل.",
    },
  ],
  next: {
    name: "كوكب أورانوس",
    path: "/planet/uranus",
    image: "/art/4.jpg",
    description: "اكتشف كيف يؤثر ميل محور أورانوس في فصوله الطويلة.",
  },
};

export default function Saturn() {
  return <PlanetOverview {...overview} />;
}

import PageLayout from "../components/layout/PageLayout.jsx";
import SpaceOverview from "../components/SpaceOverview.jsx";
import { MapSvg } from "../components/milky-way/GalaxyMap.jsx";
import { BlackHoleVisual } from "../components/milky-way/BlackHole.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import {
  MW_HERO_STATS,
  ORBIT_FACTS,
  BLACK_HOLE_FACTS,
} from "../data/milkyWay.jsx";
import galaxy from "../assets/milky-way.jpg";
import sun from "../assets/sun-hero.png";

const overview = {
  name: "مجرة درب التبانة",
  hero: {
    label: "موطن المجموعة الشمسية",
    subtitle: "مجرّتنا الحلزونية",
    image: galaxy,
    description:
      "في ليلة مظلمة، تبدو درب التبانة كشريط من الضوء يعبر السماء. نرى هذا الشريط لأننا ننظر من داخل القرص الذي يضم شمسنا ومليارات النجوم الأخرى.",
    button: "استكشف بنية المجرة",
    credit: (
      <a
        className="absolute bottom-3 left-4 text-xs text-white/80 hover:underline"
        dir="ltr"
        href="https://commons.wikimedia.org/wiki/File:ESO_-_Milky_Way.jpg"
      >
        ESO / S. Brunier
      </a>
    ),
  },
  stats: [
    MW_HERO_STATS[0],
    { label: "القطر بالسنة الضوئية", value: MW_HERO_STATS[1].value },
    MW_HERO_STATS[2],
    { label: "موقع الشمس", value: "ذراع الجبار" },
  ],
  question: "ممّ تتكوّن درب التبانة؟",
  features: [
    {
      icon: "🌀",
      title: "الأذرع الحلزونية",
      description: "ترسم النجوم الفتية وسحب الغاز أذرعًا تلتف حول مركز المجرة.",
    },
    {
      icon: "🌌",
      title: "القرص المجري",
      description: "تدور شمسنا مع نجوم كثيرة في قرص واسع ورقيق نسبيًا.",
    },
    {
      icon: "✨",
      title: "المركز المضيء",
      description:
        "تتقارب النجوم في قلب المجرة لتشكّل تجمعًا كثيفًا يمتد على شكل قضيب.",
    },
    {
      icon: "☀️",
      title: "ذراع الجبار",
      description:
        "تقع مجموعتنا الشمسية في هذا الفرع الصغير بين ذراعي القوس وبرشاوس.",
    },
  ],
  topic: {
    title: "موقع الشمس على خريطة المجرة",
    description:
      "تشير النقطة الزرقاء إلى موقعنا التقريبي، على بُعد ٢٦ ألف سنة ضوئية من المركز. إذا اعتبرنا نصف قطر القرص ٥٠ ألف سنة ضوئية، نكون قد تجاوزنا منتصف المسافة إلى حافته بقليل.",
    bars: [
      { label: "من المركز إلى الشمس", value: 52, color: "bg-blue-500" },
      {
        label: "من الشمس إلى الحافة التقريبية",
        value: 48,
        color: "bg-yellow-500",
      },
    ],
    visual: (
      <div className="stars rounded-2xl bg-gray-900">
        <MapSvg />
      </div>
    ),
  },
  spotlight: {
    label: "في قلب المجرة",
    title: "الثقب الأسود الرامي أ*",
    description:
      "تبلغ كتلته نحو " +
      BLACK_HOLE_FACTS[0].value +
      " مرة كتلة الشمس. بتتبّع مدارات النجوم القريبة منه، استطاع الفلكيون تقدير كتلته قبل نشر أول صورة له عام ٢٠٢٢.",
    visual: <BlackHoleVisual />,
  },
  facts: [
    ...ORBIT_FACTS.map(({ title, text }) => ({ title, description: text })),
    {
      title: "مجرّتنا الجارة",
      description:
        "تبعد مجرة أندروميدا نحو ٢٫٥ مليون سنة ضوئية عن درب التبانة.",
    },
  ],
  next: {
    name: "الشمس",
    title: "من درب التبانة إلى نجمنا",
    description: "عُد إلى المجموعة الشمسية واكتشف كيف يتولّد الضوء في قلب الشمس.",
    image: sun,
    path: "/sun",
  },
};
export default function MilkyWayPage() {
  useDocumentTitle("مجرة درب التبانة | أسترا");
  return (
    <PageLayout theme="milky">
      <SpaceOverview {...overview} />
    </PageLayout>
  );
}

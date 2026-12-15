import PageLayout from "../components/layout/PageLayout.jsx";
import SpaceOverview from "../components/SpaceOverview.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { SUN_HERO_STATS, SUN_LAYERS } from "../data/sun.jsx";
import sun from "../assets/sun-hero.png";
import fusion from "../assets/sun-fusion.png";
import storm from "../assets/sun-storm.png";
import galaxy from "../assets/milky-way.jpg";

const overview = {
  name: "الشمس",
  hero: {
    image: sun,
    label: "نجم المجموعة الشمسية",
    subtitle: "مصدر الضوء والدفء على الأرض",
    description:
      "يستغرق ضوء الشمس نحو ثماني دقائق ليصل إلينا. لكن رحلته تبدأ في قلب النجم، حيث تندمج نوى الهيدروجين وتتحرر الطاقة.",
    button: "استكشف طبقات الشمس",
  },
  stats: SUN_HERO_STATS.slice(2),
  question: "كيف تصل الطاقة من قلب الشمس إلى سطحها؟",
  features: SUN_LAYERS.slice(0, 4).map(({ title, text }, index) => ({
    icon: ["☀️", "✨", "♨️", "🔭"][index],
    title,
    description: text,
  })),
  topic: {
    title: "الاندماج النووي في قلب الشمس",
    description:
      "تحت الضغط والحرارة الشديدين في اللب، تندمج نوى الهيدروجين لتكوّن الهيليوم. يتحول جزء صغير من الكتلة إلى طاقة. وتتركّز معظم كتلة المجموعة الشمسية في الشمس نفسها.",
    bars: [
      { label: "الشمس من كتلة المجموعة", value: 99.86, color: "bg-yellow-500" },
      { label: "بقية الأجرام", value: 0.14, color: "bg-blue-500" },
    ],
    visual: (
      <img
        src={fusion}
        alt="تصوّر للاندماج داخل الشمس"
        className="w-full h-[350px] object-cover rounded-2xl"
      />
    ),
  },
  spotlight: {
    label: "الطقس الفضائي",
    title: "كيف تؤثر العواصف الشمسية في الأرض؟",
    description:
      "تقذف الشمس أحيانًا سحبًا من الجسيمات المشحونة. وعندما تصل إلى المجال المغناطيسي للأرض قد تشتد أضواء الشفق القطبي وتتأثر الاتصالات والأقمار الصناعية.",
    visual: (
      <img
        src={storm}
        alt="تفاعل العاصفة الشمسية مع مجال الأرض المغناطيسي"
        className="w-full max-w-[300px] aspect-square rounded-full object-cover"
      />
    ),
  },
  facts: [
    {
      title: "عمر الشمس",
      description:
        "تكوّنت الشمس قبل نحو ٤٫٦ مليار سنة من سحابة من الغاز والغبار.",
    },
    {
      title: "حجم الشمس",
      description: "يعادل حجم الشمس نحو ١٫٣ مليون مرة حجم الأرض.",
    },
    {
      title: "دوران بسرعات مختلفة",
      description:
        "تكمل الشمس دورة حول محورها في نحو ٢٥ يومًا عند خط الاستواء، وتستغرق نحو ٣٥ يومًا قرب القطبين.",
    },
  ],
  next: {
    name: "مجرة درب التبانة",
    title: "أين تقع الشمس في مجرتنا؟",
    description: "تتبّع مدار الشمس بين الأذرع الحلزونية وتعرّف على مركز المجرة.",
    path: "/milky-way",
    image: galaxy,
  },
};

export default function SunPage() {
  useDocumentTitle("الشمس | أسترا");
  return (
    <PageLayout theme="sun">
      <SpaceOverview {...overview} />
    </PageLayout>
  );
}

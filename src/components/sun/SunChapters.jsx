import { Link } from "react-router-dom";
import sunFusion from "../../assets/sun-fusion.png";
import sunStorm from "../../assets/sun-storm.png";
import {
  LIFE_REASONS,
  SPACE_WEATHER_EFFECTS,
  SUN_LAYERS,
} from "../../data/sun.jsx";
import { LeafIcon, WarningIcon } from "../Icons.jsx";

const CHAPTER_TITLE =
  "text-[28px] md:text-[40px] xl:text-[46px] font-extrabold";

/* ---------- Chapter 1: Fusion ---------- */
export function FusionChapter() {
  return (
    <section className="mt-12 md:mt-20 rounded-2xl fusion-card border border-white/5 px-5 md:px-10 xl:px-14 py-8 md:py-14">
      <div className="grid grid-cols-1 xl:grid-cols-[1.65fr_1fr] gap-8 xl:gap-14 items-start">
        <div>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2d1f12] border border-[#5a3a20]/60 text-[12px] text-[#e3b46b]">
            <svg
              className="w-3 h-3"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
            </svg>
            الفصل الأول: فيزياء الطاقة
          </span>
          <h2 className={`mt-5 ${CHAPTER_TITLE} leading-[1.3]`}>
            المفاعل النووي الكوني والاندماج الهيدروجيني
          </h2>
          <p className="mt-5 text-[16px] md:text-[18px] leading-[1.8] font-bold text-white/95">
            في كل ثانية تمر، تدمج الشمس في قلبها الفائق الحرارة والضغط نحو{" "}
            <span className="text-[#e3b46b]">600 مليون طن</span> من أنوية
            الهيدروجين لتتحول إلى{" "}
            <span className="text-[#e3b46b]">596 مليون طن</span> من غاز
            الهيليوم.
          </p>
          <p className="mt-4 text-[15px] leading-[1.95] text-white/70">
            أين تذهب الأربعة ملايين طن المتبقية من الكتلة المفقودة في الثانية
            الواحدة؟ تتحول بالكامل وبشكل مباشر إلى طاقة إشعاعية خام وفقاً لمعادلة
            أينشتاين الشهيرة (E = mc²). هذه الطاقة التدميرية الهائلة هي ذاتها
            التي تسرح عبر الفضاء لتنير سماء كوكبنا وتبعث الدفء اللازم لإشعال
            شرارة الحياة.
          </p>
          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            <div>
              <div className="flex items-center gap-2 text-[18px] font-bold text-[#e3b46b]">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M9 3h6M10 3v6L4.5 19A1.5 1.5 0 0 0 5.8 21h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3" />
                </svg>
                ضغط اللب المركزي
              </div>
              <div className="mt-2 font-mono text-[13px] font-bold text-white/90">
                250 مليار ضعف جوي أرضي (Atmospheres)
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-[18px] font-bold text-[#e3b46b]">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M4 14a8 8 0 1 1 16 0" />
                  <path d="M12 14l4-4" />
                  <circle cx="12" cy="14" r="1.2" fill="currentColor" />
                </svg>
                رحلة الفوتون للخارج
              </div>
              <div className="mt-2 font-mono text-[13px] font-bold text-white/90">
                100,000 إلى 200,000 سنة من اللب إلى السطح
              </div>
            </div>
          </div>
        </div>

        <div className="relative xl:mt-14 rounded-lg overflow-hidden h-[260px] md:h-[390px]">
          <img
            src={sunFusion}
            alt="الاندماج النووي في قلب الشمس"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <span
            className="absolute bottom-3 right-0 px-5 py-2.5 bg-[#0c1016]/90 border border-white/10 font-mono text-[13px] tracking-wider text-white/70"
            dir="ltr"
          >
            CORE FUSION // P-P CHAIN
          </span>
        </div>
      </div>
    </section>
  );
}

/* ---------- Chapter 2: Layers ---------- */
function LayerCard({ layer }) {
  return (
    <article className="rounded-xl bg-ink-card border border-white/5 px-6 pt-8 pb-5 flex flex-col min-h-[320px] xl:min-h-[402px]">
      <span
        className={`w-[46px] h-[46px] rounded-full flex items-center justify-center font-bold ${layer.badgeClass}`}
      >
        {layer.number}
      </span>
      <div
        className={`mt-4 font-mono text-[13px] font-bold text-right ${layer.enClass}`}
        dir="ltr"
      >
        {layer.en}
      </div>
      <h3 className={`mt-3 text-[26px] font-bold ${layer.titleClass ?? ""}`}>
        {layer.title}
      </h3>
      <p className="mt-2 text-[14px] leading-[2] text-white/70">{layer.text}</p>
      <div
        className={`mt-auto rounded-md bg-[#100c18] px-3 py-2.5 text-[13px] font-bold ${layer.tempClass}`}
      >
        {layer.temp}
      </div>
    </article>
  );
}

export function LayersChapter() {
  return (
    <section className="mt-12 md:mt-20">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1e1d2a] border border-white/5 text-[12px] text-[#e3b46b]">
        <svg
          className="w-3 h-3"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          aria-hidden="true"
        >
          <path d="m12 3 9 5-9 5-9-5z" />
          <path d="m3 13 9 5 9-5" />
        </svg>
        الفصل الثاني: البنية الداخلية
      </span>
      <div className="mt-3 flex flex-col xl:flex-row items-start justify-between gap-3 xl:gap-10">
        <h2 className={`${CHAPTER_TITLE} leading-tight xl:whitespace-nowrap`}>
          تشريح النجم: طبقات الشمس الخمس
        </h2>
        <p className="max-w-[500px] text-[14px] md:text-[15px] leading-[1.9] text-white/70">
          تتوزع الشمس في بنية طبقية متراصة، حيث تتدرج درجات الحرارة والكثافة من
          قلب المفاعل النووي وحتى الغلاف الجوي الملتوهج.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 xl:gap-5">
        {SUN_LAYERS.map((layer) => (
          <LayerCard key={layer.number} layer={layer} />
        ))}
      </div>
    </section>
  );
}

/* ---------- Chapter 3: Space weather ---------- */
export function SpaceWeatherChapter() {
  return (
    <section className="mt-14 md:mt-24 grid grid-cols-1 xl:grid-cols-[1.75fr_1fr] gap-8 xl:gap-10 items-start">
      <div>
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4a1418] border border-[#7a2a2a]/50 text-[12px] text-[#f0b0a0]">
          <WarningIcon className="w-3.5 h-3.5 text-[#f0b45a]" />
          الفصل الثالث: الطقس الفضائي والنشاط الشمسي
        </span>
        <h2 className={`mt-4 ${CHAPTER_TITLE} leading-[1.3]`}>
          العواصف والرياح الشمسية والشواظ الشمسي
        </h2>
        <p className="mt-5 text-[16px] md:text-[17px] leading-[1.9] font-bold text-white/95">
          الشمس ليست قرصاً هادئاً، بل كرة بلازمية ثائرة تقذف باستمرار تياراً من
          الجسيمات المشحونة يُعرف باسم{" "}
          <span className="text-[#e3b46b]">الرياح الشمسية (Solar Wind)</span>{" "}
          بسرعة تتراوح بين 300 و800 كم/ثانية.
        </p>
        <p className="mt-4 text-[15px] leading-[1.95] text-white/70">
          حين تلتف خطوط الحقل المغناطيسي الشمسي وتنفجر بعنف، تطلق مقذوفات كتلية
          إكليلية (CME) تؤثر مباشرة على الأرض.
        </p>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {SPACE_WEATHER_EFFECTS.map((effect) => (
            <div
              key={effect.title}
              className="rounded-xl bg-[#181f28] border border-white/5 px-6 py-6"
            >
              <h3 className="flex items-start gap-2.5 text-[18px] font-bold leading-[1.5]">
                {effect.icon}
                {effect.title}
              </h3>
              <p className="mt-3 text-[13px] leading-[2.1] text-white/65">
                {effect.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative rounded-xl overflow-hidden h-[340px] md:h-[460px] xl:h-[520px]">
        <img
          src={sunStorm}
          alt="العواصف الشمسية والغلاف المغناطيسي للأرض"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-6 md:bottom-10 right-0 left-0 px-4 text-center">
          <div className="text-[13px] font-bold text-[#e3b46b]">
            درع الأرض المغناطيسي (Magnetosphere)
          </div>
          <div className="mt-2 text-[14px] font-bold text-white">
            يحمي الحضارة البشرية من الإشعاعات الكونية القاتلة
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Chapter 4: Importance for life ---------- */
export function LifeChapter() {
  return (
    <section className="mt-14 md:mt-24 rounded-2xl bg-[#100e1b] border border-white/5 px-5 md:px-10 xl:px-16 pt-10 md:pt-14 pb-10 md:pb-14 text-center">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2a1a14] border border-[#5a3a20]/50 text-[12px] text-[#e3b46b]">
        <LeafIcon className="w-3 h-3" strokeWidth={2.2} />
        الفصل الرابع: المحرك البيولوجي للكون
      </span>
      <h2 className={`mt-4 ${CHAPTER_TITLE} leading-[1.3]`}>
        أهمية الشمس للحياة على كوكب الأرض
      </h2>
      <p className="mt-3 max-w-[900px] mx-auto text-[15px] md:text-[16px] leading-[1.95] text-white/70">
        دون الشمس، سيكون كوكب الأرض صخرة متجمدة وميتة تسبح في ظلام مطلق عند درجة
        حرارة تقترب من الصفر المطلق (-270° م). إنها المهندس الحيوي الأول لنظامنا
        البيئي.
      </p>

      <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 xl:gap-8 xl:px-12 text-right">
        {LIFE_REASONS.map((item) => (
          <article
            key={item.title}
            className="rounded-xl bg-ink-panel px-6 xl:px-8 pt-7 xl:pt-8 pb-8 xl:min-h-[290px]"
          >
            <span className="flex w-[52px] h-[52px] rounded-lg bg-[#0a0d14] items-center justify-center text-gold">
              {item.icon}
            </span>
            <h3 className="mt-8 text-[22px] font-bold">{item.title}</h3>
            <p className="mt-3 text-[14px] leading-[2.1] text-white/65">
              {item.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- Call to action ---------- */
export function SunCta() {
  return (
    <section className="mt-12 md:mt-14 rounded-2xl cta-card border border-white/5 px-5 md:px-10 xl:px-14 pt-8 md:pt-10 pb-8 md:pb-12">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-8 xl:gap-10">
        <div className="max-w-[600px]">
          <p
            className="font-mono text-[11px] md:text-[13px] font-bold tracking-wider text-[#e8bf74] text-right"
            dir="ltr"
          >
            WAYPOINT 10 OF 12 • ASTRA CELESTIAL NAVIGATOR
          </p>
          <h2 className={`mt-3 ${CHAPTER_TITLE} leading-[1.3]`}>
            واصل رحلتك عبر أرجاء الكون
          </h2>
          <p className="mt-3 text-[14px] md:text-[15px] leading-[2] text-white/75">
            استكشف الكواكب التي تدور في حماية الشمس وجاذبيتها، أو انطلق نحو
            الأعماق الشاسعة لمجرة درب التبانة لاكتشاف موقع شمسنا على ذراع الجبار
            المعين.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 xl:-mt-24 xl:shrink-0 xl:whitespace-nowrap">
          <a
            href="/planet/mercury"
            className="px-6 xl:px-10 py-4 xl:py-6 rounded-lg bg-[#16131f]/60 text-[16px] xl:text-[17px] font-bold text-white/90 text-center hover:text-white"
          >
            الكواكب: عطارد (الأقرب للشمس)
          </a>
          <Link
            to="/milky-way"
            className="flex items-center justify-center gap-3 px-8 xl:px-16 py-4 xl:py-6 rounded-lg bg-gradient-to-b from-[#e0ad62] to-[#c9934a] text-[#1e1406] text-[17px] xl:text-[19px] font-bold shadow-[0_6px_24px_rgba(201,147,74,.3)]"
          >
            استكشف مجرة درب التبانة
            <span>&larr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

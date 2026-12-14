import { Link } from "react-router-dom";
import { MW_HERO_STATS } from "../../data/milkyWay.jsx";
import { HomeIcon } from "../Icons.jsx";

const HERO_IMAGE =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/ESO_-_Milky_Way.jpg/1280px-ESO_-_Milky_Way.jpg";

function MilkyWayIntro() {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6">
      <nav
        aria-label="مسار التنقل"
        className="flex flex-wrap items-center gap-1.5 text-[13px] text-white/75"
      >
        <HomeIcon />
        <Link to="/" className="hover:text-white">
          الرئيسية
        </Link>
        <span className="opacity-60">&lsaquo;</span>
        <span>الأجرام الكونية</span>
        <span className="opacity-60">&lsaquo;</span>
        <span className="px-2 py-0.5 rounded-md bg-[#2a1a14] border border-[#5a3a20]/60 font-bold text-gold">
          مجرة درب التبانة
        </span>
      </nav>
      <div className="flex flex-wrap items-center gap-3">
        <Link
          to="/sun"
          className="flex items-center gap-3 px-4 md:px-5 py-2.5 rounded-lg bg-[#1d2530] border border-white/5 text-[14px] md:text-[15px] font-bold text-white/90 hover:text-white"
        >
          <span className="text-gold text-[16px]">&rarr;</span>
          العودة للمجموعة الشمسية
        </Link>
        <Link
          to="/about"
          className="flex items-center gap-3 px-5 md:px-6 py-2.5 rounded-lg bg-gradient-to-b from-[#e3b46b] to-[#c9934a] text-[#2a1a06] text-[14px] md:text-[15px] font-bold shadow-[0_4px_16px_rgba(201,147,74,.35)]"
        >
          من نحن وفريق العمل
          <span>&larr;</span>
        </Link>
      </div>
    </div>
  );
}

export default function MilkyWayHero() {
  return (
    <>
      <MilkyWayIntro />

      <section className="mt-6 rounded-2xl overflow-hidden border border-white/10 bg-[#0e1018] relative">
        <img
          src={HERO_IMAGE}
          alt="مجرة درب التبانة"
          className="absolute inset-0 w-full h-full object-cover brightness-125 saturate-125"
        />
        <div className="absolute inset-0 hud-grid" />
        <div className="absolute inset-0 mw-hero-shade" />

        {/* HUD top bar */}
        <div className="relative flex items-start justify-between gap-4 px-5 md:px-8 pt-5">
          <div className="flex items-center gap-3 text-white/60">
            <button type="button" aria-label="بحث" className="hover:text-white">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="إعدادات"
              className="hover:text-white"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
              </svg>
            </button>
          </div>
          <div
            className="hidden sm:block font-mono text-[11px] md:text-[12px] leading-[2] tracking-wider text-left"
            dir="ltr"
          >
            <div className="text-[#e8d3a8] flex items-center gap-2">
              GALACTIC_COORD: Sgr A* [00h 00m 00s]{" "}
              <span className="w-1.5 h-1.5 rounded-full bg-gold pulse" />
            </div>
            <div className="text-white/55">
              INCLINATION: 60.19° TO CELESTIAL EQUATOR
            </div>
            <div className="text-[#d9a858]">
              SYSTEM_SPEED: 230 KM/S (SOLAR APEX)
            </div>
          </div>
        </div>

        {/* Hero content */}
        <div className="relative px-5 md:px-10 xl:px-14 pt-[140px] md:pt-[200px] xl:pt-[230px] pb-8">
          <div className="flex flex-wrap gap-2.5">
            <span className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2a1f14]/90 border border-[#5a3a20]/60 text-[12px] font-bold text-[#e3b46b]">
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z" />
              </svg>
              مجرتنا الأم • جزيرة النجوم الكونية • الموطن الأكبر لمجموعتنا
              الشمسية
            </span>
            <span className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0f2a30]/90 border border-teal-deep/60 text-[12px] font-bold text-[#8ee3ec]">
              <span className="w-2 h-2 rounded-full bg-teal-glow" />
              تصنيف هابل: SBbc حلزونية ضلعية
            </span>
          </div>

          <h1 className="mt-5 text-[40px] md:text-[60px] xl:text-[70px] font-extrabold leading-[1.15] text-[#e8c88f]">
            مجرة درب التبانة{" "}
            <span
              dir="ltr"
              className="inline-block text-[#d9a858] text-[28px] md:text-[42px] xl:text-[48px] font-bold"
            >
              (Milky Way)
            </span>
          </h1>
          <h2 className="mt-3 text-[22px] md:text-[30px] xl:text-[34px] font-extrabold text-white/95">
            نهر النجوم المتلألئ في محيط الفضاء الأبدي
          </h2>
          <p className="mt-4 max-w-[780px] text-[15px] md:text-[17px] leading-[1.9] text-white/80">
            المنظومة النجمية الهائلة التي تدور فيها شمسنا مع مئات المليارات من
            النجوم الأخرى: دوامة سحرية من الغبار الكوني، والأذرع الغازية،
            والطاقة المظلمة التي تسبح عبر سكون الكون الفسيح منذ أكثر من 13.6
            مليار عام.
          </p>

          <dl className="mt-8 rounded-xl bg-[#141822]/85 backdrop-blur border border-white/5 p-3 md:p-4 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
            {MW_HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className={`rounded-lg bg-ink-stat border border-white/5 px-4 py-3.5 ${stat.wide ? "col-span-2 md:col-span-1" : ""}`}
              >
                <dt className="flex items-center gap-1.5 text-[12px] text-white/70">
                  {stat.icon}
                  {stat.label}
                </dt>
                <dd className="mt-1.5 text-[17px] md:text-[19px] font-bold text-gold">
                  {stat.value}
                </dd>
                <dd className="mt-1 text-[11px] text-white/50">{stat.sub}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

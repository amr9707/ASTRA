import { Link } from "react-router-dom";
import sunHero from "../../assets/sun-hero.png";
import { SUN_HERO_STATS } from "../../data/sun.jsx";

function SunIntro() {
  return (
    <>
      {/* Breadcrumb + actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6">
        <nav
          aria-label="مسار التنقل"
          className="flex flex-wrap items-center gap-1.5 text-[13px] text-white/75"
        >
          <Link to="/" className="hover:text-white">
            الرئيسية
          </Link>
          <span>/</span>
          <span>الأجرام النجمية</span>
          <span>/</span>
          <span className="text-[26px] font-bold text-gold leading-none">
            الشمس
          </span>
        </nav>
        <div className="flex flex-wrap items-center gap-3 md:gap-4">
          <a
            href="/"
            className="flex items-center gap-3 px-4 md:px-5 py-2.5 rounded-full bg-[#1a1626] text-[15px] md:text-[18px] font-bold text-white/90 hover:text-white"
          >
            العودة للمجموعة الشمسية
            <span className="text-gold text-[15px]">&#10140;</span>
          </a>
          <Link
            to="/milky-way"
            className="flex items-center gap-3 px-5 md:px-7 py-2.5 rounded-full bg-gradient-to-b from-[#e3b46b] to-[#c9934a] text-[#2a1a06] text-[15px] md:text-[18px] font-bold shadow-[0_4px_16px_rgba(201,147,74,.35)]"
          >
            مجرة درب التبانة
            <span>&larr;</span>
          </Link>
        </div>
      </div>

      {/* Tagline pill */}
      <div className="flex mt-5">
        <span className="flex items-center gap-2 px-4 py-1.5 rounded-2xl md:rounded-full bg-[#2a1a14] border border-[#5a3a20]/60 text-[12px] text-[#e3b46b]">
          <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-gold" />
          نجم المجموعة الشمسية • قلب المنظومة النابض • مفتاح استمرار الحياة
        </span>
      </div>
    </>
  );
}

export default function SunHero() {
  return (
    <>
      <SunIntro />

      <section className="mt-3 rounded-2xl overflow-hidden border border-white/10 bg-[#0e1018] relative">
        {/* HUD title bar */}
        <div className="relative min-h-[52px] md:h-[66px] bg-gradient-to-b from-[#1a1f27] to-[#12161c] border-b border-white/5 flex justify-center">
          <div className="absolute inset-x-0 top-1/2 h-px bg-white/5" />
          <div className="hud-title relative px-5 md:px-10 py-2 md:py-0 md:h-[58px] flex items-center text-center bg-gradient-to-b from-[#202630] to-[#161b22] border-x border-b border-white/15">
            <h2 className="text-[16px] md:text-[24px] xl:text-[28px] font-extrabold text-white/90">
              <span className="text-[#e8c88f]">الشمس</span> | قلب النظام الشمسي
              والفرن النووي
            </h2>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
          </div>
        </div>

        {/* Image + overlay */}
        <div className="relative xl:h-[700px]">
          <img
            src={sunHero}
            alt="الشمس"
            className="absolute inset-x-0 top-0 w-full h-[260px] md:h-[420px] xl:h-auto object-cover object-top [mask-image:linear-gradient(to_bottom,#000_65%,transparent)]"
          />
          <div className="absolute inset-0 sun-hero-shade" />

          <div className="relative pt-[170px] md:pt-[300px] xl:pt-0 xl:absolute xl:inset-x-0 xl:bottom-0 px-5 md:px-10 xl:px-14 pb-6 md:pb-9">
            <p
              className="font-mono text-[11px] md:text-[13px] font-bold tracking-wider text-[#e8bf74] text-right"
              dir="ltr"
            >
              SOLAR OBSERVATORY FEED // HELIO-01
            </p>
            <h1 className="mt-3 text-[44px] md:text-[60px] xl:text-[68px] font-extrabold leading-none">
              الشمس{" "}
              <span
                dir="ltr"
                className="inline-block text-[#d9a858] text-[32px] md:text-[46px] xl:text-[52px] font-bold"
              >
                (The Sun)
              </span>
            </h1>
            <p className="mt-5 md:mt-6 max-w-[860px] text-[16px] md:text-[18px] xl:text-[20px] leading-[1.75] font-medium text-white/90">
              النجم الحارق الذي يدور حوله كل شيء، والمولد النووي الهائل الذي
              يزود منظومتنا بالدفء والنور، محتجزاً في جاذبيته الجبارة ثمانية
              كواكب وملايين الأجرام التائهة في الفضاء السحيق.
            </p>

            <dl className="mt-7 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
              {SUN_HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg bg-[#202631]/90 border border-white/5 px-4 py-3.5"
                >
                  <dt className="text-[13px] text-white/70">{stat.label}</dt>
                  <dd
                    className={`mt-1.5 text-[14px] font-mono ${stat.highlight ? "text-gold" : "font-bold text-white"}`}
                  >
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}

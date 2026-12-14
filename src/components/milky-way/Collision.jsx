import { Link } from "react-router-dom";
import { COLLISION_TIMELINE, ORBIT_PROGRESS } from "../../data/milkyWay.jsx";
import useInView from "../../hooks/useInView.js";
import { WarningIcon } from "../Icons.jsx";

/** Speed card whose progress bar fills when it scrolls into view. */
function SpeedCard() {
  const [barRef, inView] = useInView(0.4);

  return (
    <div className="rounded-2xl bg-[#0c0f16] border border-white/5 shadow-[0_10px_40px_rgba(0,0,0,.4)] px-6 md:px-10 py-10 text-center">
      <svg
        className="w-10 h-10 mx-auto text-gold"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M5 3l7 8 7-8M12 11v10" />
      </svg>
      <div
        className="mt-4 text-[44px] md:text-[52px] font-extrabold leading-none text-[#e3b46b]"
        dir="ltr"
      >
        110 <span className="text-[34px] md:text-[40px]">km/s</span>
      </div>
      <div className="mt-3 text-[13px] font-bold text-white/70">
        سرعة الاقتراب الحالية
      </div>
      <div
        ref={barRef}
        className="mt-6 h-[6px] rounded-full bg-[#262b38] overflow-hidden"
        dir="ltr"
        role="progressbar"
        aria-valuenow={ORBIT_PROGRESS}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="التقدم في المدار الكوني"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#c9934a] to-[#e8bf74] transition-[width] duration-[1600ms] ease-out"
          style={{ width: inView ? `${ORBIT_PROGRESS}%` : "0%" }}
        />
      </div>
      <div
        className="mt-3 font-mono text-[11px] tracking-wider text-white/50"
        dir="ltr"
      >
        PROGRESS: {ORBIT_PROGRESS}% OF COSMIC ORBIT
      </div>
    </div>
  );
}

export function Collision() {
  return (
    <section className="mt-14 md:mt-24 rounded-2xl collision-card border border-white/5 px-5 md:px-10 xl:px-14 py-10 md:py-14">
      <div className="grid grid-cols-1 xl:grid-cols-[1.7fr_1fr] gap-10 xl:gap-14 items-center">
        <div>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2a1f14] border border-[#5a3a20]/60 text-[12px] font-bold text-[#e3b46b]">
            <WarningIcon />
            مستقبل الكون الحتمي • بعد 4.5 مليار عام
          </span>
          <h2 className="mt-4 text-[28px] md:text-[40px] xl:text-[44px] font-extrabold leading-[1.35]">
            الاصطدام الكوني العظيم: ميلكوميدا
            <span
              className="block font-mono text-[24px] md:text-[34px] xl:text-[38px] text-[#e8b45a] text-right"
              dir="ltr"
            >
              (Milkomeda)
            </span>
          </h2>
          <p className="mt-5 text-[15px] md:text-[16px] leading-[1.95] text-white/80">
            تتجه مجرة درب التبانة ومجرة المرأة المسلسلة (أندروميدا) نحو بعضهما
            بسرعة مذهلة تبلغ{" "}
            <span className="text-gold font-bold">400,000 كم/ساعة</span> تحت
            تأثير الجاذبية المتبادلة. بعد نحو 4.5 مليار سنة، ستلتقي المجرتان في
            عناق كوني جبار لتبدأ رقصة دمج تستمر لمئات الملايين من السنين.
          </p>
          <p className="mt-3 text-[14px] leading-[1.95] text-white/65">
            المفاجأة العلمية المدهشة: نظراً لأن المسافات بين النجوم شاسعة وفارغة
            للغاية، فلن تصطدم النجوم ببعضها تقريباً! بل ستتداخل سحب الغاز وينتج
            جيل جديد من مليارات النجوم، قبل أن تستقر المنظومة في مجرة إهليلجية
            عملاقة واحدة يطلق عليها علماء الفلك اسم{" "}
            <span className="text-gold font-bold">"ميلكوميدا" (Milkomeda)</span>
            .
          </p>

          <ol className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {COLLISION_TIMELINE.map((step) => (
              <li
                key={step.time}
                className="rounded-lg bg-[#0f131b] border border-white/5 px-4 py-3"
              >
                <div className="font-mono text-[11px] text-[#e3b46b]">
                  <span dir="ltr">{step.time}</span> {step.suffix}
                </div>
                <div className="mt-1 text-[13px] font-bold">{step.text}</div>
              </li>
            ))}
          </ol>
        </div>

        <SpeedCard />
      </div>
    </section>
  );
}

export function MilkyWayCta() {
  return (
    <section className="mt-12 md:mt-16 rounded-2xl bg-space-card border border-white/5 px-5 md:px-8 py-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <span className="flex w-12 h-12 shrink-0 rounded-xl bg-[#123238] items-center justify-center text-teal-glow">
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="9" cy="8" r="3" />
              <circle cx="17" cy="9" r="2.5" />
              <path d="M3 19c.8-3 3.2-5 6-5s5.2 2 6 5M14.5 14.5c2.5-.5 5.5 1 6.5 4" />
            </svg>
          </span>
          <div>
            <h2 className="text-[18px] md:text-[20px] font-extrabold">
              أكمل رحلتك الاستكشافية في بوابة أسترا
            </h2>
            <p className="mt-1 text-[13px] text-white/65">
              تعرّف على الفريق الأكاديمي والتقني وراء تطوير منصة{" "}
              <span className="font-mono" dir="ltr">
                ASTRA
              </span>{" "}
              الفلكية
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/sun"
            className="px-5 py-3 rounded-lg bg-[#1d2330] text-[14px] font-bold text-white/90 hover:text-white"
          >
            الشمس والمنظومة
          </Link>
          <Link
            to="/about"
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-b from-[#e0ad62] to-[#c9934a] text-[#1e1406] text-[14px] font-bold shadow-[0_6px_24px_rgba(201,147,74,.3)]"
          >
            من نحن وفريق العمل
            <span>&larr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

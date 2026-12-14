import { SUN_METRICS } from "../../data/sun.jsx";

const HYDROGEN_USED = 48; // percent

function SizeComparison() {
  return (
    <div className="rounded-2xl bg-ink-card border border-white/5 px-5 md:px-7 pt-8 md:pt-12 pb-9">
      <div className="text-[13px] text-[#d9a858]">مقارنة الحجم المذهلة</div>
      <h3 className="mt-2 text-[21px] font-extrabold">
        قطر الشمس مقابل الأرض (109:1)
      </h3>
      <p className="mt-3 text-[13px] leading-[1.9] text-white/75">
        إذا تخيلنا الشمس بحجم كرة سلة، فإن كوكب الأرض بأكمله لن يتعدى حجم رأس
        دبوس صغير بقطر يبلغ مليمترين يطفو على مسافة 26 متراً.
      </p>

      {/* Visualization */}
      <div
        className="mt-12 -mx-2 h-[160px] sm:h-[200px] flex justify-center xl:block"
        aria-hidden="true"
      >
        <div className="relative shrink-0 w-[400px] xl:w-auto h-[200px] max-sm:scale-[.78] origin-top">
          <div className="absolute left-[18px] top-0 w-[250px] h-[200px] overflow-hidden">
            <div className="absolute left-[38px] top-[14px] w-[172px] h-[172px] rounded-full bg-[#f2a516] shadow-[0_0_40px_22px_rgba(240,160,22,.55),0_0_90px_40px_rgba(200,120,20,.3)] flex items-center justify-center">
              <span className="text-[13px] font-bold text-[#3a2206]">
                الشمس (109x)
              </span>
            </div>
          </div>
          <div className="absolute left-[230px] w-[120px] top-[100px] border-t border-dashed border-white/40" />
          <span
            className="absolute left-[262px] top-[80px] font-mono text-[11px] font-bold text-white"
            dir="ltr"
          >
            149.6M KM
          </span>
          <span className="absolute left-[352px] top-[96px] w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_6px_#67e8f9]" />
          <span className="absolute left-[318px] top-[124px] text-[11px] font-bold text-cyan-300">
            الأرض (1x)
          </span>
        </div>
      </div>

      {/* Hydrogen fuel */}
      <div className="mt-10 xl:mt-24 rounded-lg bg-[#202631] px-5 py-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[14px] font-bold">
            استهلاك الوقود الهيدروجيني حتى الآن
          </span>
          <span className="font-mono text-[13px] text-gold">
            {HYDROGEN_USED}%
          </span>
        </div>
        <div
          className="mt-2 h-[7px] rounded-full bg-[#171b25] overflow-hidden"
          role="progressbar"
          aria-valuenow={HYDROGEN_USED}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="استهلاك الوقود الهيدروجيني"
        >
          <div
            className="h-full rounded-full bg-gradient-to-l from-[#f0b45a] to-[#e9a84a]"
            style={{ width: `${HYDROGEN_USED}%` }}
          />
        </div>
        <p className="mt-2.5 text-[12px] text-white/65">
          متبقي نحو 5 مليارات سنة حتى مرحلة العملاق الأحمر
        </p>
      </div>
    </div>
  );
}

export default function SunMetrics() {
  return (
    <section className="mt-10 md:mt-16 grid grid-cols-1 xl:grid-cols-[1.42fr_1fr] gap-6 xl:gap-7">
      <div className="rounded-2xl bg-ink-card border border-white/5 px-5 md:px-10 pt-8 md:pt-11 pb-8">
        <div className="flex items-center gap-2.5 text-[12px] font-bold text-[#d9a858]">
          <svg
            className="w-6 h-6 text-gold"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4.5" fill="currentColor" />
            <path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" />
          </svg>
          <span>
            المعايير القياسية //{" "}
            <span className="font-mono">ASTROMETRIC METRICS</span>
          </span>
        </div>
        <h2 className="mt-4 text-[24px] md:text-[33px] leading-snug font-extrabold">
          الهيمنة الكتلية والمقاييس الكونية الفائقة
        </h2>
        <p className="mt-4 text-[16px] leading-[1.9] text-white/75">
          تمثل الشمس العملاق الأوحد في مدارنا المحلي، حيث تتجمع فيها الغالبية
          الساحقة من المادة بنسبة تناهز{" "}
          <span className="text-gold font-bold">99.86%</span>، تاركةً الكواكب
          الثمانية، بما فيها كوكب المشتري وزحل العائلة، وجميع المذنبات
          والكويكبات للتقاسم نسبة ضئيلة جداً لا تتجاوز 0.14%.
        </p>

        <ul className="mt-7 space-y-2">
          {SUN_METRICS.map((m) => (
            <li
              key={m.label}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-md bg-ink-panel px-4 py-3 sm:py-0 sm:h-[50px]"
            >
              <span className="text-[15px] font-medium text-white/90">
                {m.label}
              </span>
              <span className="font-mono text-[14px] text-gold">{m.value}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10 xl:mt-14 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
          <span className="flex items-center gap-2 font-mono text-[11px] sm:text-[13px] text-white/60">
            <span className="w-2.5 h-2.5 rounded-full bg-gold" />
            <span dir="ltr">DISTANCE TO EARTH: 1.000 AU (~149,597,870 KM)</span>
          </span>
          <span className="font-mono text-[12px] font-bold text-[#d9a858]">
            مرصد SOHO / SDO
          </span>
        </div>
      </div>

      <SizeComparison />
    </section>
  );
}

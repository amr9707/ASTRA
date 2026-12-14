import { Link } from "react-router-dom";
import { ABOUT_STATS, TECH_STACK } from "../../data/about.jsx";
import { CompassIcon } from "../Icons.jsx";

export function NodeTag({ className = "" }) {
  return (
    <span
      className={`rounded-md bg-[#161924] border border-white/5 font-mono text-white/55 ${className}`}
      dir="ltr"
    >
      NODE: <span className="text-[#e8bf74] font-bold">RIYADH-ACAD-01</span> //
      LATENCY: <span className="text-cyan-300">12ms</span>
    </span>
  );
}

export function AboutHeader() {
  return (
    <>
      <nav
        aria-label="مسار التنقل"
        className="pt-5 flex flex-wrap items-center gap-1.5 text-[13px] text-white/60"
      >
        <Link to="/" className="hover:text-white">
          الرئيسية
        </Link>
        <span>/</span>
        <span>عن المشروع</span>
        <span>/</span>
        <span className="font-bold text-cyan-300">من نحن وتواصل معنا</span>
      </nav>

      <section className="mt-5">
        <div className="flex flex-col-reverse md:flex-row md:items-center justify-between gap-3">
          <span className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2a2216] border border-[#5a4520]/60 text-[12px] font-bold text-[#e3b46b]">
            <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-gold" />
            مشروع جامعي • مقرر برمجة الويب 1 • كلية علوم الحاسب
          </span>
          <NodeTag className="self-start md:self-auto px-4 py-2 text-[11px] md:text-[12px]" />
        </div>

        <h1 className="mt-6 md:mt-8 text-[32px] md:text-[44px] xl:text-[48px] font-extrabold leading-[1.25] text-cyan-200">
          عن مشروع أسترا (ASTRA) وتواصل معنا
        </h1>
        <p className="mt-4 max-w-[880px] text-[15px] md:text-[17px] leading-[1.9] text-white/75">
          أسترا مشروع جماعي يعرّف القارئ العربي بكواكب المجموعة الشمسية الثمانية.
          يمكنك استكشاف كل كوكب ومقارنة حجمه ومداره ببقية الكواكب، ثم متابعة
          رحلتك إلى الشمس ومجرة درب التبانة.
        </p>
      </section>
    </>
  );
}

function MissionCard() {
  return (
    <article className="mission-card rounded-2xl border border-white/5 px-5 md:px-10 pt-8 md:pt-10 pb-7 flex flex-col">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10303a] border border-cyan-400/20 text-[12px] font-bold text-cyan-300">
          <CompassIcon className="w-3.5 h-3.5" />
          رؤيتنا ورسالتنا
        </span>
        <span className="font-mono text-[12px] text-white/45" dir="ltr">
          SEC: 01 // MISSION
        </span>
      </div>
      <h2 className="mt-6 text-[24px] md:text-[32px] font-extrabold leading-snug">
        إعادة صياغة التجربة الفلكية باللغة العربية
      </h2>
      <p className="mt-4 text-[15px] leading-[2] text-white/70">
        رسالتنا هي جعل علوم الفضاء والفلك في متناول الجميع، وتوفير تجربة استكشاف
        بصرية غامرة بدلاً من القراءة التعليمية التقليدية الجافة. نؤمن بأن استكشاف
        الكون الشاسع يجب ألا يكون مجرد نصوص في كتب مدرسية، بل رحلة افتراضية تأسر
        البصيرة وتثير التساؤلات العلمية حول أصل نشأتنا وموقع كوكبنا في مجرة درب
        التبانة.
      </p>

      <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {ABOUT_STATS.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl bg-[#1c2030] border border-white/5 px-5 py-5"
          >
            {stat.icon}
            <div
              className={`mt-4 text-[24px] font-extrabold ${stat.valueClass}`}
            >
              {stat.value}
            </div>
            <div className="mt-1 text-[13px] text-white/60">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-8 flex items-center justify-between gap-3">
        <span className="text-[13px] text-white/55">
          كلية علوم الحاسب والمعلومات
        </span>
        <span
          className="font-mono text-[12px] font-bold text-cyan-300"
          dir="ltr"
        >
          ASTRA_MISSION_APPROVED
        </span>
      </div>
    </article>
  );
}

function StackCard() {
  return (
    <article className="stack-card rounded-2xl border border-white/5 px-5 md:px-9 pt-8 md:pt-10 pb-7">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2d2214] border border-[#5a4520]/60 text-[12px] font-bold text-[#e3b46b]">
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m8 10 2 2-2 2M12 14h4" />
          </svg>
          التقنيات والهندسة البرمجية
        </span>
        <span className="font-mono text-[12px] text-white/45" dir="ltr">
          REACT STACK
        </span>
      </div>
      <h2 className="mt-6 text-[22px] md:text-[26px] font-extrabold leading-snug">
        بناء بيئة فلكية بمكونات React
      </h2>
      <p className="mt-3 text-[14px] leading-[2] text-white/65">
        مشروع فصلي مبني كتطبيق صفحة واحدة (SPA) باستخدام React ومكونات قابلة
        لإعادة الاستخدام، مع فصل البيانات عن الواجهة وتنقل فوري بين الصفحات دون
        إعادة تحميل.
      </p>

      <ul className="mt-6 space-y-2.5">
        {TECH_STACK.map((tech) => (
          <li
            key={tech.name}
            className="flex items-center justify-between gap-3 rounded-lg bg-[#1a1d29] border border-white/5 px-4 py-3"
          >
            <span className="flex items-center gap-2.5 text-[14px] font-bold text-white/90">
              <span className={`w-2 h-2 rounded-full ${tech.dot}`} />
              {tech.name}
            </span>
            <span
              className={`font-mono text-[12px] ${tech.tagClass}`}
              dir="ltr"
            >
              {tech.tag}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center gap-3 rounded-xl bg-[#1a1d29] border border-white/5 px-4 py-4">
        <span className="w-10 h-10 shrink-0 rounded-full bg-cyan-400/10 flex items-center justify-center text-cyan-300">
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 2.5 14.5 5l3.5-.3.3 3.5L21 10.5 18.7 13l.3 3.5-3.5.3L12 19.5 9.5 17l-3.5-.3-.3-3.5L3 10.5 5.3 8l-.3-3.5 3.5.3z" />
            <path d="m8.5 11 2.5 2.5 4.5-5" />
          </svg>
        </span>
        <div>
          <div className="text-[16px] font-bold">المشروع الفصلي الأول</div>
          <div className="text-[13px] text-white/55">
            مُقيّم لأعلى درجات الأداء وتناسق الشاشات
          </div>
        </div>
      </div>
    </article>
  );
}

export function MissionAndStack() {
  return (
    <section className="mt-10 md:mt-14 grid grid-cols-1 xl:grid-cols-[1.4fr_1fr] gap-6">
      <MissionCard />
      <StackCard />
    </section>
  );
}

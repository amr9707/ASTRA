import { ABOUT_HERO_IMAGE, ABOUT_STATS } from '../../data/about.jsx';

export function AboutHero() {
  return (
    <section className="relative overflow-hidden min-h-[420px] md:min-h-[470px] flex items-center">
      {/* Picture on the left, fading into the black page on the text side */}
      <div className="absolute inset-y-0 left-0 w-full md:w-[70%]" aria-hidden="true">
        <img src={ABOUT_HERO_IMAGE} alt="" className="w-full h-full object-cover opacity-40 md:opacity-100" />
        <div className="absolute inset-0 bg-gradient-to-l from-black via-black/40 to-black/20" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="relative w-full md:max-w-[480px] py-14 md:py-0">
        <p className="text-[15px] text-gold-bright">تعرّف على فريقنا</p>
        <h1 className="mt-3 text-[46px] md:text-[64px] font-extrabold leading-tight">من نحن</h1>
        <p className="mt-1 text-[24px] md:text-[28px] font-bold text-gold-bright">فريق أسترا</p>
        <p className="mt-5 text-[15px] md:text-[16px] leading-[2] text-white/85">
          أسترا مشروع جامعي لمقرر برمجة الويب 1، يقدّم محتوى فلكياً باللغة العربية عن الشمس ومجرة درب التبانة
          والكواكب بتصميم بسيط وسهل الاستخدام.
        </p>
        <a
          href="#contact"
          className="mt-8 inline-block rounded-lg bg-gold-bright px-7 py-3 text-[16px] font-bold text-black hover:brightness-110 transition"
        >
          تواصل معنا
        </a>
      </div>
    </section>
  );
}

export function AboutStats() {
  return (
    <section className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4" aria-label="معلومات عن المشروع">
      {ABOUT_STATS.map((stat) => (
        <div key={stat.label} className="rounded-xl border border-white/10 bg-ink-navy px-4 py-6 text-center">
          <div className="text-[13px] text-white/60">{stat.label}</div>
          <div className="mt-2 text-[20px] font-extrabold text-gold-bright">{stat.value}</div>
        </div>
      ))}
    </section>
  );
}

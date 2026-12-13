import { useState } from "react";
function JupiterPage({ onGoMars }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = ["الرئيسية", "الكواكب", "الشمس", "مجرة درب التبانة", "من نحن"];
  const stats = [
    { code: "AU 5.20", title: "المسافة عن الشمس", value: "778.5 مليون كم" },
    { code: "1,300+ أرض", title: "القطر الاستوائي", value: "139,820 كم" },
    { code: "الأسرع دورانياً", title: "طول اليوم (دورة كاملة)", value: "9 س و 55 د" },
    { code: "K 165", title: "متوسط الحرارة السطحية", value: "-110° مئوية" },
    { code: "نظام مصغر", title: "الأقمار الطبيعية المعلنة", value: "95 قمراً" },
  ];
  const gases = [
    { name: "الهيدروجين الجزيئي (H₂)", value: 90, color: "bg-cyan-400" },
    { name: "الهيليوم (He)", value: 10, color: "bg-amber-400" },
    { name: "آثار الميثان وبخار الماء والأمونيا", value: 1, color: "bg-gray-400" },
  ];
  const spotStats = [
    { label: "سرعة الرياح الحادة", value: "+430 كم/س" },
    { label: "العمق الإجمالي", value: "300 كم" },
    { label: "اتجاه الدوران", value: "عكس العقارب" },
  ];
  const moons = [
    {
      name: "غانيميد (Ganymede)",
      tag: "الأكبر مطلقاً",
      size: "5,268 KM",
      color: "from-gray-400 to-gray-700",
      text: "أكبر قمر في المجموعة الشمسية يفوق كوكب عطارد حجماً ويقارب المريخ، وهو القمر الوحيد المعروف بامتلاكه حقلاً مغناطيسياً خاصاً به.",
      foot: ["الكتلة المقارنة", "2.0× عن الأرض"],
    },
    {
      name: "أوروبا (Europa)",
      tag: "محيط مائي خفي",
      size: "3,122 KM",
      color: "from-amber-100 to-stone-500",
      text: "قمر ذو قشرة جليدية ملساء مخططة بشقوق عميقة، تشير البيانات الحديثة إلى وجود محيط مائي سائل شاسع تحتها.",
      foot: ["سمك الجليد", "15 - 25 كم"],
    },
    {
      name: "آيو (Io)",
      tag: "جحيم بركاني نشط",
      size: "3,643 KM",
      color: "from-yellow-300 to-orange-600",
      text: "أكثر الأجرام نشاطاً بركانياً في المجموعة الشمسية، تعصره قوى المد والجزر المتضاربة بين جاذبية المشتري والأقمار المجاورة.",
      foot: ["عدد البراكين", "400+ بركان نشط"],
    },
    {
      name: "كاليستو (Callisto)",
      tag: "سجل الصدمات القديم",
      size: "4,821 KM",
      color: "from-stone-500 to-stone-800",
      text: "أقدم سطح صخري وجليدي والأكثر تعرضاً للفوهات في المجموعة الشمسية، يمكن لقاعدة كويكبية فيه بداية تكوّن.",
      foot: ["الحالة الجيولوجية", "خامل مستقر"],
    },
  ];
  const footerCols = [
    { title: "الأجرام والمجرات", items: ["الشمس - نجم المجموعة الشمسية", "مجرة درب التبانة وذراع الحلزون", "فريق العمل والأهداف الأكاديمية"] },
    { title: "العمالقة الغازية والجليدية", items: ["كوكب المشتري (Jupiter)", "كوكب أورانوس (Uranus)", "كوكب نبتون الأزرق (Neptune)"] },
    { title: "الكواكب الصخرية", items: ["كوكب عطارد (Mercury)", "كوكب الزهرة (Venus)", "كوكب الأرض (Earth)", "كوكب المريخ (Mars)"] },
  ];
  return (
    <div dir="rtl" className="min-h-screen bg-[#07090f] text-white">
      <nav className="flex justify-between items-center px-5 md:px-16 py-4 border-b border-white/10">
        <div>
          <h1 className="text-xl font-bold text-amber-400">ASTRA | أسترا</h1>
          <p className="text-[11px] text-gray-500">بوابتك لاستكشاف الفضاء</p>
        </div>
        <div className="hidden md:flex gap-7 text-sm text-gray-300">
          {links.map((l) => (
            <a key={l} href="#top" className="hover:text-amber-400">{l}</a>
          ))}
        </div>
        <button className="md:hidden text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </nav>
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 p-5 bg-[#101420]">
          {links.map((l) => (
            <a key={l} href="#top">{l}</a>
          ))}
        </div>
      )}
      <main id="top" className="px-5 md:px-16 py-8">
        <p className="text-xs text-gray-500 mb-6">الرئيسية / الكواكب / المشتري</p>
        <span className="inline-block text-xs text-amber-400 border border-amber-500/30 bg-amber-500/10 rounded-full px-4 py-1.5 mb-4">
          الكوكب الخامس • عملاق المجموعة الشمسية • سيد الكواكب الغازية
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold mb-3">
          كوكب المشتري <span className="text-amber-400">(Jupiter)</span> — حامي النظام الشمسي
        </h2>
        <p className="text-gray-400 leading-8 max-w-3xl mb-10">
          الهيكل الأعظم في نظامنا الكوكبي، مكتسح الجاذبية الكونية ومولد أعتى العواصف الإعصارية في الفضاء القريب، حيث تفوق كتلته مجتمعةً كتلة بقية الكواكب بنصفين ونصف.
        </p>
        <section className="grid lg:grid-cols-3 gap-5 mb-16">
          <div className="space-y-3 order-2 lg:order-1">
            {stats.map((s) => (
              <div key={s.title} className="flex justify-between items-center bg-[#0f1320] border border-white/10 rounded-xl p-4">
                <div>
                  <p className="text-gray-400 text-xs">{s.title}</p>
                  <p className="text-lg font-bold">{s.value}</p>
                </div>
                <span className="text-amber-400 text-xs font-mono">{s.code}</span>
              </div>
            ))}
          </div>
          <div
            className="lg:col-span-2 relative min-h-[420px] rounded-2xl overflow-hidden border border-white/10 bg-cover bg-center order-1 lg:order-2"
            style={{
              backgroundColor: "#3b2414",
              backgroundImage:
                "linear-gradient(to top, #07090f 5%, transparent 60%), url('https://images.unsplash.com/photo-1630839437035-dac17da580d0?w=1200')",
            }}
          >
            <span className="absolute top-4 right-4 text-xs font-mono text-gray-300 bg-black/50 px-3 py-1 rounded-full" dir="ltr">
              MASS: 1.898 × 10²⁷ KG
            </span>
            <div className="absolute bottom-0 w-full p-5 flex justify-between items-center gap-4">
              <div>
                <h3 className="text-xl font-bold">إعصار البقعة العظيم</h3>
                <p className="text-gray-300 text-sm">
                  الرياح الداخلية تتجاوز 432 كم/ساعة، نشطة منذ +350 سنة
                </p>
              </div>
              <button className="bg-amber-500/20 border border-amber-500/40 text-amber-400 text-sm px-4 py-2 rounded-lg whitespace-nowrap">
                تحليل الإعصار
              </button>
            </div>
          </div>
        </section>
        <section className="grid lg:grid-cols-2 gap-5 mb-16">
          <div className="bg-[#0f1320] border border-white/10 rounded-2xl p-6">
            <p className="text-amber-400 text-xs mb-2">الجيولوجيا الكيميائية</p>
            <h3 className="text-2xl font-bold mb-3">تركيب الكوكب الغازي ومحيط الهيدروجين المعدني</h3>
            <p className="text-gray-400 text-sm leading-7 mb-5">
              لا يمتلك المشتري سطحاً صلباً بالمعنى الجيولوجي، فإذا حاولت مركبة فضائية الهبوط عليه ستغوص تدريجياً عبر طبقات كثيفة وخانقة من الغاز دون أن ترتطم بأي أرضية، حتى تتفكك بفعل الضغط والحرارة الساحقين.
            </p>
            <div className="space-y-4 mb-6">
              {gases.map((g) => (
                <div key={g.name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-300">{g.name}</span>
                    <span className="text-amber-400">{g.value}%</span>
                  </div>
                  <div className="h-2 bg-gray-700 rounded-full">
                    <div className={`h-2 ${g.color} rounded-full`} style={{ width: `${g.value}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            <h4 className="font-bold mb-1">المحيط المعدني الثقيل</h4>
            <p className="text-gray-400 text-sm leading-7">
              في الأعماق القصوى يتحول الهيدروجين تحت ضغط ملايين الأجواء إلى حالة سائلة فائقة الموصلية الكهربائية (هيدروجين معدني)، وهو المحرك الجبار للحقل المغناطيسي الأقوى بين جميع الكواكب.
            </p>
          </div>
          <div className="bg-[#0f1320] border border-white/10 rounded-2xl p-6">
            <p className="text-amber-400 text-xs mb-2">ظواهر كونية متطرفة</p>
            <h3 className="text-2xl font-bold mb-3">البقعة الحمراء العظيمة (The Great Red Spot)</h3>
            <p className="text-gray-400 text-sm leading-7 mb-5">
              عاصفة إعصارية هائلة عالية الضغط تستعر في النصف الجنوبي للكوكب منذ ما لا يقل عن 350 سنة من الرصد البشري المستمر. يبلغ اتساع هذه البقعة ما يزيد عن 16,000 كم، أي يمكن أن تستطيع ابتلاع كوكب الأرض بأكمله داخل محيطها.
            </p>
            <div className="grid grid-cols-3 gap-3 mb-5">
              {spotStats.map((s) => (
                <div key={s.label} className="bg-white/5 rounded-xl p-3 text-center">
                  <p className="text-gray-400 text-[11px] mb-1">{s.label}</p>
                  <p className="text-amber-400 font-bold text-sm">{s.value}</p>
                </div>
              ))}
            </div>
            <p className="text-gray-400 text-xs leading-6 border border-amber-500/20 rounded-xl p-3">
              يعود اللون الأحمر الفريد إلى تفاعل الأشعة فوق البنفسجية الشمسية مع مركبات كبريتيد الهيدروجين والأمونيا في الطبقات الجوية العليا للمشتري.
            </p>
          </div>
        </section>
        <section className="mb-16">
          <p className="text-amber-400 text-xs mb-2">نظام غاليليو الاستثنائي (1610م)</p>
          <h3 className="text-3xl font-bold mb-2">أقمار غاليليو الأربعة العظيمة</h3>
          <p className="text-gray-400 text-sm mb-6">
            أول أجرام سماوية اكتُشفت تدور حول كوكب آخر غير الأرض، وتشكل في مجملها عوالم متكاملة ومتباينة.
          </p>
          <p className="text-xs font-mono text-gray-500 mb-4" dir="ltr">
            TOTAL GRAVITATIONAL SATELLITES: 95
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {moons.map((m) => (
              <article key={m.name} className="bg-[#0f1320] border border-white/10 rounded-2xl overflow-hidden">
                <div className="h-40 flex items-center justify-center bg-black relative">
                  <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${m.color}`}></div>
                  <span className="absolute top-3 right-3 text-[11px] font-mono bg-black/60 px-2 py-1 rounded-full text-amber-400" dir="ltr">
                    Ø {m.size}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-amber-400 text-xs mb-1">{m.tag}</p>
                  <h4 className="font-bold mb-2">{m.name}</h4>
                  <p className="text-gray-400 text-sm leading-7 mb-4">{m.text}</p>
                  <div className="flex justify-between text-xs text-gray-500 border-t border-white/10 pt-3">
                    <span>{m.foot[0]}</span>
                    <span className="text-amber-400">{m.foot[1]}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="grid md:grid-cols-2 gap-8 items-center bg-[#0f1320] border border-white/10 rounded-2xl p-6 md:p-10 mb-12">
          <div className="relative h-72 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center">
            <div className="absolute w-60 h-60 rounded-full border border-white/10"></div>
            <div className="absolute w-40 h-40 rounded-full border border-white/10"></div>
            <div className="w-14 h-14 rounded-full bg-amber-600"></div>
            <div className="absolute w-3 h-3 rounded-full bg-cyan-400 top-12 right-24"></div>
            <p className="absolute bottom-3 text-[10px] font-mono text-amber-400" dir="ltr">
              GRAVITATIONAL CROSS-SECTION: 1.898E27 KG
            </p>
          </div>
          <div>
            <p className="text-amber-400 text-xs mb-2">ديناميكية الحماية الكونية</p>
            <h3 className="text-3xl font-bold mb-4">درع الأرض الفضائي: مكنسة المذنبات الكبرى</h3>
            <p className="text-gray-400 text-sm leading-7 mb-5">
              لولا كوكب المشتري، لربما لم تتطور الحياة الذكية قط على كوكب الأرض. تعمل جاذبيته الاستثنائية كخائط صد كوني هائل ومكنسة فلكية، حيث يحرف مسار معظم المذنبات والكويكبات الشاردة القادمة من سحابة أورت وحزام كايبر، أو يبتلعها مباشرة داخل باطنه.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="bg-white/5 rounded-xl p-4">
                <h4 className="font-bold text-sm mb-1">حادثة شوميكر-ليفي 9 (1994)</h4>
                <p className="text-gray-400 text-xs leading-6">
                  اصطدمت شظايا المذنب بالمشتري بطاقة تعادل ملايين القنابل النووية، ما برهن مدى قدرته على حمايتنا.
                </p>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <h4 className="font-bold text-sm mb-1">استقرار المدارات الداخلية</h4>
                <p className="text-gray-400 text-xs leading-6">
                  ينظم المشتري توزيع حزام الكويكبات بينه وبين المريخ عبر فجوات كيرکوود، فتكون الأرض أبعد عن الخطر.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-[#0f1320] border border-white/10 rounded-2xl p-6 mb-12">
          <div className="text-right">
            <h3 className="font-bold">استكشف الكوكب التالي في رحلتك الفلكية</h3>
            <p className="text-gray-400 text-xs mt-1">
              انتقل إلى جوهرة المجموعة الشمسية ذات الحلقات المهيبة، كوكب زحل (Saturn)
            </p>
          </div>
          <button
            onClick={onGoMars}
            className="bg-black border border-white/20 hover:border-amber-400 text-sm px-5 py-2 rounded-lg whitespace-nowrap transition"
          >
            ← كوكب المريخ
          </button>
        </section>
      </main>
      <footer className="border-t border-white/10 px-5 md:px-16 py-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-amber-400 font-bold mb-3">ASTRA | أسترا</h4>
            <p className="text-gray-400 text-xs leading-6">
              منصة علمية وتفاعلية لاستكشاف المجموعة الشمسية وعجائب الكون، قُصمت وفق أحدث التقنيات إلى روعة الفضاء إلى المستكشف العربي.
            </p>
          </div>
          {footerCols.map((c) => (
            <div key={c.title}>
              <h4 className="font-bold mb-3 text-sm">{c.title}</h4>
              <ul className="space-y-2 text-gray-400 text-xs">
                {c.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row justify-between gap-2 text-xs text-gray-500 font-mono border-t border-white/10 pt-5">
          <span>ONLINE • ASTRA OBSERVATORY v1.0</span>
          <span>مشروع برمجة الويب 1 - كلية علوم الحاسوب - فريق أسترا © 2025</span>
        </div>
      </footer>
    </div>
  );
}
export default JupiterPage;


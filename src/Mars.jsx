import { useState } from "react";
function MarsPage({onGoJupiter}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const IMG_MARS =
    "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=1200";
  const IMG_CANYON =
    "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?w=1000";
  const IMG_VOLCANO =
    "https://images.unsplash.com/photo-1630694093867-4b947d812bf0?w=1000";
  const telemetry = [
    { code: "AU 1.52", title: "المسافة عن الشمس", value: "227.9 مليون كم" },
    { code: "Earth 0.53", title: "القطر الاستوائي", value: "6,779 كم" },
    { code: "28° ~ 140°-", title: "متوسط درجة الحرارة", value: "-62° مئوية" },
    { code: "d 1.028", title: "طول اليوم (سول)", value: "24 س و 37 د" },
    { code: "Natural 2", title: "الأقمار الطبيعية", value: "قمران (فوبوس وديموس)" },
  ];
  const landmarks = [
    {
      img: IMG_CANYON,
      tag: "DEPTH: 7.0 KM",
      kind: "الأخدود العظيم",
      title: "وادي مارينريس (Valles Marineris)",
      text: "أضخم نظام أودية وتصدعات في المجموعة الشمسية بطول يتجاوز 4,000 كيلومتر وعمق ينحدر إلى 7 كيلومترات. ويصل إلى 200 كم، ولو وُضع على خريطة الولايات المتحدة لامتد من المحيط الأطلسي إلى المحيط الهادئ.",
      stats: ["10x GRAND CANYON", "SPAN: 4,000 KM"],
    },
    {
      img: IMG_VOLCANO,
      tag: "ALT: 21.9 KM",
      kind: "البركان الدرعي الأكبر",
      title: "بركان أوليمبوس مونس (Olympus Mons)",
      text: "أضخم بركان معروف في المجموعة الشمسية بارتفاع مذهل يصل إلى 21.9 كيلومتر، أي ما يقارب ثلاثة أضعاف قمة جبل إفرست على الأرض. تبلغ قاعدته مساحة تعادل مساحة فرنسا بالكامل، وتحيط به حواف جرفية صخرية شديدة الانحدار.",
      stats: ["3x MT. EVEREST", "BASE: ~600 KM DIA"],
    },
  ];
  const missions = [
    {
      agency: "NASA • 2012",
      title: "مسبار كيوريوسيتي (Curiosity)",
      sub: "فوهة جيل جيل شارب",
      text: "أكثر من عقد من الاستكشاف المتواصل لبيئة المريخ، مثبتة أن المريخ كان في ماضيه السحيق صالحاً لأوجه الحياة الميكروبية مع وجود الكربون والكبريتات والنيتروجين.",
      foot: ["المسافة المقطوعة: 30+ كم"],
    },
    {
      agency: "NASA • 2021",
      title: "مركبة بيرسيفيرانس (Perseverance)",
      sub: "فوهة جيزيرو (Jezero Crater)",
      text: "المختبر المتنقل الأكثر تطوراً، يبحث عن آثار وبصمات الحياة الميكروبية القديمة ويقوم بجمع عينات صخرية مختلفة تمهيداً لإعادتها إلى الأرض في رحلات مستقبلية.",
      foot: ["ROVING", "المعدات: MOXIE • Ingenuity"],
    },
    {
      agency: "EMIRATES • 2021",
      title: "مسبار الأمل (Hope Probe)",
      sub: "مشروع الإمارات لاستكشاف المريخ",
      text: "أول مسبار عربي يدخل مدار المريخ، يقدم أول صورة متكاملة وشاملة لديناميكية الجو المريخي، وتغيراته المناخية على مدار اليوم والفصول المتعاقبة.",
      foot: ["ACTIVE", "المدار: يبلغ 43,000-20,000 كم"],
    },
  ];
  return (
    <div
      dir="rtl"
      className="min-h-screen bg-zinc-950 text-white px-5 md:px-16 py-6">
      <nav className="flex justify-between items-center mb-10">
        <span className="text-xs text-gray-300 border border-white/10 rounded-full px-4 py-1.5">
          مشروع برمجة الويب 1
        </span>
        <button
          className="text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        > ☰
        </button>
        <div className="hidden md:flex gap-7 text-sm text-gray-400">
          <a href="#home" className="hover:text-amber-400">الرئيسية</a>
          <a href="#landmarks" className="hover:text-amber-400">المعالم</a>
          <a href="#water" className="hover:text-amber-400">المياه</a>
          <a href="#missions" className="hover:text-amber-400">الرحلات</a>
        </div>
      </nav>
      {menuOpen && (
        <div className="flex flex-col gap-4 p-5  rounded-xl">
          <a href="#home">الرئيسية</a>
          <a href="#landmarks">المعالم</a>
          <a href="#water">المياه</a>
          <a href="#missions">الرحلات</a>
        </div>
      )}
      <header id="home" className="mb-10">
        <span className="text-xs text-amber-400 border border-amber-500/30 bg-amber-500/10 rounded-full px-4 py-1.5 mb-5">
          الكوكب الرابع • الكوكب الأحمر • محطة الاستكشاف البشري القادمة
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
          كوكب المريخ <span className="text-amber-400">(Mars)</span> — أفق
          الاستكشاف
        </h1>
        <p className="text-gray-400 max-w-3xl">
          الجار الصخري الصامت والوجهة الأكثر إغراءً لطموح البشرية بين النجوم.
          براري من أكاسيد الحديد الحمراء تحتضن أضخم البراكين وأطول الأخاديد في
          النظام الشمسي بأسره.
        </p>
      </header>
      <section className="grid lg:grid-cols-3 gap-5 mb-16">
        <div className="bg-zinc-900 border border-white/10 rounded-2xl p-5 order-2 lg:order-1">
          <h3 className="font-bold mb-4">بيانات القياس عن بُعد</h3>
          <div className="space-y-3">
            {telemetry.map((t) => (
              <div
                key={t.title}
                className="flex justify-between items-center bg-white/5 rounded-xl p-3"
              >
                <div>
                  <p className="text-gray-400 text-xs">{t.title}</p>
                  <p className="font-bold">{t.value}</p>
                </div>
                <span className="text-amber-400 text-xs font-mono" dir="ltr">
                  {t.code}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-4 border border-amber-500/20 rounded-xl p-3 ">
            الغلاف الجوي: 95% ثاني أكسيد الكربون وضغط 0.6% من ضغط الأرض.
          </p>
        </div>
        <div
          className="lg:col-span-2 relative min-h-[420px] rounded-2xl overflow-hidden border border-white/10 bg-cover bg-center order-1 lg:order-2"
          style={{
            backgroundColor: "#2a1710",
            backgroundImage: linear-gradient(to top, #140a0a00 5%, transparent 70%), url('${IMG_MARS}'),
          }}
        >
          <span
            className="absolute top-4 left-4 text-xs  text-amber-400 bg-black/50 px-3 py-1 rounded-full"
            dir="ltr"
          >
          </span>
          <div className="absolute bottom-0 p-6">
            <h2 className="text-2xl font-bold mb-2">طبيعة تضاريس الكوكب الأحمر</h2>
            <p className="text-gray-300 text-sm  max-w-xl">
              تغطي أكاسيد الحديد الدقيقة (الصدأ) سطحه الناشف، بينما يحتفظ قطبه
              بطبقات سميكة من جليد الماء وثاني أكسيد الكربون المتجمد في هيئة
              أبدية.
            </p>
          </div>
        </div>
      </section>
      <section id="landmarks" className="mb-16">
        <p className="text-amber-400 text-sm mb-2">التضاريس الكبرى</p>
        <h2 className="text-3xl font-bold mb-2">أعظم معالم النظام الشمسي</h2>
        <p className="text-gray-400 text-sm mb-8">
          معالم جيولوجية عملاقة تفوق في حجمها أي نظير على كوكب الأرض بمراحل مذهلة.
        </p>
        <div className="grid md:grid-cols-2 gap-5">
          {landmarks.map((l) => (
            <article
              key={l.title}
              className="bg-[#14101d] border border-white/10 rounded-2xl overflow-hidden"
            >
              <div
                className="h-52 bg-cover bg-center relative"
                style={{
                  backgroundColor: "#3a2015",
                  backgroundImage: linear-gradient(to top, #14101d 0%, transparent 60%), url('${l.img}'),
                }}
              >
                <span
                  className="absolute top-3 left-3 text-xs font-mono bg-black/50 px-3 py-1 rounded-full text-amber-400"
                  dir="ltr"
                >
                  {l.tag}
                </span>
              </div>
              <div className="p-6 text-right">
                <p className="text-amber-400 text-xs mb-2">{l.kind}</p>
                <h3 className="text-xl font-bold mb-3">{l.title}</h3>
                <p className="text-gray-400 text-sm leading-7 mb-4">{l.text}</p>
                <div
                  className="flex justify-between text-xs font-mono text-gray-500 border-t border-white/10 pt-3"
                  dir="ltr"
                >
                  <span>{l.stats[0]}</span>
                  <span>{l.stats[1]}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section
        id="water"
        className="grid md:grid-cols-3 gap-6 items-center bg-[#14101d] border border-white/10 rounded-2xl p-6 md:p-10 mb-16"
      >
        <div className="md:col-span-2 order-2 md:order-1">
          <span className="text-xs text-teal-300 bg-teal-500/10 border border-teal-500/30 rounded-full px-3 py-1 mb-4">
            علم الأحياء الفضائي والأدلة المائية
          </span>
          <h2 className="text-3xl font-bold mb-4">لغز المياه والحياة القديمة</h2>
          <p className="text-gray-400  mb-6">
            تؤكد الاكتشافات الجيولوجية المتتالية أن المريخ لم يكن دائماً صحراء
            قاحلة متجمدة، بل كان قبل نحو 3.8 مليار عام عالماً دافئاً ورطباً
            تعبره أنهار جارية وتغمره بحيرات ومحيطات واسعة.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white/5 rounded-xl p-4">
              <h4 className="font-bold mb-1">دلتا الأنهار المتحجرة</h4>
              <p className="text-gray-400 text-sm">
                رواسب مائية متطابقة مع تشكيلات مصبات الأنهار على كوكب الأرض في
                فوهة جيزيرو.
              </p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <h4 className="font-bold mb-1">معادن الطين والهيماتايت</h4>
              <p className="text-gray-400 text-sm">
                معادن لا يمكن أن تتشكل كيميائياً إلا في ظل وجود طويل الأمد
                للمياه السائلة العذبة.
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center text-center order-1 md:order-2">
          <div className="relative w-36 h-36 mb-4">
              <circle cx="60" cy="60" r="52" fill="none" stroke="#2a2335" strokeWidth="9" />
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 52}
                strokeDashoffset={2 * Math.PI * 52 * (1 - 0.72)}
              />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold">72%</span>
              <span className="text-[10px] text-gray-400">H2O ICE VOL</span>
            </div>
          </div>
          <h4 className="font-bold">احتياطيات الجليد القطبي</h4>
          <p className="text-gray-400 text-xs mt-1">
            تكفي لتغطية سطح المريخ بأكمله بعمق 11 متراً من الماء السائل لو ذابت.
          </p>
        </div>
      </section>
      <section id="missions" className="mb-16">
        <p className="text-amber-400 text-sm mb-2">المهمات النشطة</p>
        <h2 className="text-3xl font-bold mb-2">رحلات استكشاف المريخ الرائدة</h2>
        <p className="text-gray-400 text-sm mb-8">
          عيون الأرض الهيكلية التي تسبر أسرار تربة وغلاف الكوكب الأحمر.
        </p>
        <div className="grid md:grid-cols-3 gap-5">
          {missions.map((m) => (
            <article
              key={m.title}
              className="bg-[#14101d] border border-white/10 rounded-2xl p-6"
            >
              <p className="text-xs text-gray-500  mb-4" dir="ltr">
                {m.agency}
              </p>
              <h3 className="font-bold text-lg">{m.title}</h3>
              <p className="text-amber-400 text-xs mb-3">{m.sub}</p>
              <p className="text-gray-400 text-sm leading-7 mb-4">{m.text}</p>
              <div className="flex justify-between text-xs  text-gray-500 border-t border-white/10 pt-3">
                <span dir="ltr">{m.foot[0]}</span>
                <span>{m.foot[1]}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="grid md:grid-cols-2 gap-5 mb-16">
        <div className="bg-[#14101d] border border-white/10 rounded-2xl p-6">
          <h3 className="font-bold text-lg mb-3">غروب الشمس الأزرق الأسطوري</h3>
          <p className="text-gray-400 text-sm mb-4">
            على عكس سماء الأرض التي تحمر عند الغروب، فإن سماء المريخ ذات اللون
            الصدئ تضيء بهالة زرقاء باردة وساحرة عند مغيب الشمس، بسبب تشتت الضوء
            بفعل جزيئات الغبار الدقيقة العالقة في الهواء.
          </p>
          <p className="text-xs font-mono text-amber-400" dir="ltr">
            OPTICAL PHENOMENON: MIE SCATTERING
          </p>
        </div>
        <div className="bg-[#14101d] border border-white/10 rounded-2xl p-6">
          <h3 className="font-bold text-lg mb-3">جاذبية تعادل 38% من الأرض</h3>
          <p className="text-gray-400 text-sm  mb-4">
            تبلغ جاذبية المريخ 3.72 م/ث² فقط، ما يعني أن وزنك هناك سيكون أقل
            من 40% من وزنك على كوكب الأرض. فسيشعر أي رائد فضاء بخفة ملحوظة
            وبقدرة أكبر على القفز.
          </p>
          <p className="text-xs  text-amber-400" dir="ltr">
            SURFACE GRAVITY: 0.376 G (3.72 m/s²)
          </p>
        </div>
      </section>
      <section className="bg-[#14101d] border border-white/10 rounded-2xl p-8 md:p-12 mb-12">
        <p className="text-amber-400 text-xs mb-2">
          الأفق المستقبلي • رحلات أرتميس وما بعدها
        </p>
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          هل سنطأ على رمال المريخ قبل عام 2040؟
        </h2>
        <p className="text-gray-400 text-sm  max-w-3xl">
          يعمل مهندسو الفضاء حول العالم على ابتكار الدروع الإشعاعية ومحطات
          توليد الأكسجين، ودفيئات الزراعة المريخية لتحويل أول استيطان بشري إلى
          واقع ملموس.
        </p>
      </section>
      <footer className="flex flex-col md:flex-row justify-between gap-3 text-xs text-gray-500 font-mono border-t border-white/10 pt-6">
        <span>ONLINE • ASTRA OBSERVATORY v1.0</span>
        <span>مشروع برمجة الويب 1 - كلية علوم الحاسوب - فريق أسترا © 2025</span>
      </footer>
    </div>
  );
}
export default MarsPage;
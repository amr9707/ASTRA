function EarthPage({ onGoMars }) {
  const stats = [
    { title: "المسافة عن الشمس", value: "149.6 مليون كم" },
    { title: "سرعة الدوران", value: "23h 56m" },
    { title: "درجة الحرارة", value: "15°C" },
    { title: "العمر التقريبي", value: "4.5 مليار سنة" },
  ];
  const features = [
    {
      icon: "🌋",
      title: "الأنشطة البركانية",
      description: "تساهم البراكين في تشكيل سطح الأرض وتجديد تضاريسها.",
    },
    {
      icon: "🌍",
      title: "الغلاف الجوي",
      description: "يحمي الغلاف الجوي الأرض ويساعد على استمرار الحياة.",
    },
    {
      icon: "🌊",
      title: "المحيطات والبحار",
      description: "تغطي المياه معظم مساحة سطح كوكب الأرض.",
    },
    {
      icon: "🌱",
      title: "الحياة المستمرة",
      description: "تتميز الأرض بوجود الماء والهواء والظروف المناسبة للحياة.",
    },
  ];
  const facts = [
    {
      number: "01",
      title: "الكوكب الأزرق",
      description: "تبدو الأرض زرقاء من الفضاء بسبب انتشار المياه على سطحها.",
    },
    {
      number: "02",
      title: "أطول الجبال",
      description: "يُعد جبل إيفرست أعلى قمة جبلية فوق مستوى سطح البحر.",
    },
    {
      number: "03",
      title: "عدد السكان",
      description: "يعيش على كوكب الأرض مليارات البشر من مختلف أنحاء العالم.",
    },
  ];
  return (
    <div className="min-h-screen bg-black text-white">
      <section
        id="home"
        className="relative min-h-[480px] flex items-center px-8 md:px-20 py-16 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(to left, black 5%, transparent 100%), url('/art/10.jpg')",
        }}
      >
        <div className="max-w-xl  text-right">
          <p className="text-yellow-400 mb-3">استكشف كوكبنا الأزرق</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            كوكب الأرض
            <span className="text-yellow-400 text-2xl block mt-2">
              موطننا المشترك
            </span>
          </h1>
          <p className="text-gray-300  mb-7">
            الأرض هي الكوكب الثالث من الشمس، وهي موطن ملايين الكائنات الحية،
            وتتميز بوجود الماء والغلاف الجوي والظروف المناسبة لاستمرار الحياة.
          </p>
          <a
            href="#features"
            className=" bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-7 py-3 rounded-lg"
          >
            استكشف كوكب الحياة
          </a>
        </div>
      </section>
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 px-6 md:px-12 py-10">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-gray-900 border border-white/10 rounded-xl p-5 text-center"
          >
            <p className="text-gray-400 text-sm mb-3">{item.title}</p>
            <h3 className="text-yellow-400 text-xl font-bold">{item.value}</h3>
          </div>
        ))}
      </section>
      <section id="features" className="px-6 md:px-12 py-14">
        <div className="text-right mb-10">
          <p className="text-yellow-400  mb-2">اكتشف أسرار كوكبنا</p>
          <h2 className="text-3xl font-bold">لماذا الأرض هي كوكب الحياة؟</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-white/10 rounded-xl p-6 text-right hover:border-yellow-500 "
            >
              <div className="text-3xl mb-5">{item.icon}</div>
              <h3 className="text-lg font-bold text-yellow-400 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="grid md:grid-cols-2 gap-8 items-center px-6 md:px-12 py-14">
        <div className="text-right">
          <p className="text-yellow-400 mb-3">معلومات عن كوكب الأرض</p>
          <h2 className="text-3xl font-bold mb-5">
            المحيطات والقارات والغلاف الحيوي
          </h2>
          <p className="text-gray-300  mb-6">
            تتكون الأرض من قارات ومحيطات واسعة، وتحتوي على أنظمة بيئية متنوعة
            تساعد على استمرار الحياة. كما يحيط بها غلاف جوي يوفر الحماية
            للكائنات الحية.
          </p>
          <div className="space-y-5">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-yellow-400">71%</span>
                <span>المياه والمحيطات</span>
              </div>
              <div className="h-2 bg-gray-700 rounded-full">
                <div className="h-2 w-[71%] bg-blue-500 rounded-full"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-yellow-400">29%</span>
                <span>اليابسة والقارات</span>
              </div>
              <div className="h-2 bg-gray-700 rounded-full">
                <div className="h-2 w-[29%] bg-yellow-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
        <img
          src="/art/10.jpg"
          alt="Planet Earth"
          className="w-full h-[350px] object-cover rounded-2xl"
        />
      </section>
      <section
        id="moon"
        className="grid md:grid-cols-2 gap-10 items-center px-6 md:px-12 py-16 bg-slate-900"
      >
        <img
          src="/art/11.jpg"
          alt="Moon"
          className="w-full h-[300px] object-cover rounded-full max-w-[300px]"
        />
        <div className="text-right">
          <p className="text-yellow-400 mb-3">رفيق الأرض الدائم</p>
          <h2 className="text-3xl font-bold mb-5">القمر: رفيق الأرض الدائم</h2>
          <p className="text-gray-300 ">
            القمر هو القمر الطبيعي الوحيد للأرض يؤثر بجاذبيته على المد والجزر،
            ويساهم في استقرار ميل محور الأرض.
          </p>
        </div>
      </section>
      <section id="facts" className="px-6 md:px-12 py-16">
        <div className="text-right mb-10">
          <p className="text-yellow-400 mb-2">معلومات علمية مميزة</p>
          <h2 className="text-3xl font-bold">حقائق وأرقام قياسية تميز الأرض</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {facts.map((fact) => (
            <div
              key={fact.number}
              className="bg-gray-900 border border-white/10 rounded-xl p-7 text-right"
            >
              <span className="text-4xl text-yellow-500 font-bold">
                {fact.number}
              </span>
              <h3 className="text-xl font-bold my-4">{fact.title}</h3>
              <p className="text-gray-400 leading-7">{fact.description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-6 md:mx-12 my-12 p-8 md:p-12 rounded-2xl bg-slate-800 grid md:grid-cols-2 gap-8 items-center">
        <img
          src="/art/12.jpg"
          alt="Mars"
          className="w-full h-[250px] object-cover rounded-xl"
        />
        <div className="text-right">
          <p className="text-yellow-400 mb-3">هل أنت مستعد للمغامرة؟</p>
          <h2 className="text-3xl font-bold mb-5">
            هل أنت مستعد لمغادرة الأرض نحو كوكب المريخ؟
          </h2>
          <p className="text-gray-300  mb-6">
            اكتشف عالماً جديداً وتعرف على أسرار الكوكب الأحمر.
          </p>
          <button
            onClick={onGoMars}
            className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold "
          >
            استكشف كوكب المريخ
          </button>
        </div>
      </section>
    </div>
  );
}
export default EarthPage;

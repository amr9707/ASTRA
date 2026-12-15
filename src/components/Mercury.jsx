function MercuryPage({ onGoNext }) {
  const stats = [
    { title: "المسافة عن الشمس", value: "٥٧٫٩ مليون كم" },
    { title: "طول السنة", value: "٨٨ يومًا" },
    { title: "القطر", value: "٤٬٨٧٩ كم" },
    { title: "درجة الحرارة", value: "173- إلى 427°C" },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <section
        className="relative min-h-[480px] flex items-center px-8 md:px-20 py-16 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(to left, black 5%, transparent 100%), url('/planets/mercury.webp')",
        }}
      >
        <div className="max-w-xl text-right">
          <p className="text-yellow-400 mb-3">الأقرب إلى الشمس</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            كوكب عطارد
            <span className="text-yellow-400 text-2xl block mt-2">
              أصغر كواكب المجموعة الشمسية
            </span>
          </h1>
          <p className="text-gray-300 mb-7">
            أقرب كوكب إلى الشمس، وأصغر كواكب المجموعة. سطحه صخري ومليء
            بالفوهات، ويشبه سطح القمر.
          </p>
          <a
            href="#story"
            className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-7 py-3 rounded-lg"
          >
            اكتشف عطارد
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

      <section
        id="story"
        className="grid md:grid-cols-2 gap-8 items-center px-6 md:px-12 py-14"
      >
        <div className="text-right">
          <p className="text-yellow-400 mb-3">عن الكوكب</p>
          <h2 className="text-3xl font-bold mb-5">قصة عطارد</h2>
          <p className="text-gray-300 mb-6 leading-7">
            سطح عطارد صخري ومليء بالفوهات، ويشبه سطح القمر. ليس له غلاف جوي
            سميك يحفظ الحرارة، فتختلف الحرارة كثيرًا بين النهار والليل. من
            الداخل، لبّه الحديدي كبير جدًا مقارنة بحجم الكوكب، ويشكّل نحو
            ٨٥٪ من نصف قطره، بينما القشرة والوشاح فوقه رقيقان نسبيًا.
          </p>
          <div className="bg-gray-900 border border-white/10 rounded-xl p-5">
            <p className="text-yellow-400 font-bold mb-2">هل تعلم؟</p>
            <p className="text-gray-300">
              اليوم الشمسي على عطارد، أي المدة بين شروقين، أطول من سنته.
            </p>
          </div>
        </div>
        <img
          src="/planets/mercury.webp"
          alt="كوكب عطارد"
          className="w-full h-[320px] object-cover rounded-2xl"
        />
      </section>

      {onGoNext && (
        <section className="px-6 md:px-12 pb-16 text-right">
          <button
            onClick={onGoNext}
            className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold"
          >
            اكتشف كوكب الزهرة
          </button>
        </section>
      )}
    </div>
  );
}

export default MercuryPage;

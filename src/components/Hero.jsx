import PlanetArt from './PlanetArt.jsx';

const BIGGEST_SIZE = 190;

// account اختياري هون بس مُستقبَل (مش مستخدم بالعرض): Hero بفرع main شكلها
// مختلف كليًا (كاروسيل/slideshow)، فمش منطقي ننسخ شكلها هون — بس منخلي
// المكوّن ما يطيح لو حد مرّرلها account بالغلط.
function Hero({ planets, account }) {
  // أكبر كوكب بالقائمة بياخد أكبر حجم، والباقي بالنسبة الحقيقية
  const biggest = Math.max(...planets.map((planet) => planet.diameterKm), 1);

  return (
    <section
      className="w-[min(100%-40px,1040px)] mx-auto grid grid-cols-[1.1fr_1fr] items-center gap-14 pt-18 pb-18 max-md:grid-cols-1 max-md:gap-8 max-md:pt-12 max-md:pb-10"
      id="home"
    >
      <div>
        <p className="mb-2 text-gold font-semibold text-[15px]">مقدمة</p>
        <h1 className="mb-[18px] text-[56px] font-bold leading-[1.25] max-md:text-[42px]">المجموعة الشمسية</h1>
        <p className="max-w-[460px] mb-7 text-muted text-[19px]">
          كل كوكب بعيد عنا، بس ممكن نتعرّف عليه: حجمه، حرارته، كم يوم بياخد
          يدور حول الشمس. بدأنا بأقرب كوكبين، وبنضيف الباقي أول بأول.
        </p>
        <div className="flex gap-3 flex-wrap">
          <a
            className="inline-block px-6 py-[10px] rounded-lg border border-gold bg-gold text-[#1c1608] font-semibold hover:bg-gold-hover"
            href="#planets"
          >
            تعرّف على الكواكب
          </a>
          <a
            className="inline-block px-6 py-[10px] rounded-lg border border-line bg-transparent text-ink font-semibold hover:bg-panel hover:border-muted"
            href="#compare"
          >
            قارن بينها
          </a>
        </div>
      </div>

      <figure className="m-0 pt-9 px-8 pb-6 border border-line rounded-[20px] bg-[radial-gradient(circle_at_50%_40%,#222938,#161a24)]">
        <div className="flex flex-wrap items-end justify-center gap-6 min-h-[190px]">
          {planets.map((planet) => (
            <PlanetArt
              key={planet.id}
              id={planet.id}
              color={planet.color}
              image={planet.image}
              size={Math.max(14, Math.round((planet.diameterKm / biggest) * BIGGEST_SIZE))}
            />
          ))}
        </div>
        <figcaption className="mt-6 pt-[14px] border-t border-line text-muted text-sm leading-[1.7]">
          أحجام الكواكب بنسبتها الحقيقية، بالترتيب من الأقرب إلى الشمس.
        </figcaption>
      </figure>
    </section>
  );
}

export default Hero;

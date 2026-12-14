import { Link } from "react-router-dom";
import { useState } from "react";
const slides = [
  [
    "saturn",
    "زحل",
    "ملك الحلقات",
    "استكشف حلقات زحل الجليدية، وتعرّف على أقماره الغامضة وأسرار رحلة مسبار كاسيني.",
    0,
  ],
  [
    "uranus",
    "أورانوس",
    "العملاق الجليدي",
    "اكتشف عالمًا فيروزيًا يدور على جانبه، وتعرّف على فصوله الطويلة وحلقاته الخافتة.",
    4,
  ],
  [
    "neptune",
    "نبتون",
    "مملكة الرياح",
    "انطلق إلى أبعد الكواكب عن الشمس واستكشف عواصفه الهائلة وقمره الجليدي تريتون.",
    7,
  ],
];
export default function Hero() {
  const [index, select] = useState(0);
  const [id, name, subtitle, description, image] = slides[index];
  return (
    <section className="hero relative overflow-hidden border-b border-line">
      <div
        className="sky absolute"
        style={{ backgroundImage: "url(/art/" + image + ".jpg)" }}
      />
      <div className="wrap relative grid content-center min-h-[455px] py-12 max-md:pt-64">
        <div className="text-gold flex gap-3 items-center text-sm font-bold">
          <span className="h-px w-9 bg-gold" />
          وجهة الاستكشاف
        </div>
        <h1 className="text-[clamp(38px,4.4vw,72px)] font-extrabold leading-snug mt-3">
          {name} <span className="text-gold">· {subtitle}</span>
        </h1>
        <p className="text-[#ccc6d4] text-lg max-w-[465px] my-5 md:w-[45%]">
          {description}
        </p>
        <div className="flex items-center gap-3 text-base">
          <Link
            className="goldButton flex items-center gap-3"
            to={"/planet/" + id}
          >
            استكشف الكوكب{" "}
            <span className="material-symbols-outlined">arrow_back</span>
          </Link>
          <a
            href="#compare"
            className="flex items-center gap-2 border border-white/20 px-4 py-3 rounded-xl hover:bg-white/10"
          >
            <span className="material-symbols-outlined">compare_arrows</span>
            قارن الكواكب
          </a>
        </div>
        <div className="flex items-center gap-2 mt-8">
          {slides.map((s, i) => (
            <button
              key={s[0]}
              aria-label={s[1]}
              aria-pressed={index === i}
              onClick={() => select(i)}
              className="py-2"
            >
              <span
                className={
                  "block rounded-full h-1.5 " +
                  (index === i ? "bg-gold w-9" : "bg-white/30 w-2")
                }
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

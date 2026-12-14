import { GALLERY } from "../../data/milkyWay.jsx";

function GalleryCard({ item }) {
  return (
    <article className="gallery-card rounded-xl overflow-hidden bg-space-card border border-white/5 flex flex-col">
      <div className="relative h-[230px] overflow-hidden">
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <span
          className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/60 font-mono text-[11px] font-bold text-[#f0c070]"
          dir="ltr"
        >
          {item.catalog}
        </span>
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#171a24] to-transparent" />
      </div>
      <div className="px-5 pt-3 pb-5 flex flex-col flex-1">
        <h3 className="text-[18px] font-bold">
          {item.title} <span dir="ltr">{item.titleEn}</span>
        </h3>
        <p className="mt-2 text-[13px] leading-[1.9] text-white/65">
          {item.text}
        </p>
        <div className="mt-auto pt-4 flex items-center justify-between text-[12px]">
          <span className="text-white/55">نوع: {item.type}</span>
          <span className="text-white/55">
            مسافة:{" "}
            <span className="font-mono font-bold text-gold" dir="ltr">
              {item.distance}
            </span>
          </span>
        </div>
      </div>
    </article>
  );
}

export default function Gallery() {
  return (
    <section className="mt-14 md:mt-24">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1e1d2a] border border-white/5 text-[12px] text-[#e3b46b]">
        <svg
          className="w-3.5 h-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="m3 16 5-5 5 5 3-3 5 5" />
        </svg>
        معرض الفضاء السحيق
      </span>
      <div className="mt-3 flex flex-col xl:flex-row xl:items-end justify-between gap-3">
        <div>
          <h2 className="text-[28px] md:text-[40px] xl:text-[44px] font-extrabold leading-tight">
            معرض صور الفضاء والمجرات والغمامات السديمية
          </h2>
          <p className="mt-2 text-[14px] md:text-[15px] text-white/70">
            روائع تشهد على دورة حياة النجوم داخل مجرتنا وخارجها التقطتها
            تلسكوبات هابل وجيمس ويب
          </p>
        </div>
        <span
          className="font-mono text-[12px] tracking-wider text-white/45"
          dir="ltr"
        >
          ASTRA_ARCHIVE // {GALLERY.length} HIGH-DEF EXHIBITS
        </span>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {GALLERY.map((item) => (
          <GalleryCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

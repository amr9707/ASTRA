import { useState } from "react";
import { FAQ, QUICK_LINKS } from "../../data/about.jsx";
import { ChevronDownIcon } from "../Icons.jsx";

function NonProfitNotice() {
  return (
    <div className="glass rounded-2xl border border-white/5 px-5 md:px-8 py-7">
      <h3 className="flex items-center gap-2.5 text-[20px] font-extrabold">
        <svg
          className="w-5 h-5 text-gold"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
        إقرار المشروع غير الربحي
      </h3>
      <p className="mt-3 text-[13px] leading-[2] text-white/65">
        منصة "أسترا" هي نتاج تعليمي أكاديمي غير ربحي أُنشئت بهدف التطبيق العملي
        لمقرر برمجة الويب 1. جميع الصور والبيانات الفلكية مستقاة من مصادر مفتوحة
        ووكالات فضاء عالمية وتُعرض حصراً لأغراض تعليمية واستكشافية.
      </p>
      <p
        className="mt-5 font-mono text-[11px] text-white/45 text-right"
        dir="ltr"
      >
        <span className="font-bold text-cyan-300">ACADEMIC OPEN USE</span>{" "}
        &nbsp;•&nbsp; LICENSED: CC-BY-NC 4.0
      </p>
    </div>
  );
}

function QuickLinks() {
  return (
    <div className="glass rounded-2xl border border-white/5 px-5 md:px-8 py-7">
      <h3 className="text-[20px] font-extrabold">الروابط السريعة للكلية</h3>
      <div className="mt-5 space-y-3">
        {QUICK_LINKS.map((link) => (
          <a
            key={link.title}
            href="#"
            className={`flex items-center gap-3 rounded-xl bg-[#1a1d29] border border-white/5 px-4 py-3.5 transition ${link.hover}`}
          >
            {link.icon}
            <span>
              <span className="block text-[16px] font-bold">{link.title}</span>
              <span className="block text-[12px] text-white/55">
                {link.subtitle}
              </span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

/** Accordion: only one answer is open at a time. */
function FaqList() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="glass rounded-2xl border border-white/5 px-5 md:px-8 py-7">
      <h3 className="flex items-center justify-between gap-2.5 text-[20px] font-extrabold">
        أسئلة شائعة
        <svg
          className="w-6 h-6 text-cyan-300"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17v.5" />
        </svg>
      </h3>
      <div className="mt-5 space-y-3">
        {FAQ.map((item, i) => {
          const open = openIndex === i;
          return (
            <div
              key={item.q}
              className="rounded-xl bg-[#1a1d29] border border-white/5 px-4 py-3.5"
            >
              <button
                type="button"
                id={`faq-q-${i}`}
                aria-expanded={open}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpenIndex(open ? -1 : i)}
                className="w-full flex items-center justify-between gap-3 text-right text-[15px] font-bold"
              >
                {item.q}
                <ChevronDownIcon
                  className={`w-3 h-3 shrink-0 text-white/60 transition-transform ${open ? "rotate-180" : ""}`}
                />
              </button>
              {open && (
                <p
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className="mt-2.5 text-[13px] leading-[1.9] text-white/60"
                >
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AboutSidebar() {
  return (
    <aside className="space-y-6">
      <NonProfitNotice />
      <QuickLinks />
      <FaqList />
    </aside>
  );
}

import { BLACK_HOLE_FACTS } from "../../data/milkyWay.jsx";

export function BlackHoleVisual() {
  return (
    <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0b0d14]">
      <div className="px-5 py-3 bg-gradient-to-b from-[#1a1f27] to-[#12161c] border-b border-white/5 text-[14px] font-bold text-white/85">
        مجرة درب التبانة
      </div>
      <div className="relative h-[300px] md:h-[360px] bh-wrap stars overflow-hidden">
        {/* Decorative CSS drawing */}
        <div aria-hidden="true">
          {/* jets */}
          <div className="absolute left-1/2 top-0 h-full w-6 -translate-x-1/2 bh-jet rotate-[20deg]" />
          {/* back disk */}
          <div className="absolute left-1/2 top-1/2 w-[430px] h-[92px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bh-disk -rotate-[8deg]" />
          {/* photon ring */}
          <div className="absolute left-1/2 top-1/2 w-[176px] h-[176px] -translate-x-1/2 -translate-y-1/2 rounded-full bh-ring" />
          {/* event horizon */}
          <div className="absolute left-1/2 top-1/2 w-[150px] h-[150px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black shadow-[0_0_30px_10px_rgba(0,0,0,.9)]" />
          {/* front disk lip */}
          <div className="absolute left-1/2 top-[56%] w-[380px] h-[34px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bh-disk -rotate-[8deg] opacity-90" />
        </div>

        <div className="absolute inset-x-4 bottom-4 rounded-lg bg-[#121722]/90 border border-white/10 px-4 py-3 flex items-center justify-between gap-3">
          <div>
            <div className="text-[12px] font-bold text-[#e3b46b]">
              تلسكوب أفق الحدث <span dir="ltr">(EHT)</span>
            </div>
            <div className="mt-0.5 text-[13px] font-bold text-white/90">
              أول رصد تصويري مباشر: مايو 2022
            </div>
          </div>
          <span
            className="shrink-0 px-2.5 py-1 rounded-md bg-[#3a2a12] font-mono text-[11px] font-bold text-[#f0c070]"
            dir="ltr"
          >
            M = 4.15 × 10⁶ M☉
          </span>
        </div>
      </div>
    </div>
  );
}

export default function BlackHole() {
  return (
    <section className="mt-14 md:mt-24 rounded-2xl bg-space-card border border-white/5 px-5 md:px-10 xl:px-16 py-10 md:py-14">
      <div className="grid grid-cols-1 xl:grid-cols-[1.35fr_1fr] gap-10 xl:gap-14 items-center">
        <div>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#3a1418] border border-[#7a2a2a]/50 text-[12px] font-bold text-[#f0b0a0]">
            <span className="text-[14px] leading-none">&infin;</span>
            الوحش الكوني القابع في المركز
          </span>
          <h2 className="mt-4 text-[28px] md:text-[40px] xl:text-[44px] font-extrabold leading-[1.35]">
            القلب الأسود للمجرة: الرامي أ*
            <span
              className="block font-mono text-[24px] md:text-[34px] xl:text-[38px] text-[#e8b45a] text-right"
              dir="ltr"
            >
              (Sagittarius A*)
            </span>
          </h2>
          <p className="mt-5 text-[15px] md:text-[16px] leading-[1.95] text-white/75">
            في النقطة المركزية التي تحوم حولها مليارات النجوم والغازات، يقبع
            عملاق جاذبي هائل: الثقب الأسود فائق الكتلة{" "}
            <span className="text-gold font-bold">Sagittarius A*</span>. إنه
            المرساة الثقالية التي تُمسك بمفاصل درب التبانة وتمنحها حركتها
            الدورانية المهيبة.
          </p>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BLACK_HOLE_FACTS.map((fact) => (
              <div
                key={fact.title}
                className="rounded-xl bg-space-panel px-5 py-5"
              >
                <div className="flex items-center gap-2 text-[15px] font-bold text-[#e3b46b]">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    {fact.icon}
                  </svg>
                  {fact.title}
                </div>
                <div className="mt-2 text-[26px] md:text-[30px] font-extrabold">
                  {fact.value}
                </div>
                <p className="mt-1 text-[12px] leading-[1.9] text-white/65">
                  {fact.text}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-[14px] leading-[1.95] text-white/65">
            على الرغم من قواه الكاسحة، فإن الرامي أ* هادئ نسبياً في الوقت الراهن
            مقارنة بمراكز المجرات النشطة (الكوازارات)، حيث يبتلع كميات ضئيلة من
            المادة المحيطة ولا ينتج إشعاعات نفاثة تدمر المنظومات الكوكبية في
            الضواحي المجرية.
          </p>
        </div>

        <BlackHoleVisual />
      </div>
    </section>
  );
}

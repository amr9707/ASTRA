export default function Uranus() {
  return (
    <main className="stitch stars">
      <div className="flex flex-col w-full">
        <section className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin pt-space-md pb-space-lg">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md pb-space-md border-b border-outline-variant/30">
            <div className="flex flex-wrap items-center gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
              <a
                className="hover:text-primary transition-colors flex items-center gap-1"
                data-path="al-raisiya"
                href="/"
              >
                <span className="material-symbols-outlined text-sm">home</span>
                الرئيسية
              </a>
              <span className="text-outline">/</span>
              <span className="hover:text-primary transition-colors cursor-pointer">
                الكواكب
              </span>
              <span className="text-outline">/</span>
              <span className="text-primary-fixed font-title-md text-title-md flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-fixed-dim inline-block animate-pulse"></span>
                أورانوس (Uranus)
              </span>
            </div>

            <div className="flex items-center gap-space-sm font-label-data text-label-data">
              <a
                className="flex items-center gap-1.5 px-space-md py-space-xs rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant hover:text-primary transition-all shadow-sm"
                data-path="kawkab-zuhal"
                href="/planet/saturn"
              >
                <span className="material-symbols-outlined text-base">
                  arrow_forward
                </span>
                <span className="">السابق: زحل</span>
              </a>
              <a
                className="hidden sm:flex items-center gap-1 px-space-md py-space-xs rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-all"
                data-path="al-raisiya"
                href="/"
              >
                <span className="material-symbols-outlined text-sm">
                  grid_view
                </span>
                <span className="">المجموعة الشمسية</span>
              </a>
              <a
                className="flex items-center gap-1.5 px-space-md py-space-xs rounded-full bg-primary-container text-on-primary-container hover:brightness-110 transition-all shadow-md"
                data-path="kawkab-neptune"
                href="/planet/neptune"
              >
                <span className="">التالي: نبتون</span>
                <span className="material-symbols-outlined text-base">
                  arrow_back
                </span>
              </a>
            </div>
          </div>
        </section>

        <section className="relative w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin pb-space-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            <div className="lg:col-span-6 flex flex-col gap-space-md z-10">
              <div className="inline-flex items-center gap-2 self-start px-space-md py-space-xs rounded-full bg-primary/10 border border-primary/20 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-primary-fixed-dim animate-ping"></span>
                <span className="font-label-data text-label-data text-primary">
                  الكوكب السابع • العملاق الجليدي الزمردي • الكوكب الذي يدور على
                  جنبه
                </span>
              </div>
              <h1 className="font-display-hero text-display-hero text-primary tracking-tight leading-tight">
                كوكب أورانوس
                <span className="block font-headline-md text-headline-md text-on-surface-variant font-normal mt-1">
                  Uranus • الكوكب المتدحرج في الفضاء الشاسع
                </span>
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
                عالم غامض يسبح في أقاصي المنظومة الشمسية ببرودة قاسية ودرجات
                حرارة هي الأدنى بين كل الكواكب. يتميز بغلاف جوي حالم بلون
                الفيروز وميل محوري شاذ يجعله يطوف حول الشمس متدحرجا على جنبه في
                دوران أسطوري لا شبيه له.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-space-sm pt-space-sm">
                <div className="bg-surface-container/70 backdrop-blur-xl p-space-md rounded-xl shadow-sm flex flex-col gap-1">
                  <span className="font-code-telemetry text-code-telemetry text-primary-fixed-dim">
                    INCLINATION
                  </span>
                  <span className="font-headline-sm text-headline-sm text-primary font-bold">
                    97.77°
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    ميل محوري قياسي
                  </span>
                </div>
                <div className="bg-surface-container/70 backdrop-blur-xl p-space-md rounded-xl shadow-sm flex flex-col gap-1">
                  <span className="font-code-telemetry text-code-telemetry text-secondary-fixed">
                    TEMP (MIN)
                  </span>
                  <span className="font-headline-sm text-headline-sm text-secondary font-bold">
                    -224°C
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    أبرد بقعة شمسية
                  </span>
                </div>
                <div className="col-span-2 sm:col-span-1 bg-surface-container/70 backdrop-blur-xl p-space-md rounded-xl shadow-sm flex flex-col gap-1">
                  <span className="font-code-telemetry text-code-telemetry text-tertiary-fixed-dim">
                    ORBITAL TIME
                  </span>
                  <span className="font-headline-sm text-headline-sm text-tertiary font-bold">
                    84 سنة
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    دورة شمسية كاملة
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
                <a
                  className="px-space-lg py-space-sm rounded-lg bg-primary-container text-on-primary-container font-headline-sm text-title-md hover:shadow-[0_0_24px_rgba(0,240,255,0.4)] transition-all flex items-center gap-2"
                  href="#axial-tilt"
                >
                  <span className="">استكشاف لغز الميل المحوري</span>
                  <span className="material-symbols-outlined text-lg">
                    explore
                  </span>
                </a>
                <a
                  className="px-space-lg py-space-sm rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-title-md text-title-md transition-colors flex items-center gap-2"
                  href="#ice-giant-nature"
                >
                  <span className="">التركيب والطبقات الجليدية</span>
                  <span className="material-symbols-outlined text-lg">
                    layers
                  </span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative flex justify-center items-center py-space-xl">
              <div className="absolute w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-primary-fixed-dim/15 blur-[90px] pointer-events-none"></div>
              <div className="absolute w-64 h-64 rounded-full bg-primary/10 blur-[130px] pointer-events-none"></div>

              <div className="relative w-full max-w-[480px] aspect-square flex items-center justify-center">
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none opacity-40 animate-pulse"
                  fill="none"
                  viewBox="0 0 500 500"
                >
                  <ellipse
                    cx="250"
                    cy="250"
                    rx="220"
                    ry="50"
                    stroke="rgba(219, 252, 255, 0.35)"
                    strokeDasharray="8 6"
                    strokeWidth="1.5"
                    transform="rotate(82 250 250)"
                  ></ellipse>
                  <ellipse
                    cx="250"
                    cy="250"
                    rx="240"
                    ry="42"
                    stroke="rgba(125, 244, 255, 0.2)"
                    strokeWidth="1"
                    transform="rotate(82 250 250)"
                  ></ellipse>
                  <ellipse
                    cx="250"
                    cy="250"
                    rx="190"
                    ry="32"
                    stroke="rgba(0, 219, 233, 0.4)"
                    strokeWidth="2"
                    transform="rotate(82 250 250)"
                  ></ellipse>
                </svg>

                <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-[0_0_80px_rgba(0,219,233,0.35)] z-10 ring-1 ring-primary/20">
                  <img
                    className="w-full h-full object-cover transform scale-105"
                    aria-label="Photorealistic high-resolution rendering of the ice giant planet Uranus suspended in deep obsidian space. Smooth, immaculate pale cyan and turquoise atmospheric haze, subtle banded clouds in mint and aquamarine tones, soft serene planetary limb glow, pristine vertical dust rings subtly cutting through the frame, cinematic scientific astrophotography aesthetics."
                    src="/art/4.jpg"
                  />
                </div>

                <div className="absolute -top-4 -bottom-4 w-px bg-gradient-to-b from-transparent via-primary-fixed to-transparent opacity-60 pointer-events-none transform rotate-[8deg]">
                  <span className="absolute top-0 -left-6 font-code-telemetry text-[11px] text-primary-fixed bg-surface-container-lowest/80 px-1 py-0.5 rounded">
                    القطب الشمالي (98°)
                  </span>
                </div>

                <div className="absolute bottom-6 right-2 sm:right-6 z-20 bg-surface-container-high/90 backdrop-blur-xl px-space-md py-space-xs rounded-xl shadow-lg border-r-2 border-primary-fixed flex items-center gap-space-sm">
                  <span className="material-symbols-outlined text-primary-fixed text-lg">
                    rotate_right
                  </span>
                  <div className="flex flex-col">
                    <span className="font-code-telemetry text-code-telemetry text-on-surface">
                      RETROGRADE ROTATION
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      دوران تراجعي من الشرق للغرب
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-space-xl grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-space-md">
            <div className="bg-surface-container/60 backdrop-blur-lg p-space-md rounded-xl hover:bg-surface-container/90 transition-all flex flex-col justify-between">
              <div className="flex items-center justify-between text-on-surface-variant mb-space-xs">
                <span className="font-label-data text-label-data">
                  المسافة من الشمس
                </span>
                <span className="material-symbols-outlined text-base text-primary-fixed-dim">
                  wb_sunny
                </span>
              </div>
              <div>
                <div className="font-headline-sm text-headline-sm text-primary font-bold">
                  2.87 مليار كم
                </div>
                <div className="font-code-telemetry text-code-telemetry text-outline">
                  19.2 AU (وحدة فلكية)
                </div>
              </div>
            </div>

            <div className="bg-surface-container/60 backdrop-blur-lg p-space-md rounded-xl hover:bg-surface-container/90 transition-all flex flex-col justify-between">
              <div className="flex items-center justify-between text-on-surface-variant mb-space-xs">
                <span className="font-label-data text-label-data">
                  القطر الاستوائي
                </span>
                <span className="material-symbols-outlined text-base text-primary-fixed-dim">
                  straighten
                </span>
              </div>
              <div>
                <div className="font-headline-sm text-headline-sm text-primary font-bold">
                  50,724 كم
                </div>
                <div className="font-code-telemetry text-code-telemetry text-outline">
                  4 أضعاف قطر كوكب الأرض
                </div>
              </div>
            </div>

            <div className="bg-surface-container/60 backdrop-blur-lg p-space-md rounded-xl hover:bg-surface-container/90 transition-all flex flex-col justify-between">
              <div className="flex items-center justify-between text-on-surface-variant mb-space-xs">
                <span className="font-label-data text-label-data">
                  متوسط الحرارة
                </span>
                <span className="material-symbols-outlined text-base text-secondary">
                  ac_unit
                </span>
              </div>
              <div>
                <div className="font-headline-sm text-headline-sm text-secondary font-bold">
                  -195° مئوية
                </div>
                <div className="font-code-telemetry text-code-telemetry text-outline">
                  أدنى تسجيل: -224°C
                </div>
              </div>
            </div>

            <div className="bg-surface-container/60 backdrop-blur-lg p-space-md rounded-xl hover:bg-surface-container/90 transition-all flex flex-col justify-between">
              <div className="flex items-center justify-between text-on-surface-variant mb-space-xs">
                <span className="font-label-data text-label-data">
                  طول اليوم (الدورة)
                </span>
                <span className="material-symbols-outlined text-base text-primary-fixed-dim">
                  schedule
                </span>
              </div>
              <div>
                <div className="font-headline-sm text-headline-sm text-primary font-bold">
                  17 س و 14 د
                </div>
                <div className="font-code-telemetry text-code-telemetry text-outline">
                  دوران فائق السرعة
                </div>
              </div>
            </div>

            <div className="bg-surface-container/60 backdrop-blur-lg p-space-md rounded-xl hover:bg-surface-container/90 transition-all flex flex-col justify-between">
              <div className="flex items-center justify-between text-on-surface-variant mb-space-xs">
                <span className="font-label-data text-label-data">
                  طول السنة المدارية
                </span>
                <span className="material-symbols-outlined text-base text-primary-fixed-dim">
                  history
                </span>
              </div>
              <div>
                <div className="font-headline-sm text-headline-sm text-primary font-bold">
                  84 سنة
                </div>
                <div className="font-code-telemetry text-code-telemetry text-outline">
                  سنة أرضية لكل دورة
                </div>
              </div>
            </div>

            <div className="bg-surface-container/60 backdrop-blur-lg p-space-md rounded-xl hover:bg-surface-container/90 transition-all flex flex-col justify-between">
              <div className="flex items-center justify-between text-on-surface-variant mb-space-xs">
                <span className="font-label-data text-label-data">
                  الأقمار المعروفة
                </span>
                <span className="material-symbols-outlined text-base text-tertiary-fixed-dim">
                  brightness_3
                </span>
              </div>
              <div>
                <div className="font-headline-sm text-headline-sm text-tertiary font-bold">
                  28 قمراً
                </div>
                <div className="font-code-telemetry text-code-telemetry text-outline">
                  عائلة أدبية متكاملة
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin py-space-2xl"
          id="axial-tilt"
        >
          <div className="bg-surface-container-low/90 backdrop-blur-2xl rounded-2xl p-space-lg md:p-space-2xl shadow-xl relative overflow-hidden">
            <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-secondary-container/10 blur-[120px] pointer-events-none"></div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
              <div className="lg:col-span-7 flex flex-col gap-space-md">
                <div className="inline-flex items-center gap-space-xs self-start px-space-md py-space-xs rounded-full bg-secondary/10 text-secondary font-label-data text-label-data">
                  <span className="material-symbols-outlined text-sm">
                    screen_rotation
                  </span>
                  <span className="">الظاهرة الفلكية الأغرب في الكون</span>
                </div>
                <h2
                  id="rings"
                  className="font-headline-lg text-headline-lg text-on-surface tracking-tight"
                >
                  الميل المحوري الفريد (98 درجة): الكوكب الذي يتدحرج على جنبه
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  بينما تدور معظم كواكب المجموعة الشمسية عمودياً تقريباً بالنسبة
                  لمستواها المداري كأقراص الغزل، يميل أورانوس بزاوية شاذة تصل
                  إلى <strong className="text-primary-fixed">97.77 درجة</strong>
                  . هذا الميل الاستثنائي يجعله يتدحرج حرفياً كالبرميل الضخم على
                  مساره المداري الشاسع.
                </p>

                <div className="space-y-space-md mt-space-xs">
                  <div className="flex items-start gap-space-md p-space-md rounded-xl bg-surface-container/70 shadow-sm">
                    <div className="p-space-sm rounded-lg bg-secondary/10 text-secondary shrink-0">
                      <span className="material-symbols-outlined">
                        crisis_alert
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-title-md text-title-md text-on-surface">
                        اصطدام كوني بدائي عملاق
                      </span>
                      <span className="font-body-md text-body-md text-on-surface-variant">
                        تجمع النماذج الفيزيائية الفلكية على أن جرماً صخرياً ضخماً
                        بحجم كوكب الأرض على الأقل قد اصطدم بأورانوس خلال المراحل
                        الأولى لولادة النظام الشمسي، مما قلبه رأساً على عقب وغيّر
                        مسار دورانه إلى الأبد.
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-space-md p-space-md rounded-xl bg-surface-container/70 shadow-sm">
                    <div className="p-space-sm rounded-lg bg-primary/10 text-primary-fixed-dim shrink-0">
                      <span className="material-symbols-outlined">
                        timelapse
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-title-md text-title-md text-on-surface">
                        فصول فلكية قاسية وتطرف ضوئي مذهل
                      </span>
                      <span className="font-body-md text-body-md text-on-surface-variant">
                        بسبب هذا الميل، يواجه كل قطب من قطبي الكوكب الشمس بشكل
                        مباشر لنصف مداره المداري. يترتب على ذلك أن يعيش القطب
                        الشمالي{" "}
                        <strong className="text-on-surface">
                          42 عاماً أرضياً متواصلاً من ضوء النهار الدائم
                        </strong>
                        ، يعقبها{" "}
                        <strong className="text-on-surface">
                          42 عاماً من الظلام الدامس والجليد
                        </strong>
                        ، مما يصنع أغرب أنماط الطقس الفضائي.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col items-center justify-center p-space-md rounded-xl bg-surface-container-high/60 backdrop-blur-md">
                <div className="w-full flex justify-between items-center mb-space-md text-outline font-code-telemetry text-code-telemetry">
                  <span className="">AXIAL_TILT_TELEMETRY</span>
                  <span className="text-secondary-fixed">
                    97.8° INCLINATION
                  </span>
                </div>

                <div className="relative w-full max-w-[320px] aspect-square flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 300 300">
                    <line
                      stroke="rgba(132, 148, 149, 0.4)"
                      strokeDasharray="4 4"
                      strokeWidth="2"
                      x1="20"
                      x2="280"
                      y1="150"
                      y2="150"
                    ></line>
                    <text
                      fill="#849495"
                      fontFamily="JetBrains Mono"
                      fontSize="10"
                      x="240"
                      y="140"
                    >
                      ORBIT PLANE
                    </text>

                    <line
                      stroke="rgba(125, 244, 255, 0.25)"
                      strokeWidth="1.5"
                      x1="150"
                      x2="150"
                      y1="30"
                      y2="270"
                    ></line>
                    <line
                      stroke="rgba(125, 244, 255, 0.5)"
                      strokeDasharray="3 3"
                      strokeWidth="2"
                      x1="120"
                      x2="180"
                      y1="35"
                      y2="265"
                    ></line>
                    <text
                      fill="#7df4ff"
                      fontFamily="Cairo"
                      fontSize="11"
                      x="60"
                      y="50"
                    >
                      الأرض (23.5°)
                    </text>

                    <line
                      stroke="#ffb95f"
                      strokeWidth="3"
                      x1="30"
                      x2="270"
                      y1="170"
                      y2="130"
                    ></line>
                    <circle cx="270" cy="130" fill="#ffb95f" r="5"></circle>
                    <text
                      fill="#ffb95f"
                      fontFamily="Cairo"
                      fontSize="12"
                      fontWeight="bold"
                      x="180"
                      y="115"
                    >
                      محور أورانوس (98°)
                    </text>

                    <circle
                      cx="150"
                      cy="150"
                      fill="#0e131f"
                      r="48"
                      stroke="#00dbe9"
                      strokeWidth="2"
                    ></circle>

                    <circle
                      cx="150"
                      cy="150"
                      fill="url(#uranusGrad)"
                      r="44"
                    ></circle>
                    <defs>
                      <linearGradient
                        id="uranusGrad"
                        x1="0%"
                        x2="100%"
                        y1="0%"
                        y2="100%"
                      >
                        <stop
                          offset="0%"
                          stopColor="#dbfcff"
                          stopOpacity="0.8"
                        ></stop>
                        <stop
                          offset="50%"
                          stopColor="#00dbe9"
                          stopOpacity="0.6"
                        ></stop>
                        <stop
                          offset="100%"
                          stopColor="#004f54"
                          stopOpacity="0.9"
                        ></stop>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <div className="w-full mt-space-md p-space-sm rounded-lg bg-surface-container-lowest/80 text-center font-body-sm text-body-sm text-on-surface-variant">
                  مقارنة بمحور دوران الأرض (23.5 درجة)، يُعد دوران أورانوس معكوساً
                  شبه كامل ويتحرك بمسار تراجعي نادر.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin py-space-xl"
          id="ice-giant-nature"
        >
          <div className="flex flex-col gap-space-md mb-space-xl">
            <div className="inline-flex items-center gap-2 self-start px-space-md py-space-xs rounded-full bg-primary/10 text-primary-fixed-dim font-label-data text-label-data">
              <span className="material-symbols-outlined text-sm">science</span>
              <span className="">الفيزياء الكيميائية والطبقات الداخلية</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
              طبيعة العملاق الجليدي وسر لونه الفيروزي الآسر
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">
              على عكس المشتري وزحل اللذين يتشكلان أساساً من الهيدروجين والهيليوم،
              يُصنف أورانوس مع جاره نبتون كـ{" "}
              <strong className="text-primary-fixed">
                «عملاق جليدي» (Ice Giant)
              </strong>
              ، حيث تشكل المركبات الجليدية المضغوطة والأمونيا الكتلة الأكبر من
              مادته الداخلية.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-space-lg">
            <div className="md:col-span-7 bg-surface-container/70 backdrop-blur-xl rounded-2xl p-space-lg flex flex-col justify-between shadow-lg relative overflow-hidden">
              <div className="flex flex-col gap-space-sm z-10">
                <div className="flex items-center justify-between">
                  <span className="font-title-md text-title-md text-primary-fixed font-bold">
                    لماذا يبدو أورانوس باللون الأزرق المخضر؟
                  </span>
                  <span className="font-code-telemetry text-code-telemetry text-primary-fixed-dim bg-surface-container-high px-2 py-1 rounded">
                    CH4 METHANE
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  يحتوي الغلاف الجوي العلوي لأورانوس على كميات ملحوظة من غاز{" "}
                  <strong>الميثان (CH4)</strong> بجانب الهيدروجين والهيليوم.
                  يعمل الميثان كمرشح ضوئي كوني فائق؛ حيث يمتص الأطوال الموجية
                  الحمراء من ضوء الشمس القادم، بينما يعكس الفوتونات الزرقاء
                  والخضراء إلى الفضاء، مانحاً الكوكب رونقه الفيروزي الهادئ
                  والأثيري.
                </p>
                <div className="grid grid-cols-3 gap-space-sm pt-space-sm">
                  <div className="p-space-sm rounded-lg bg-surface-container-high text-center">
                    <span className="font-headline-sm text-headline-sm text-primary block font-bold">
                      82.5%
                    </span>
                    <span className="font-label-data text-label-data text-outline">
                      هيدروجين (H2)
                    </span>
                  </div>
                  <div className="p-space-sm rounded-lg bg-surface-container-high text-center">
                    <span className="font-headline-sm text-headline-sm text-primary block font-bold">
                      15.2%
                    </span>
                    <span className="font-label-data text-label-data text-outline">
                      هيليوم (He)
                    </span>
                  </div>
                  <div className="p-space-sm rounded-lg bg-surface-container-high text-center">
                    <span className="font-headline-sm text-headline-sm text-primary-fixed-dim block font-bold">
                      2.3%
                    </span>
                    <span className="font-label-data text-label-data text-primary-fixed">
                      ميثان (CH4)
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-space-lg p-space-md rounded-xl bg-surface-container-lowest/80 flex items-center justify-between gap-space-md">
                <div className="flex items-center gap-space-sm">
                  <span className="material-symbols-outlined text-secondary">
                    light_mode
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface">
                    امتصاص الضوء الأحمر: طيف ممتص
                  </span>
                </div>
                <div className="h-3 w-48 rounded-full bg-gradient-to-r from-red-600 via-emerald-400 to-cyan-300 opacity-80"></div>
              </div>
            </div>

            <div className="md:col-span-5 bg-surface-container/70 backdrop-blur-xl rounded-2xl overflow-hidden shadow-lg flex flex-col">
              <div className="relative h-56 w-full">
                <img
                  className="w-full h-full object-cover"
                  aria-label="Detailed scientific cross-section diagram of the internal structure of Uranus, displaying rocky metallic center, icy slush mantle made of water ammonia and methane, and thick cyan hydrogen helium methane atmosphere, futuristic telemetry interface styling."
                  src="/art/5.jpg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent"></div>
              </div>
              <div className="p-space-lg flex flex-col gap-space-sm flex-1 justify-between">
                <div className="flex flex-col gap-1">
                  <span className="font-title-md text-title-md text-on-surface font-bold">
                    المحيط الجليدي الداخلي الفائق
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    تحت قشرته الغازية، يحتوي أورانوس على وشاح سميك يتألف من سائل
                    عالي الكثافة وفائق السخونة والضغط يُعرف بـ «محيط الماء
                    والأمونيا الجليدي»، يحيط بنواة صخرية صغيرة لا يتجاوز حجمها
                    كتلة الأرض.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-primary-fixed-dim font-code-telemetry text-code-telemetry">
                  <span className="material-symbols-outlined text-sm">
                    lock
                  </span>
                  <span className="">SUPERCRITICAL FLUID MANTLE</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin py-space-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-space-md order-2 lg:order-1">
              <div className="inline-flex items-center gap-space-xs self-start px-space-md py-space-xs rounded-full bg-tertiary-fixed-dim/15 text-tertiary-fixed font-label-data text-label-data">
                <span className="material-symbols-outlined text-sm">
                  auto_stories
                </span>
                <span className="">التراث الأدبي في التسميات الفلكية</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                حلقات خافتة وأقمار سُميت تيمناً بروائع شكسبير وبوب
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                على خلاف كافة أجرام المجموعة الشمسية التي استمدت أسماءها من
                الميثولوجيا الإغريقية والرومانية القديمة، تنفرد أقمار أورانوس
                بكونها مسماة تكريماً لشخصيات من روائع الأدب الإنجليزي—وتحديداً
                مسرحيات <strong>وليم شكسبير</strong> وقصائد{" "}
                <strong>ألكسندر بوب</strong>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm pt-space-xs">
                <div className="bg-surface-container-high/80 p-space-md rounded-xl flex flex-col gap-1 shadow-sm border-r-2 border-primary-fixed">
                  <div className="flex items-center justify-between">
                    <span className="font-title-md text-title-md text-on-surface font-bold">
                      ميراندا
                    </span>
                    <span className="font-code-telemetry text-code-telemetry text-outline">
                      Miranda
                    </span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    أغرب أقمار المجموعة؛ تضاريس مكسرة بجروف ترتفع 20 كم عن سطحه.
                  </span>
                </div>

                <div className="bg-surface-container-high/80 p-space-md rounded-xl flex flex-col gap-1 shadow-sm border-r-2 border-secondary-fixed">
                  <div className="flex items-center justify-between">
                    <span className="font-title-md text-title-md text-on-surface font-bold">
                      تيتانيا
                    </span>
                    <span className="font-code-telemetry text-code-telemetry text-outline">
                      Titania
                    </span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    أكبر أقمار أورانوس قطراً (1,578 كم)، مليء بالأخاديد العميقة
                    والجليد.
                  </span>
                </div>

                <div className="bg-surface-container-high/80 p-space-md rounded-xl flex flex-col gap-1 shadow-sm border-r-2 border-tertiary-fixed">
                  <div className="flex items-center justify-between">
                    <span className="font-title-md text-title-md text-on-surface font-bold">
                      أوبيرون
                    </span>
                    <span className="font-code-telemetry text-code-telemetry text-outline">
                      Oberon
                    </span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    ثاني أكبر قمر، مغطى بفوهات صدمية داكنة تحيط بها طبقات جليدية
                    نقية.
                  </span>
                </div>
              </div>

              <div className="mt-space-xs p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-md">
                <span className="material-symbols-outlined text-primary-fixed-dim mt-1">
                  all_inclusive
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-title-md text-title-md text-primary font-semibold">
                    منظومة الحلقات العمودية الـ 13
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    يمتلك أورانوس 13 حلقة منفصلة وشديدة الدقة والظلمة. معظمها
                    ضيق جداً (بعرض عدة كيلومترات فقط) وتتكون من صخور داكنة وغبار
                    جليدي دقيق، وتدور عمودياً متوافقة مع ميله الغريب.
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative order-1 lg:order-2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  className="w-full h-[420px] object-cover"
                  aria-label="Spectacular scientific depiction of Miranda moon hovering in front of tilted pale cyan planet Uranus with faint vertical thin luminous rings. Miranda has deep fragmented fault canyons and icy scarps under subtle starlight in the black cosmic expanse."
                  src="/art/6.jpg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/30 to-transparent"></div>
                <div className="absolute bottom-6 right-6 left-6 flex justify-between items-end">
                  <div className="flex flex-col">
                    <span className="font-label-data text-label-data text-primary-fixed">
                      تصوير تلسكوبي تخيلي
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">
                      القمر ميراندا وجرف فيرونا الشاهق
                    </span>
                  </div>
                  <span className="font-code-telemetry text-code-telemetry text-outline bg-surface-container-lowest/80 px-2.5 py-1 rounded">
                    VOYAGER 2 ARCHIVE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin py-space-xl">
          <div className="bg-gradient-to-r from-surface-container-high/90 via-surface-container/70 to-surface-container-high/90 p-space-lg md:p-space-xl rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-space-lg">
            <div className="flex items-center gap-space-lg">
              <div className="w-16 h-16 rounded-2xl bg-primary-container/20 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-primary text-3xl">
                  satellite_alt
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label-data text-label-data text-primary-fixed-dim">
                  المسبار البشري الوحيد الذي زار أورانوس
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  مهمة فوياجر 2 التاريخية (Voyager 2 - عام 1986)
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant max-w-2xl">
                  يظل مسبار ناسا "فوياجر 2" هو المركبة الفضائية الوحيدة من صنع
                  البشر التي حلقت بالقرب من أورانوس، حيث مرّ على بُعد 81,500 كم من
                  قمم سحبه كاشفاً حلقاته الخفية و10 أقمار جديدة لم تكن مرصودة من
                  قبل.
                </p>
              </div>
            </div>
            <div className="shrink-0 flex items-center gap-space-md">
              <div className="text-left font-code-telemetry text-code-telemetry text-outline">
                <span className="block text-primary-fixed">
                  CLOSEST APPROACH
                </span>
                <span className="">JAN 24, 1986</span>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin pt-space-xl pb-space-2xl">
          <div className="relative bg-surface-container-lowest rounded-3xl overflow-hidden p-space-lg md:p-space-2xl shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-l from-primary-fixed-dim/10 via-transparent to-surface-container-low pointer-events-none"></div>
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-space-xl">
              <div className="flex flex-col gap-space-sm max-w-2xl">
                <div className="inline-flex items-center gap-2 px-space-md py-space-xs rounded-full bg-primary/10 text-primary-fixed font-label-data text-label-data self-start">
                  <span className="material-symbols-outlined text-sm">
                    verified
                  </span>
                  <span className="">ملخص محطة أورانوس الاستكشافية</span>
                </div>
                <h3 className="font-headline-lg text-headline-lg text-on-surface">
                  وجهتك القادمة: أقصى عوالم المنظومة الشمسية
                </h3>
                <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  لقد أنهيت استكشاف عالم أورانوس المتدحرج، العملاق الجليدي
                  الهادئ ذي الأسرار المغناطيسية والحرارية الفائقة. استعد الآن
                  للتوجه إلى المحطة الكوكبية الثامنة والأخيرة:{" "}
                  <strong>كوكب نبتون (Neptune)</strong>، ملك الرياح العاتية
                  والزرقة الكوبالتية الساحرة.
                </p>
                <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
                  <div className="flex items-center gap-2 font-code-telemetry text-code-telemetry text-on-surface-variant">
                    <span className="w-2 h-2 rounded-full bg-secondary"></span>
                    <span className="">
                      المحطة التالية: كوكب نبتون (الكوكب الثامن)
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-code-telemetry text-code-telemetry text-on-surface-variant">
                    <span className="w-2 h-2 rounded-full bg-primary-fixed-dim"></span>
                    <span className="">
                      المسافة المتبقية: 1.6 مليار كم أعمق في الفضاء
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto shrink-0 flex flex-col sm:flex-row items-center gap-space-md">
                <a
                  className="w-full sm:w-auto px-space-xl py-space-md rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-title-md text-title-md transition-all flex items-center justify-center gap-space-sm"
                  data-path="kawkab-zuhal"
                  href="/planet/saturn"
                >
                  <span className="material-symbols-outlined text-lg">
                    arrow_forward
                  </span>
                  <span className="">العودة لكوكب زحل</span>
                </a>
                <a
                  className="w-full sm:w-auto px-space-2xl py-space-md rounded-xl bg-gradient-to-r from-primary-fixed-dim to-primary-container text-on-primary-fixed font-headline-sm text-title-md font-bold shadow-[0_0_30px_rgba(0,219,233,0.35)] hover:shadow-[0_0_40px_rgba(0,219,233,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-space-sm"
                  data-path="kawkab-neptune"
                  href="/planet/neptune"
                >
                  <span className="">الانطلاق إلى نبتون</span>
                  <span className="material-symbols-outlined text-xl">
                    arrow_back
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default function Saturn() {
  return (
    <main className="stitch stars">
      <div className="flex flex-col w-full">
        <section className="relative w-full overflow-hidden pb-space-2xl">
          <div className="absolute -top-32 right-1/4 w-[600px] h-[600px] bg-secondary-container/10 rounded-full blur-[160px] pointer-events-none"></div>
          <div className="absolute top-1/2 left-0 w-[450px] h-[450px] bg-primary-container/10 rounded-full blur-[140px] pointer-events-none"></div>
          <div className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin pt-space-md">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-lg">
              <nav
                aria-label="فتات الخبز"
                className="flex items-center gap-space-xs text-on-surface-variant font-body-sm text-body-sm"
              >
                <a
                  className="hover:text-primary transition-colors"
                  data-path="al-raisiya"
                  href="/"
                >
                  الرئيسية
                </a>
                <span className="material-symbols-outlined text-outline text-[16px]">
                  chevron_left
                </span>
                <a
                  className="hover:text-primary transition-colors"
                  data-path="al-kawakib"
                  href="/#planets"
                >
                  الكواكب
                </a>
                <span className="material-symbols-outlined text-outline text-[16px]">
                  chevron_left
                </span>
                <span className="text-secondary font-headline-sm text-label-data">
                  زحل
                </span>
              </nav>
              <div className="flex items-center gap-space-sm self-start md:self-auto bg-surface-container-high/80 backdrop-blur-md px-space-md py-space-xs rounded-full shadow-md">
                <a
                  className="inline-flex items-center gap-space-xs font-label-data text-label-data text-on-surface-variant hover:text-primary transition-colors"
                  data-path="kawkab-al-mushtari"
                  href="/planet/jupiter"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                  <span className="">السابق: المشتري</span>
                </a>
                <span className="text-outline-variant">•</span>
                <a
                  className="font-label-data text-label-data text-secondary hover:underline"
                  data-path="al-majmooah"
                  href="/"
                >
                  المجموعة الشمسية
                </a>
                <span className="text-outline-variant">•</span>
                <a
                  className="inline-flex items-center gap-space-xs font-label-data text-label-data text-on-surface-variant hover:text-primary transition-colors"
                  data-path="kawkab-ouranos"
                  href="/planet/uranus"
                >
                  <span className="">التالي: أورانوس</span>
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_back
                  </span>
                </a>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center mb-space-2xl">
              <div className="lg:col-span-6 flex flex-col gap-space-md text-right">
                <div className="inline-flex items-center gap-space-xs bg-secondary/10 px-space-md py-space-xs rounded-full w-fit">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                  <span className="font-label-data text-label-data text-secondary">
                    الكوكب السادس • جوهرة السماء • درة التاج بحلقاته البديعة
                  </span>
                </div>
                <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                  كوكب زحل{" "}
                  <span className="font-code-telemetry text-headline-md text-secondary-fixed font-normal">
                    (Saturn)
                  </span>{" "}
                  — ملك الحلقات الرائعة
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  يُعد كوكب زحل التحفة الأيقونية في نظامنا الشمسي؛ عملاق غازي
                  يتلألأ بلون العسل الذهبي وتطوقه منظومة معقدة لا تضاهى من
                  الحلقات الجليدية التي تمتد مئات الآلاف من الكيلومترات في
                  الفضاء السحيق لترسم لوحة فلكية مهيبة.
                </p>
                <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
                  <a
                    href="#rings"
                    className="bg-primary text-on-primary font-headline-sm text-title-md px-space-xl py-space-md rounded-lg shadow-xl hover:shadow-[0_0_24px_rgba(219,252,255,0.4)] transition-all transform active:scale-95 flex items-center gap-space-xs"
                  >
                    <span className="material-symbols-outlined">explore</span>
                    <span className="">استكشف بنية الحلقات</span>
                  </a>
                  <div className="flex items-center gap-space-xs text-on-surface-variant font-code-telemetry text-code-telemetry bg-surface-container-low px-space-md py-space-sm rounded-lg">
                    <span className="text-primary-fixed-dim">
                      SATURN_INDEX:
                    </span>
                    <span className="text-on-surface">VI</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-6 relative">
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-2xl bg-surface-container-lowest">
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    aria-label="Majestic ultra-realistic close-up view of planet Saturn with its glowing icy rings tilted gracefully across deep space. The golden ochre and amber gaseous bands of the planetary disc cast dramatic shadows onto the razor-thin rings, with starlight reflecting off ice particles against obsidian cosmos background."
                    src="/art/0.jpg"
                    style={{ objectPosition: "center bottom", scale: "1.2" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent opacity-80"></div>
                  <div className="absolute bottom-space-md right-space-md left-space-md bg-surface-container-high/90 backdrop-blur-xl p-space-md rounded-xl flex items-center justify-between shadow-lg">
                    <div className="flex items-center gap-space-sm">
                      <span className="material-symbols-outlined text-secondary text-[24px]">
                        flare
                      </span>
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          منظومة الحلقات المعقدة
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          انعكاس ضوء الشمس بزاوية ميلان 26.73 درجة
                        </div>
                      </div>
                    </div>
                    <span className="font-code-telemetry text-code-telemetry text-secondary-fixed bg-secondary-container/20 px-space-sm py-space-xs rounded">
                      CASSINI-VIEW
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-space-md mb-space-2xl">
              <div className="bg-surface-container/80 backdrop-blur-md p-space-lg rounded-xl shadow-md flex flex-col gap-space-xs text-right">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span className="font-label-data text-label-data text-primary-fixed-dim">
                    المسافة من الشمس
                  </span>
                  <span className="material-symbols-outlined text-primary-fixed-dim text-[18px]">
                    distance
                  </span>
                </div>
                <div className="font-headline-sm text-headline-sm text-primary font-code-telemetry mt-space-xs">
                  1.43B
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  مليار كم (9.58 AU)
                </div>
              </div>
              <div className="bg-surface-container/80 backdrop-blur-md p-space-lg rounded-xl shadow-md flex flex-col gap-space-xs text-right">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span className="font-label-data text-label-data text-secondary">
                    القطر الاستوائي
                  </span>
                  <span className="material-symbols-outlined text-secondary text-[18px]">
                    radio_button_unchecked
                  </span>
                </div>
                <div className="font-headline-sm text-headline-sm text-secondary font-code-telemetry mt-space-xs">
                  116,460
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  كم (ثاني أضخم كوكب)
                </div>
              </div>
              <div className="bg-surface-container/80 backdrop-blur-md p-space-lg rounded-xl shadow-md flex flex-col gap-space-xs text-right">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span className="font-label-data text-label-data text-error">
                    متوسط الحرارة
                  </span>
                  <span className="material-symbols-outlined text-error text-[18px]">
                    device_thermostat
                  </span>
                </div>
                <div className="font-headline-sm text-headline-sm text-error font-code-telemetry mt-space-xs">
                  -140°C
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  مئوية (أعالي السحب)
                </div>
              </div>
              <div className="bg-surface-container/80 backdrop-blur-md p-space-lg rounded-xl shadow-md flex flex-col gap-space-xs text-right">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span className="font-label-data text-label-data text-primary-fixed">
                    طول اليوم
                  </span>
                  <span className="material-symbols-outlined text-primary-fixed text-[18px]">
                    schedule
                  </span>
                </div>
                <div className="font-headline-sm text-headline-sm text-primary-fixed font-code-telemetry mt-space-xs">
                  10h 33m
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  دوران محوري فائق السرعة
                </div>
              </div>
              <div className="col-span-2 md:col-span-1 bg-surface-container/80 backdrop-blur-md p-space-lg rounded-xl shadow-md flex flex-col gap-space-xs text-right">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span className="font-label-data text-label-data text-secondary-fixed">
                    الأقمار المكتشفة
                  </span>
                  <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
                    nights_stay
                  </span>
                </div>
                <div className="font-headline-sm text-headline-sm text-secondary-fixed font-code-telemetry mt-space-xs">
                  146
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  أكثر كواكب النظام أقماراً
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl mb-space-2xl">
              <div className="lg:col-span-7 bg-surface-container-high/60 backdrop-blur-md p-space-xl rounded-xl shadow-xl flex flex-col gap-space-lg text-right">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-sm">
                    <span className="w-1.5 h-6 bg-primary-fixed rounded-full"></span>
                    <h2
                      id="rings"
                      className="font-headline-md text-headline-md text-primary"
                    >
                      نظام الحلقات الأسطوري
                    </h2>
                  </div>
                  <span className="font-code-telemetry text-code-telemetry text-primary-fixed-dim bg-surface-container px-space-md py-space-xs rounded-full">
                    RINGS_ANATOMY
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  ليست حلقات زحل قرصاً مصمتاً كما كان يُظن في بدايات الرصد الفلكي،
                  بل هي سيمفونية ديناميكية تتكون من مليارات الكتل والقطع
                  الجليدية بنسبة 99% والصخور الفضائية والغبار الكوني. تتفاوت
                  أحجام هذه الأجرام المتصادمة برقة من حبات الرمل الدقيقة إلى كتل
                  جليدية ضخمة بحجم جبال شاهقة.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  <div className="bg-surface-container p-space-md rounded-lg flex flex-col gap-space-xs shadow">
                    <span className="font-label-data text-label-data text-secondary">
                      العرض الإجمالي
                    </span>
                    <span className="font-headline-sm text-headline-sm text-on-surface font-code-telemetry">
                      282,000 كم
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      يمتد ليعادل المسافة بين الأرض والقمر تقريباً
                    </span>
                  </div>
                  <div className="bg-surface-container p-space-md rounded-lg flex flex-col gap-space-xs shadow">
                    <span className="font-label-data text-label-data text-primary-fixed-dim">
                      السُمك العمودي الفعلي
                    </span>
                    <span className="font-headline-sm text-headline-sm text-on-surface font-code-telemetry">
                      10 – 30 متراً
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      رقيقة لدرجة خارقة بمقاييس الأبعاد الفلكية!
                    </span>
                  </div>
                </div>
                <div className="p-space-md bg-surface-container-lowest/80 rounded-xl flex flex-col gap-space-sm">
                  <div className="flex items-center justify-between text-body-sm">
                    <span className="text-on-surface font-title-md text-label-data">
                      المقاطع الرئيسية للحلقات (D - C - B - A - F - G - E)
                    </span>
                    <span className="font-code-telemetry text-outline text-code-telemetry">
                      CASSINI DIVISION
                    </span>
                  </div>
                  <div className="w-full bg-surface-container-highest h-4 rounded-full overflow-hidden flex">
                    <div
                      className="h-full w-[10%]"
                      style={{ backgroundColor: "rgb(74, 62, 53)" }}
                      title="الحلقة D الداخلية"
                    ></div>
                    <div
                      className="h-full w-[20%]"
                      style={{ backgroundColor: "rgb(123, 98, 67)" }}
                      title="الحلقة C"
                    ></div>
                    <div
                      className="h-full w-[35%]"
                      style={{ backgroundColor: "rgb(196, 154, 88)" }}
                      title="الحلقة B الكثيفة"
                    ></div>
                    <div
                      className="h-full bg-surface-container-lowest w-[5%]"
                      style={{ backgroundColor: "rgb(5, 5, 9)" }}
                      title="حاجز كاسيني"
                    ></div>
                    <div
                      className="h-full w-[25%]"
                      style={{ backgroundColor: "rgb(237, 191, 121)" }}
                      title="الحلقة A"
                    ></div>
                    <div
                      className="h-full w-[5%]"
                      style={{ backgroundColor: "rgba(196, 154, 88, 0.35)" }}
                      title="الحلقة F و E"
                    ></div>
                  </div>
                  <div className="flex justify-between text-on-surface-variant font-code-telemetry text-label-data">
                    <span className="">كوكب زحل</span>
                    <span className="">فاصل كاسيني (4,800 كم فراغ)</span>
                    <span className="">الحلقة E الخارجية</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 flex flex-col gap-space-xl">
                <div className="bg-surface-container-high/60 backdrop-blur-md p-space-xl rounded-xl shadow-xl flex flex-col gap-space-md text-right">
                  <div className="flex items-center gap-space-sm">
                    <span className="w-1.5 h-6 bg-secondary-fixed rounded-full"></span>
                    <h2 className="font-headline-md text-headline-md text-secondary">
                      كثافة زحل الخارقة
                    </h2>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    يمتلك زحل الخاصية الأكثر إدهاشاً بين جميع كواكب النظام
                    الشمسي؛ إذ إنه الكوكب الوحيد الذي تقل كثافته الإجمالية عن
                    كثافة الماء النقي بمقدار ملحوظ:
                  </p>
                  <div className="flex items-center gap-space-md bg-surface-container p-space-md rounded-lg">
                    <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-secondary text-[24px]">
                        water
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-headline-sm text-headline-sm text-on-surface font-code-telemetry">
                        0.687 جم/سم³
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        مقابل 1.000 جم/سم³ لكثافة الماء السائل
                      </span>
                    </div>
                  </div>
                  <div className="bg-secondary-container/10 p-space-md rounded-lg text-secondary-fixed font-body-sm text-body-sm leading-relaxed">
                    <span className="font-headline-sm text-label-data text-secondary block mb-space-xs">
                      مفارقة فيزيائية فريدة:
                    </span>
                    لو وُجد حوض أو محيط مائي أسطوري يتسع لحجم زحل الضخم، فإن
                    الكوكب سيطفو فوق سطحه ككرة بوليسترين خفيفة بفضل غازي
                    الهيدروجين والهيليوم المكونين له!
                  </div>
                </div>
                <div className="relative rounded-xl overflow-hidden shadow-lg h-48 bg-surface-container-lowest">
                  <img
                    className="w-full h-full object-cover"
                    aria-label="Scientific macro artistic render of crystalline water ice shards and orbital space pebbles reflecting sunlight against the amber atmosphere of Saturn in deep space."
                    src="/art/1.jpg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-surface-container-lowest/60 to-transparent"></div>
                  <div className="absolute inset-0 p-space-lg flex flex-col justify-center text-right">
                    <span className="font-label-data text-label-data text-primary">
                      المجهر الفلكي
                    </span>
                    <div className="font-title-md text-title-md text-on-surface">
                      بلورات الجليد الفضائي
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs">
                      نقاء مائي ناصع يعكس 80% من أشعة الشمس الساقطة عليه.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-space-2xl">
              <div className="flex flex-col gap-space-xs text-right mb-space-lg">
                <div className="flex items-center gap-space-sm">
                  <span className="w-1.5 h-6 bg-primary rounded-full"></span>
                  <h2 className="font-headline-md text-headline-md text-primary">
                    أشهر أقمار زحل الغامضة
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  عوالم مصغرة مدهشة تدور حول العملاق الذهبي، لكل منها كيمياء
                  وبيئة مذهلة تعد من أقوى المرشحين لوجود بيئات صالحة للحياة.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
                <div className="bg-surface-container-high/60 backdrop-blur-md rounded-xl p-space-xl shadow-xl flex flex-col md:flex-row gap-space-lg text-right">
                  <div className="w-full md:w-48 h-48 rounded-lg overflow-hidden shrink-0 shadow bg-surface-container-lowest">
                    <img
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      aria-label="Detailed surface photograph of Titan, Saturn's giant moon, with thick hazy orange and cyan nitrogen atmosphere covering dark liquid hydrocarbon lakes under celestial lighting."
                      src="/art/2.jpg"
                    />
                  </div>
                  <div className="flex flex-col justify-between gap-space-sm flex-1">
                    <div>
                      <div className="flex items-center justify-between mb-space-xs">
                        <h3 className="font-headline-sm text-headline-sm text-secondary">
                          قمر تيتان (Titan)
                        </h3>
                        <span className="font-code-telemetry text-code-telemetry text-secondary-fixed bg-surface-container px-space-sm py-space-xs rounded">
                          5,150 KM
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                        ثاني أكبر قمر في المجموعة الشمسية بأكملها (أكبر حجماً من
                        كوكب عطارد!). القمر الوحيد المعروف بامتلاكه غلافاً جوياً
                        كثيفاً غنياً بالنيتروجين، ويضم على سطحه بحيرات وأنهاراً
                        وأمطاراً حقيقية من غازي الميثان والإيثان السائلين.
                      </p>
                    </div>
                    <div className="flex items-center gap-space-sm text-label-data text-secondary-fixed bg-surface-container/60 p-space-xs px-space-sm rounded">
                      <span className="material-symbols-outlined text-[16px]">
                        cloud_queue
                      </span>
                      <span className="">
                        غلاف جوي سميك • دورة هيدروكربونية كاملة
                      </span>
                    </div>
                  </div>
                </div>
                <div className="bg-surface-container-high/60 backdrop-blur-md rounded-xl p-space-xl shadow-xl flex flex-col md:flex-row gap-space-lg text-right">
                  <div className="w-full md:w-48 h-48 rounded-lg overflow-hidden shrink-0 shadow bg-surface-container-lowest">
                    <img
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      aria-label="Dazzling celestial shot of Enceladus, icy white moon of Saturn, erupting massive geysers of water vapor and ice crystals into space from its south polar fractures with Saturn glowing in the background."
                      src="/art/3.jpg"
                    />
                  </div>
                  <div className="flex flex-col justify-between gap-space-sm flex-1">
                    <div>
                      <div className="flex items-center justify-between mb-space-xs">
                        <h3 className="font-headline-sm text-headline-sm text-primary">
                          إنسيلادوس (Enceladus)
                        </h3>
                        <span className="font-code-telemetry text-code-telemetry text-primary-fixed-dim bg-surface-container px-space-sm py-space-xs rounded">
                          504 KM
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                        جوهرة جليدية فائقة البياض تعكس كل ضوء يسقط عليها. يختزن
                        في جوفه محيطاً مائياً سائلاً دافئاً تحت قشرته السميكة، يقذف
                        نوافير مائية هائلة وبخاراً جليدياً عبر شقوق قطبه الجنوبي
                        إلى الفضاء، مغذياً الحلقة E لزحل مباشرة.
                      </p>
                    </div>
                    <div className="flex items-center gap-space-sm text-label-data text-primary-fixed bg-surface-container/60 p-space-xs px-space-sm rounded">
                      <span className="material-symbols-outlined text-[16px]">
                        waves
                      </span>
                      <span className="">
                        ينابيع مائية فوارة • محيط مائي مالح تحت السطح
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-high/70 backdrop-blur-xl p-space-xl rounded-xl shadow-2xl text-right mb-space-xl">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md mb-space-lg">
                <div className="flex items-center gap-space-sm">
                  <span className="material-symbols-outlined text-secondary text-[32px]">
                    satellite_alt
                  </span>
                  <div>
                    <h2 className="font-headline-md text-headline-md text-on-surface">
                      رحلة مسبار كاسيني-هويغنز التاريخية
                    </h2>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      الملحمة الاستكشافية الكبرى (Cassini-Huygens Mission 1997 -
                      2017)
                    </span>
                  </div>
                </div>
                <div
                  className="bg-primary-container text-on-primary-container px-space-md py-space-xs rounded-full font-headline-sm text-label-data"
                  style={{
                    backgroundColor: "rgb(196, 154, 88)",
                    color: "rgb(14, 11, 20)",
                    fontWeight: "700",
                    boxShadow: "rgba(196, 154, 88, 0.25) 0px 2px 10px",
                  }}
                >
                  20 عاماً من الاكتشاف الفلكي
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
                <div className="bg-surface-container/90 p-space-lg rounded-xl flex flex-col gap-space-sm shadow">
                  <div className="flex items-center gap-space-xs text-primary">
                    <span className="material-symbols-outlined text-[20px]">
                      flight_land
                    </span>
                    <span className="font-title-md text-title-md">
                      هبوط هويغنز (2005)
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    انفصل المسبار الأوروبي 'هويغنز' وهبط بنجاح بالمظلات عبر سحب
                    تيتان البرتقالية الكثيفة ليرسل أولى الصور والتسجيلات الصوتية
                    في التاريخ من سطح قمر في النظام الشمسي الخارجي.
                  </p>
                </div>
                <div className="bg-surface-container/90 p-space-lg rounded-xl flex flex-col gap-space-sm shadow">
                  <div className="flex items-center gap-space-xs text-secondary">
                    <span className="material-symbols-outlined text-[20px]">
                      radar
                    </span>
                    <span className="font-title-md text-title-md">
                      اكتشاف محيط إنسيلادوس
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    حلّق مسبار كاسيني مباشرة عبر النوافير المائية المندفعة من
                    إنسيلادوس وحلل جزيئاتها العضوية والمركبات الهيدروكربونية
                    مؤكداً وجود بيئة مائية دافئة نشطة جيولوجياً.
                  </p>
                </div>
                <div className="bg-surface-container/90 p-space-lg rounded-xl flex flex-col gap-space-sm shadow">
                  <div className="flex items-center gap-space-xs text-error">
                    <span className="material-symbols-outlined text-[20px]">
                      local_fire_department
                    </span>
                    <span className="font-title-md text-title-md">
                      الخاتمة الكبرى (Grand Finale)
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    في سبتمبر 2017، أنهى كاسيني مهمته بالغطس عمداً بين الحلقات
                    والغلاف الجوي لزحل محترقاً كشهاب اصطناعي لحماية أقمار الكوكب
                    الصالحة للحياة من أي تلوث بكتيري أرضي.
                  </p>
                </div>
              </div>
              <div className="mt-space-lg pt-space-md flex flex-wrap items-center justify-between gap-space-md text-on-surface-variant font-code-telemetry text-code-telemetry">
                <div className="flex items-center gap-space-md">
                  <span className="">TOTAL IMAGES: 453,048</span>
                  <span className="">•</span>
                  <span className="">ORBITS COMPLETED: 294</span>
                </div>
                <a
                  className="inline-flex items-center gap-space-xs text-primary hover:underline font-label-data text-body-sm"
                  href="https://science.nasa.gov/mission/cassini/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="أرشيف مهمة كاسيني الرسمي - وكالة ناسا"
                >
                  <span className="">
                    استعراض أرشيف كاسيني العلمي الرسمي (NASA)
                  </span>
                  <span className="material-symbols-outlined text-[16px]">
                    open_in_new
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

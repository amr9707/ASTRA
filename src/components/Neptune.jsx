export default function Neptune() {
  return (
    <main className="stitch stars">
      <div className="flex flex-col w-full">
        <div className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin py-space-md flex flex-col gap-space-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md bg-surface-container-low/70 backdrop-blur-md p-space-md rounded-xl shadow-sm">
            <div className="flex flex-col gap-space-xs">
              <nav className="flex items-center gap-space-xs text-on-surface-variant font-body-sm text-body-sm">
                <a
                  className="hover:text-primary transition-colors"
                  data-path="al-raisiya"
                  href="/"
                >
                  الرئيسية
                </a>
                <span className="text-outline">/</span>
                <span className="text-on-surface-variant">الكواكب</span>
                <span className="text-outline">/</span>
                <span className="text-primary font-headline-sm text-headline-sm">
                  نبتون
                </span>
              </nav>
              <div className="inline-flex items-center gap-space-xs mt-space-xs">
                <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
                <span className="font-label-data text-label-data text-primary-fixed-dim">
                  الكوكب الثامن • الكوكب الأزرق العميق • حافة المنظومة الكوكبية
                </span>
              </div>
            </div>
            <div className="flex items-center gap-space-sm self-start md:self-auto font-body-sm text-body-sm">
              <a
                className="flex items-center gap-space-xs px-space-md py-space-xs bg-surface-container-high hover:bg-surface-container-highest text-on-surface rounded-lg transition-all shadow-sm group"
                data-path="kawkab-ouranos"
                href="/planet/uranus"
              >
                <span className="material-symbols-outlined text-[18px] group-hover:-translate-x-1 transition-transform">
                  arrow_forward
                </span>
                <span className="">السابق: أورانوس</span>
              </a>
              <a
                className="hidden sm:flex items-center px-space-md py-space-xs bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface rounded-lg transition-all shadow-sm"
                data-path="al-raisiya"
                href="/"
              >
                <span className="">المجموعة الشمسية</span>
              </a>
              <a
                className="flex items-center gap-space-xs px-space-md py-space-xs bg-secondary/10 hover:bg-secondary/20 text-secondary rounded-lg transition-all shadow-sm group"
                data-path="al-shams"
                href="/sun"
              >
                <span className="">نجم النظام: الشمس</span>
                <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                  arrow_back
                </span>
              </a>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl bg-surface-container-lowest shadow-xl">
            <div className="absolute inset-0 z-0">
              <div
                className="bg-cover bg-center w-full h-full opacity-65 scale-105 transform hover:scale-100 transition-transform duration-1000"
                aria-label="Stunning ultra-high definition cinematic view of the deep blue planet Neptune isolated in cosmic dark vacuum. Vivid intense cobalt azure atmosphere with glowing high-altitude bright white cirrus methane clouds and violent raging dark vortex storm bands. Dramatic rim lighting from a distant pinprick Sun in deep space with ethereal cyan ring arcs in deep obsidian background."
                style={{ backgroundImage: "url('/art/7.jpg')" }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/60 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-transparent to-surface-container-lowest/80"></div>
            </div>
            <div className="relative z-10 p-space-lg md:p-space-2xl flex flex-col justify-between min-h-[580px] gap-space-xl">
              <div className="flex flex-col max-w-3xl gap-space-sm">
                <div className="inline-flex items-center gap-space-xs w-fit px-space-md py-space-xs rounded-full bg-primary-container/20 backdrop-blur-md shadow-sm">
                  <span className="material-symbols-outlined text-primary-fixed-dim text-sm">
                    cyclone
                  </span>
                  <span className="font-code-telemetry text-code-telemetry text-primary-fixed">
                    TELEMETRY: TARGET_NEPTUNE_08
                  </span>
                </div>
                <h1 className="font-display-hero text-display-hero text-primary tracking-tight">
                  كوكب نبتون (Neptune)
                </h1>
                <p className="font-headline-sm text-headline-sm text-secondary-fixed">
                  مملكة الرياح العاتية وحارس الحدود الجليدية القصوى
                </p>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed mt-space-xs">
                  أبعد عوالم المجموعة الشمسية المعترف بها؛ عملاق جليدي فائق
                  الزرقة تكتنفه أسرار فيزيائية مذهلة، تزمجر فوق سطحه الغازي رياح
                  فائقة السرعة تتجاوز جدار الصوت وسط برودة كونية سحيقة.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-space-sm bg-surface-container-high/85 backdrop-blur-2xl p-space-md rounded-xl shadow-xl">
                <div className="flex flex-col p-space-sm rounded-lg bg-surface-container/60 hover:bg-surface-container transition-colors">
                  <span className="font-label-data text-label-data text-on-surface-variant mb-space-xs flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs text-primary-fixed-dim">
                      straighten
                    </span>
                    المسافة من الشمس
                  </span>
                  <span className="font-code-telemetry text-code-telemetry text-primary font-bold">
                    4.5 مليار كم
                  </span>
                  <span className="font-body-sm text-body-sm text-outline mt-0.5">
                    30.1 AU (أبعد الكواكب)
                  </span>
                </div>
                <div className="flex flex-col p-space-sm rounded-lg bg-surface-container/60 hover:bg-surface-container transition-colors">
                  <span className="font-label-data text-label-data text-on-surface-variant mb-space-xs flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs text-primary-fixed-dim">
                      trip_origin
                    </span>
                    القطر الاستوائي
                  </span>
                  <span className="font-code-telemetry text-code-telemetry text-primary font-bold">
                    49,244 كم
                  </span>
                  <span className="font-body-sm text-body-sm text-outline mt-0.5">
                    ~3.9 أضعاف قطر الأرض
                  </span>
                </div>
                <div className="flex flex-col p-space-sm rounded-lg bg-surface-container/60 hover:bg-surface-container transition-colors">
                  <span className="font-label-data text-label-data text-on-surface-variant mb-space-xs flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs text-error">
                      device_thermostat
                    </span>
                    متوسط الحرارة
                  </span>
                  <span className="font-code-telemetry text-code-telemetry text-error font-bold">
                    -201° مئوية
                  </span>
                  <span className="font-body-sm text-body-sm text-outline mt-0.5">
                    72 كلفن جليدي
                  </span>
                </div>
                <div className="flex flex-col p-space-sm rounded-lg bg-surface-container/60 hover:bg-surface-container transition-colors">
                  <span className="font-label-data text-label-data text-on-surface-variant mb-space-xs flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs text-secondary">
                      schedule
                    </span>
                    طول اليوم
                  </span>
                  <span className="font-code-telemetry text-code-telemetry text-secondary font-bold">
                    16 ساعة و 6 د
                  </span>
                  <span className="font-body-sm text-body-sm text-outline mt-0.5">
                    دوران محوري سريع
                  </span>
                </div>
                <div className="flex flex-col p-space-sm rounded-lg bg-surface-container/60 hover:bg-surface-container transition-colors">
                  <span className="font-label-data text-label-data text-on-surface-variant mb-space-xs flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs text-primary-fixed">
                      timelapse
                    </span>
                    طول السنة
                  </span>
                  <span className="font-code-telemetry text-code-telemetry text-primary-fixed font-bold">
                    165 سنة أرضية
                  </span>
                  <span className="font-body-sm text-body-sm text-outline mt-0.5">
                    أكمل دورة واحدة فقط!
                  </span>
                </div>
                <div className="flex flex-col p-space-sm rounded-lg bg-surface-container/60 hover:bg-surface-container transition-colors">
                  <span className="font-label-data text-label-data text-on-surface-variant mb-space-xs flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs text-tertiary-fixed-dim">
                      circles
                    </span>
                    الأقمار التابعة
                  </span>
                  <span className="font-code-telemetry text-code-telemetry text-tertiary font-bold">
                    16 قمراً
                  </span>
                  <span className="font-body-sm text-body-sm text-outline mt-0.5">
                    معتمدة فلكياً
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
            <div className="lg:col-span-8 flex flex-col gap-space-lg">
              <section className="bg-surface-container-low/90 backdrop-blur-xl rounded-2xl p-space-lg shadow-md flex flex-col gap-space-md">
                <div className="flex items-center justify-between pb-space-xs">
                  <div className="flex items-center gap-space-sm">
                    <span className="p-space-xs rounded-lg bg-primary-container/20 text-primary-fixed-dim">
                      <span className="material-symbols-outlined">air</span>
                    </span>
                    <h2
                      id="rings"
                      className="font-headline-md text-headline-md text-primary"
                    >
                      عواصف تفوق سرعة الصوت وأعتى رياح في النظام الشمسي
                    </h2>
                  </div>
                  <span className="font-label-data text-label-data px-space-sm py-space-xs rounded-full bg-error-container text-on-error-container">
                    سجل قياسي
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface leading-relaxed">
                  على الرغم من بعد نبتون الشاسع عن الشمس وحصوله على 0.1% فقط من
                  أشعة الشمس مقارنة بالأرض، فإنه يمتلك أكثر المنظومات المناخية
                  عنفاً وجموحاً في النظام الشمسي بأسره.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md mt-space-xs">
                  <div className="bg-surface-container p-space-md rounded-xl flex flex-col gap-space-sm">
                    <div className="flex items-baseline justify-between">
                      <span className="font-title-md text-title-md text-secondary">
                        سرعة الرياح الفائقة
                      </span>
                      <span className="font-code-telemetry text-code-telemetry text-secondary-fixed">
                        2,100+ كم/س
                      </span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      تندفع التيارات النفاثة العكسية بسرعة تزيد عن 2,100 كيلومتر
                      في الساعة، وهو ما يعادل 3 أضعاف أعتى أعاصير الأرض ويتجاوز
                      سرعة الصوت؛ مما يجعل السحب تتطاير كالقذائف النفاثة.
                    </p>
                    <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden mt-space-xs">
                      <div className="bg-secondary h-full rounded-full w-[95%]"></div>
                    </div>
                    <div className="flex justify-between font-label-data text-label-data text-outline">
                      <span className="">أعاصير الأرض: ~400 كم/س</span>
                      <span className="">نبتون: 2,160 كم/س</span>
                    </div>
                  </div>
                  <div className="bg-surface-container p-space-md rounded-xl flex flex-col gap-space-sm">
                    <div className="flex items-baseline justify-between">
                      <span className="font-title-md text-title-md text-primary-fixed">
                        البقعة المظلمة العظيمة
                      </span>
                      <span className="font-code-telemetry text-code-telemetry text-primary-fixed-dim">
                        Voyager 2 (1989)
                      </span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      إعصار هائل بحجم كوكب الأرض بأكمله رصده مسبار فوياجر 2.
                      الغريب في عواصف نبتون أنها لا تدوم لقرون كبقعة المشتري، بل
                      تتلاشى وتولد بقع داكنة جديدة في طبقات الغلاف الجوي العليا.
                    </p>
                    <div className="p-space-xs bg-surface-container-high rounded-lg text-primary text-body-sm flex items-center gap-space-xs">
                      <span className="material-symbols-outlined text-sm">
                        visibility
                      </span>
                      <span className="">
                        تحديث هابل الأخير: رصد بقعة داكنة جديدة بنصف الكرة
                        الشمالي
                      </span>
                    </div>
                  </div>
                </div>
              </section>
              <section className="bg-surface-container-low/90 backdrop-blur-xl rounded-2xl p-space-lg shadow-md flex flex-col gap-space-md">
                <div className="flex items-center gap-space-sm pb-space-xs">
                  <span className="p-space-xs rounded-lg bg-tertiary-container/30 text-tertiary-fixed-dim">
                    <span className="material-symbols-outlined">
                      satellite_alt
                    </span>
                  </span>
                  <h2 className="font-headline-md text-headline-md text-tertiary">
                    القمر الأسطوري تريتون (Triton)
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-space-md items-center">
                  <div className="md:col-span-5 h-56 rounded-xl overflow-hidden shadow-inner relative">
                    <img
                      className="w-full h-full object-cover"
                      aria-label="Close-up scientific realistic render of Neptune moon Triton showing dramatic frozen nitrogen icy crust, vast cantaloupe terrain, active cryovolcanic geysers erupting towering dark plumes of nitrogen gas and dust high into the pitch-black space against distant curved edge of glowing blue Neptune."
                      src="/art/8.jpg"
                    />
                    <div className="absolute bottom-2 right-2 px-space-xs py-0.5 rounded bg-surface-container-lowest/80 font-code-telemetry text-[11px] text-tertiary-fixed">
                      TRITON // CRYOGEOLOGICAL
                    </div>
                  </div>
                  <div className="md:col-span-7 flex flex-col gap-space-sm">
                    <p className="font-body-md text-body-md text-on-surface leading-relaxed">
                      أكبر أقمار نبتون وأحد أكثر الأجرام إثارة لدهشة علماء
                      الفلك. يتميز بخصائص تجعله فريداً في المنظومة الشمسية
                      بأسرها:
                    </p>
                    <div className="flex flex-col gap-space-xs">
                      <div className="flex items-start gap-space-xs p-space-xs rounded-lg bg-surface-container/40">
                        <span className="material-symbols-outlined text-secondary text-sm shrink-0 mt-1">
                          rotate_left
                        </span>
                        <div className="text-body-sm text-on-surface-variant">
                          <strong className="text-on-surface font-title-md">
                            مدار تراجعي معاكس (Retrograde):
                          </strong>{" "}
                          يدور في اتجاه معاكس تماماً لدوران كوكب نبتون حول محوره،
                          مما يؤكد أنه قمر مأسور جذبوياً من حزام كايبر الجليدي
                          وليس قمراً نشأ معه.
                        </div>
                      </div>
                      <div className="flex items-start gap-space-xs p-space-xs rounded-lg bg-surface-container/40">
                        <span className="material-symbols-outlined text-primary-fixed-dim text-sm shrink-0 mt-1">
                          ac_unit
                        </span>
                        <div className="text-body-sm text-on-surface-variant">
                          <strong className="text-on-surface font-title-md">
                            نفاثات جليدية حية (Cryovolcanism):
                          </strong>{" "}
                          مغطى بطبقة صلبة من النيتروجين المتجمد عند -235°م،
                          وتثور فيه ينابيع تنفث غاز النيتروجين والغبار الدقيق
                          لارتفاع 8 كيلومترات في الفضاء.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-space-lg">
              <section className="bg-surface-container-low/90 backdrop-blur-xl rounded-2xl p-space-lg shadow-md flex flex-col gap-space-md">
                <div className="flex items-center gap-space-sm pb-space-xs">
                  <span className="p-space-xs rounded-lg bg-primary-container/20 text-primary-fixed-dim">
                    <span className="material-symbols-outlined">palette</span>
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-primary">
                    سر اللون الأزرق النقي
                  </h3>
                </div>
                <p className="font-body-md text-body-md text-on-surface leading-relaxed">
                  يظهر نبتون بلون أزرق بحري ساطع وغامق مقارنة بالشحوب السماوي
                  لأورانوس، على الرغم من تشابه نسب غاز الميثان في غلافيهما
                  الجويين.
                </p>
                <div className="bg-surface-container p-space-md rounded-xl flex flex-col gap-space-sm">
                  <span className="font-title-md text-title-md text-primary-fixed">
                    لغز المادة المجهولة
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    يمتص الميثان الأحمر في ضوء الشمس ويعكس الضوء الأزرق؛ إلا أن
                    النماذج الفيزيائية الحديثة تشير إلى وجود مركب كيميائي جوي
                    إضافي غير محدد بعد، يعمل كمرشح يمنح نبتون صبغته الكوبالتية
                    العميقة.
                  </p>
                </div>
                <div className="p-space-md rounded-xl bg-surface-container-high/60 flex flex-col gap-space-xs">
                  <span className="font-label-data text-label-data text-outline">
                    تكوين الغلاف الجوي التقريبي
                  </span>
                  <div className="flex items-center justify-between text-body-sm pt-space-xs">
                    <span className="text-on-surface">هيدروجين (H₂)</span>
                    <span className="font-code-telemetry text-code-telemetry text-primary-fixed">
                      ~80%
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-body-sm">
                    <span className="text-on-surface">هيليوم (He)</span>
                    <span className="font-code-telemetry text-code-telemetry text-primary-fixed">
                      ~19%
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-body-sm">
                    <span className="text-on-surface">
                      ميثان (CH₄) ومركبات أخرى
                    </span>
                    <span className="font-code-telemetry text-code-telemetry text-primary-container">
                      ~1.5%
                    </span>
                  </div>
                </div>
              </section>
              <section className="bg-surface-container-low/90 backdrop-blur-xl rounded-2xl p-space-lg shadow-md flex flex-col gap-space-md">
                <div className="flex items-center gap-space-sm pb-space-xs">
                  <span className="p-space-xs rounded-lg bg-secondary/20 text-secondary">
                    <span className="material-symbols-outlined">calculate</span>
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-secondary">
                    اكتشاف بقلم ورقة وحسابات
                  </h3>
                </div>
                <div className="rounded-xl overflow-hidden h-40 shadow-inner">
                  <img
                    className="w-full h-full object-cover"
                    aria-label="Historical scientific astronomy illustration from the 19th century showing intricate celestial orbital mechanics calculations, geometry charts of Uranus perturbation anomalies, and astrometric calculations leading to the discovery of planet Neptune on a dark scholar desk with vintage brass telescope."
                    src="/art/9.jpg"
                  />
                </div>
                <p className="font-body-md text-body-md text-on-surface leading-relaxed">
                  نبتون هو الكوكب الوحيد في المنظومة الشمسية الذي تم التنبؤ
                  بوجوده وموقعه الدقيق{" "}
                  <span className="text-secondary font-bold">
                    عبر المعادلات الرياضية الصرفة
                  </span>{" "}
                  قبل رصده بالتلسكوب!
                </p>
                <div className="bg-surface-container p-space-md rounded-xl flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
                  <div className="text-primary font-title-md">
                    أوربان لوفيرييه (1846م)
                  </div>
                  <p className="">
                    لاحظ الفلكيون اضطرابات شاذة في مدار أورانوس لا تفسرها جاذبية
                    الشمس، فقام الرياضي الفرنسي لوفيرييه بحساب كتلة ومكان جرم
                    مجهول يسحب أورانوس. وعند توجيه مرصد برلين للتلسكوب للموقع
                    المحسوب، وُجد نبتون خلال أقل من ساعة وبفارق درجة واحدة فقط!
                  </p>
                </div>
              </section>
            </div>
          </div>
          <section className="bg-surface-container-low/90 backdrop-blur-xl rounded-2xl p-space-lg md:p-space-xl shadow-lg flex flex-col gap-space-lg">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm pb-space-xs">
              <div>
                <h2 className="font-headline-md text-headline-md text-primary">
                  سجل المقارنة والمحاكاة المدارية
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  نظرة تفاعلية مقارنة بين عمالقة الجليد في الحافة الخارجية
                  للنظام الشمسي
                </p>
              </div>
              <div className="flex items-center gap-space-xs bg-surface-container px-space-md py-space-xs rounded-lg self-start md:self-auto">
                <span className="material-symbols-outlined text-primary-fixed-dim text-sm">
                  hub
                </span>
                <span className="font-code-telemetry text-code-telemetry text-on-surface">
                  COORDINATES: R.A. 23h 59m / Dec -02°
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
              <div className="p-space-md rounded-xl bg-surface-container flex flex-col justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs">
                  <span className="font-label-data text-label-data text-outline">
                    الدوران الاستثنائي حول الشمس
                  </span>
                  <h4 className="font-title-md text-title-md text-primary">
                    السنة النبتونية الواحدة
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    بسبب بعده الشاسع، استغرق نبتون منذ لحظة اكتشافه عام 1846
                    وحتى عام 2011 ليكمل دورة واحدة كاملة فقط حول الشمس!
                  </p>
                </div>
                <div className="flex items-center justify-between bg-surface-container-high p-space-sm rounded-lg font-code-telemetry text-code-telemetry">
                  <span className="text-on-surface-variant">
                    دورة الاكتشاف:
                  </span>
                  <span className="text-primary-fixed">164.79 سنة</span>
                </div>
              </div>
              <div className="p-space-md rounded-xl bg-surface-container flex flex-col justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs">
                  <span className="font-label-data text-label-data text-outline">
                    البنية الداخلية المضغوطة
                  </span>
                  <h4 className="font-title-md text-title-md text-secondary">
                    أمطار الألماس المفترضة
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    يقترح علماء فيزياء الكواكب أن الضغط والحرارة الشديدين في
                    وشاح نبتون يفككان الميثان إلى كربون نقي يتكدس كأمطار من
                    الألماس نحو النواة الصخرية.
                  </p>
                </div>
                <div className="flex items-center justify-between bg-surface-container-high p-space-sm rounded-lg font-code-telemetry text-code-telemetry">
                  <span className="text-on-surface-variant">
                    الضغط الداخلي:
                  </span>
                  <span className="text-secondary-fixed">
                    ملايين الضغوط الجوية
                  </span>
                </div>
              </div>
              <div className="p-space-md rounded-xl bg-surface-container flex flex-col justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs">
                  <span className="font-label-data text-label-data text-outline">
                    حلقات رقيقة باهتة
                  </span>
                  <h4 className="font-title-md text-title-md text-tertiary">
                    نظام الحلقات والأقواس
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    يمتلك نبتون خمس حلقات رئيسية مظلمة تتكون من الغبار العضوي
                    المعتم، وتتميز بوجود تجمعات غريبة تسمى بالأقواس الرنانة.
                  </p>
                </div>
                <div className="flex items-center justify-between bg-surface-container-high p-space-sm rounded-lg font-code-telemetry text-code-telemetry">
                  <span className="text-on-surface-variant">الحلقات:</span>
                  <span className="text-tertiary-fixed">
                    غال، لوفيرييه، لاسيل، آدامز
                  </span>
                </div>
              </div>
            </div>
          </section>
          <div className="p-space-lg rounded-2xl bg-surface-container-lowest/80 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-space-md shadow-sm">
            <div className="flex items-center gap-space-md text-center sm:text-right">
              <span className="p-space-sm rounded-full bg-primary/10 text-primary-fixed-dim shrink-0">
                <span className="material-symbols-outlined text-2xl">
                  explore
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-title-md text-title-md text-on-surface">
                  استمر في استكشاف النظام الشمسي
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  انتقل إلى محطات الرصد التالية أو عُد إلى الشمس المركزية
                </span>
              </div>
            </div>
            <div className="flex items-center gap-space-sm shrink-0">
              <a
                className="px-space-md py-space-sm bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-headline-sm text-title-md rounded-lg transition-colors"
                data-path="kawkab-ouranos"
                href="/planet/uranus"
              >
                أورانوس
              </a>
              <a
                className="px-space-md py-space-sm bg-primary-container text-on-primary-container font-headline-sm text-title-md rounded-lg shadow-md hover:opacity-90 transition-opacity"
                data-path="al-shams"
                href="/sun"
              >
                الشمس المركزية
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

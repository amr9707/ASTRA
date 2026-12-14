// Content for the Milky Way page.

const statIcon = (children) => (
  <svg
    className="w-3.5 h-3.5 text-gold"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const MW_HERO_STATS = [
  {
    label: "نوع وتصنيف المجرة",
    icon: statIcon(
      <>
        <path d="M12 3 4 9l8 6 8-6z" />
        <path d="m4 15 8 6 8-6" />
      </>,
    ),
    value: "حلزونية ضلعية",
    sub: (
      <span className="font-mono" dir="ltr">
        SBbc Barred Spiral
      </span>
    ),
  },
  {
    label: "القطر التقريبي للمجرة",
    icon: statIcon(
      <>
        <rect x="3" y="8" width="18" height="8" rx="1" />
        <path d="M7 8v3M11 8v4M15 8v3M19 8v4" />
      </>,
    ),
    value: "100,000 - 120,000",
    sub: (
      <>
        سنة ضوئية <span className="font-mono">(Light-Years)</span>
      </>
    ),
  },
  {
    label: "عدد النجوم التقديري",
    icon: statIcon(<path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" />),
    value: "100 إلى 400 مليار",
    sub: (
      <span className="font-mono" dir="ltr">
        100 - 400 Billion Stars
      </span>
    ),
  },
  {
    label: "موقع النظام الشمسي",
    icon: statIcon(
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
      </>,
    ),
    value: (
      <>
        ذراع الجبار{" "}
        <span dir="ltr" className="inline-block">
          (Orion)
        </span>
      </>
    ),
    sub: (
      <>
        <span className="font-mono">26,000</span> سنة ضوئية عن المركز
      </>
    ),
  },
  {
    label: "السرعة المدارية",
    icon: statIcon(
      <>
        <path d="M4 16a8 8 0 1 1 16 0" />
        <path d="m12 16 4-5" />
      </>,
    ),
    value: "828,000 كم/ساعة",
    sub: (
      <>
        دورة = <span className="font-mono">230</span> مليون سنة
      </>
    ),
    wide: true,
  },
];

export const ORBIT_FACTS = [
  {
    title: "السنة المجرية الكونية",
    text: "تحتاج الشمس إلى 230 مليون سنة أرضية لإكمال دورة واحدة كاملة حول مركز المجرة.",
    code: "1 Galactic Year = 230 Myr",
  },
  {
    title: "السرعة المذهلة",
    text: "رغم أننا نشعر بالثبات، إلا أننا نسبح بسرعة 230 كم في الثانية الواحدة حول قلب درب التبانة!",
    code: "Velocity ≈ 828,000 km/h",
  },
];

export const BLACK_HOLE_FACTS = [
  {
    title: "الكتلة الخارقة",
    value: "4.15 مليون",
    text: "ضعف كتلة شمسنا مجتمعة في نقطة مفردة متناهية الصغر.",
    icon: (
      <path d="M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9" />
    ),
  },
  {
    title: "نصف قطر أفق الحدث",
    value: "12 مليون كم",
    text: "يتسع داخل مدار كوكب عطارد حول شمسنا، ومع ذلك يتحكم بالمجرة بأسرها.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
      </>
    ),
  },
];

const WIKI = "https://upload.wikimedia.org/wikipedia/commons/thumb";

export const GALLERY = [
  {
    id: "m42",
    image: `${WIKI}/f/f3/Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg/1280px-Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg`,
    alt: "سديم الجبار",
    catalog: "M42 / NGC 1976",
    title: "سديم الجبار",
    titleEn: "(Orion Nebula)",
    text: "حاضنة كونية عملاقة لتوليد النجوم تبعد 1,344 سنة ضوئية عنا، وتعد أقرب مصنع للنجوم الحديثة إلى كوكب الأرض.",
    type: "سديم إشعاعي",
    distance: "1,344 LY",
  },
  {
    id: "m16",
    image: `${WIKI}/6/68/Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg/1280px-Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg`,
    alt: "أعمدة الخلق في سديم النسر",
    catalog: "M16 / Eagle Nebula",
    title: "أعمدة الخلق",
    titleEn: "(Pillars of Creation)",
    text: "أعمدة مهيبة من الغاز والغبار في سديم النسر تمتد على طول 5 سنوات ضوئية، حيث تُصنع النجوم الجديدة في أطرافها.",
    type: "سديم مظلم وانعكاسي",
    distance: "6,500 LY",
  },
  {
    id: "m31",
    image: `${WIKI}/9/98/Andromeda_Galaxy_%28with_h-alpha%29.jpg/1280px-Andromeda_Galaxy_%28with_h-alpha%29.jpg`,
    alt: "مجرة أندروميدا",
    catalog: "M31 / Andromeda",
    title: "مجرة أندروميدا",
    titleEn: "(Andromeda)",
    text: "الجارة الأكبر لمجرتنا ومجرتنا التوأم، تحوي ما يزيد عن تريليون نجم وتقترب منا باستمرار في مسار تصادمي حتمي.",
    type: (
      <>
        مجرة حلزونية{" "}
        <span className="font-mono" dir="ltr">
          SA(s)b
        </span>
      </>
    ),
    distance: "2.5M LY",
  },
  {
    id: "m13",
    image: `${WIKI}/7/74/Messier_13_Hubble_WikiSky.jpg/1280px-Messier_13_Hubble_WikiSky.jpg`,
    alt: "العنقود النجمي M13",
    catalog: "M13 / NGC 6205",
    title: "العناقيد النجمية البراقة",
    titleEn: "(M13)",
    text: "عنقود الجاثي الكروي العظيم: حشد كروي مذهل يضم أكثر من 300,000 نجم قديم متراص في كرة ناصعة القطر.",
    type: (
      <>
        عنقود كروي <span dir="ltr">(Globular)</span>
      </>
    ),
    distance: "22,200 LY",
  },
];

export const COLLISION_TIMELINE = [
  { time: "T + 0.0", suffix: "(الآن)", text: "مسافة 2.5 مليون سنة ضوئية" },
  { time: "T + 4.5", suffix: "مليار سنة", text: "أول اقتراب واختراق للأذرع" },
  {
    time: "T + 7.0",
    suffix: "مليار سنة",
    text: "اندماج كامل بمجرة بيضاوية هائلة",
  },
];

export const ORBIT_PROGRESS = 65; // percent

# أسترا

موقع عربي عن المجموعة الشمسية، مبني بـ React وVite وTailwind CSS. هذه النسخة فيها عطارد والزهرة فقط.

## التشغيل

```bash
npm install
npm run dev
```

ثم افتح الرابط الذي يظهره Vite.

## البناء والمعاينة

```bash
npm run build
npm run preview
```

## الملفات

- `src/App.jsx`: يجمع الهوكات المخصصة ويعرض الصفحة المناسبة.
- `src/hooks/usePlanets.js`: هوك مخصص (custom hook) لجلب بيانات الكواكب (`useState` + `useEffect` + `fetch`).
- `src/hooks/useRoute.js`: هوك مخصص للتنقل بين الصفحات بدون مكتبة Router.
- `src/api/planetsApi.js`: يستدعي `fetch('/api/planets')`.
- `vite.config.js`: الـ Mock API (مكتوب بـ JavaScript، يرد على `GET /api/planets`) + إضافة Tailwind.
- `src/data/planets.js`: بيانات الكواكب التي يرجعها الـ Mock API (بدون ملفات JSON).
- `src/components/`: المكونات (Header, Hero, PlanetCard, PlanetDetails, Footer) — كلها مصمّمة بكلاسات Tailwind.
- `src/index.css`: استيراد Tailwind + ألوان وخط الموقع (`@theme`) + بعض التنسيقات العامة (`@layer base`).
- `public/planets/`: صور الكواكب.

## إضافة كوكب جديد

كل كوكب هو كائن واحد داخل `src/data/planets.js`. انسخ أحد الكائنات الموجودة وغيّر قيمه.

صور الكواكب الثمانية كلها جاهزة ومرفوعة في `public/planets/` (كل واحدة بنفس أسلوب عطارد والزهرة الحالي):

| الكوكب | ملف الصورة |
| --- | --- |
| عطارد | `/planets/mercury.webp` (مستخدم) |
| الزهرة | `/planets/venus.webp` (مستخدم) |
| الأرض | `/planets/earth.webp` |
| المريخ | `/planets/mars.webp` |
| المشتري | `/planets/jupiter.webp` |
| زحل | `/planets/saturn.webp` |
| أورانوس | `/planets/uranus.webp` |
| نبتون | `/planets/neptune.webp` |

لإضافة كوكب، اكتب مسار صورته الجاهزة بالحقل `image`، مثلاً للأرض:

```js
{
  id: 'earth',
  order: 'الثالث',
  name: 'الأرض',
  englishName: 'Earth',
  kind: 'كوكب صخري',
  color: '#4a86a8',
  diameterKm: 12756,
  image: '/planets/earth.webp',
  imageNote: 'الأرض، من خرائط مركبات ناسا',
  tagline: '...',
  description: '...',
  story: '...',
  fact: '...',
  distance: '...',
  year: '...',
  diameter: '...',
},
```

بعدها بتظهر البطاقة والصفحة والمقارنة ورسم الحجم بالصفحة الرئيسية تلقائيًا، وما في داعي لتعديل أي ملف ثاني. إذا تركت `image` فارغًا تظهر دائرة بلون الكوكب من الحقل `color` بدلًا من الصورة.

## مصدر الصور

صور الكواكب مُولّدة من خرائط الأسطح في [Planet Pixel Emporium](https://planetpixelemporium.com/planets.html) لـ James Hastings-Trew، وهي مبنية على صور مركبات ناسا.

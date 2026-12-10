# ASTRA React

واجهة عربية تعليمية لاستكشاف المجموعة الشمسية، مبنية بـ React وVite.

## التشغيل

```bash
npm install
npm run dev
```

ثم افتح الرابط الذي يظهره Vite.

## الفحص والبناء

```bash
npm run check
npm run build
```

## بنية React

- `src/App.jsx`: يدير `useState` للكوكب المحدد وعدد الاختيارات.
- `src/components/Header.jsx`: مكوّن Header يستقبل `activeSection` عبر props.
- `src/components/PlanetCard.jsx`: بطاقة كوكب تستقبل البيانات وcallback الاختيار.
- `src/components/PlanetDetails.jsx`: عرض شرطي للتفاصيل باستخدام conditional rendering.
- `src/components/Footer.jsx`: مكوّن Footer باستخدام props.
- `src/data/planets.js`: بيانات عطارد والزهرة.
- `src/index.css`: تصميم Astra المتجاوب.

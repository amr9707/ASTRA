// Shared navigation and footer content used on every page.

export const MAIN_NAV = [
  { to: '/sun', label: 'الشمس' },
  { to: '/milky-way', label: 'مجرة درب التبانة' },
  { to: '/about', label: 'من نحن' },
];

// Planet pages are not built yet, so these items have no route.
export const PLANETS = [
  { ar: 'عطارد', en: 'Mercury' },
  { ar: 'الزهرة', en: 'Venus' },
  { ar: 'الأرض', en: 'Earth' },
  { ar: 'المريخ', en: 'Mars' },
  { ar: 'المشتري', en: 'Jupiter' },
  { ar: 'زحل', en: 'Saturn' },
  { ar: 'أورانوس', en: 'Uranus' },
  { ar: 'نبتون', en: 'Neptune' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'الكواكب الصخرية',
    links: [
      { label: 'كوكب عطارد (Mercury)' },
      { label: 'كوكب الزهرة (Venus)' },
      { label: 'كوكب الأرض ومساره (Earth)' },
      { label: 'كوكب المريخ الأحمر (Mars)' },
    ],
  },
  {
    title: 'العمالقة الغازية والجليدية',
    links: [
      { label: 'كوكب المشتري (Jupiter)' },
      { label: 'كوكب زحل ذو الحلقات (Saturn)' },
      { label: 'كوكب أورانوس (Uranus)' },
      { label: 'كوكب نبتون الأزرق (Neptune)' },
    ],
  },
  {
    title: 'الأجرام والمجرات',
    links: [
      { label: 'الشمس - نجم المجموعة الشمسية', to: '/sun' },
      { label: 'مجرة درب التبانة وذراع الجبار', to: '/milky-way' },
      { label: 'فريق العمل والأهداف الأكاديمية', to: '/about' },
    ],
  },
];

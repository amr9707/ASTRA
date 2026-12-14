// account اختياري: بدون ما يمرَّر، الهيدر بيشتغل متل ما كان بالضبط.
// لو يوم تمرر (زي بفرع main)، بيبين مكان صغير لحالة الحساب.
function Header({ activeSection = 'home', account }) {
  const linkClasses =
    'text-muted py-1 border-b-2 border-transparent hover:text-ink aria-[current=page]:text-ink aria-[current=page]:border-gold';

  return (
    <header className="border-b border-line bg-bg">
      <div className="w-[min(100%-40px,1040px)] mx-auto flex items-center justify-between min-h-[78px]">
        <a className="block" href="/" aria-label="أسترا">
          <img src="/astra-logo.png" alt="أسترا" className="block h-[46px] w-auto max-sm:h-[38px]" />
        </a>
        <nav aria-label="التنقل الرئيسي" className="flex gap-7 max-sm:gap-3.5 max-sm:text-[15px]">
          <a className={linkClasses} aria-current={activeSection === 'home' ? 'page' : undefined} href="/">الرئيسية</a>
          <a className={linkClasses} aria-current={activeSection === 'planets' ? 'page' : undefined} href="/#planets">الكواكب</a>
          <a className={linkClasses} href="/#compare">المقارنة</a>
          <a className={linkClasses} href="/#about">عن الموقع</a>
        </nav>
        {account && (
          <div className="text-muted text-sm">
            {account.user ? `مرحبًا ${account.user.name}` : 'تسجيل الدخول'}
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;

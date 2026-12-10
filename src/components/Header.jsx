function Header({ activeSection = 'home' }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#home" aria-label="أسترا - الصفحة الرئيسية">
          <img src="/astra-logo.png" alt="أسترا" />
          <span>ASTRA</span>
        </a>
        <nav className="main-nav" aria-label="التنقل الرئيسي">
          <a className={activeSection === 'home' ? 'active' : ''} href="#home">البداية</a>
          <a className={activeSection === 'planets' ? 'active' : ''} href="#planets">الكواكب</a>
          <a className={activeSection === 'about' ? 'active' : ''} href="#about">عن الرحلة</a>
        </nav>
        <a className="nav-cta" href="#planets">ابدأ الاستكشاف <span aria-hidden="true">←</span></a>
      </div>
    </header>
  );
}

export default Header;

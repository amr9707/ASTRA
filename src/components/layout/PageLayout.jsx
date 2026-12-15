import Header from './Header.jsx';
import Footer from './Footer.jsx';
import FooterBar from './FooterBar.jsx';

const THEMES = {
  sun: 'bg-page-sun',
  milky: 'bg-page-milky',
  about: 'bg-page-about',
};

/**
 * Wraps every page with the header, a star-field <main> and a footer.
 * @param {'sun'|'milky'|'about'} theme  page background
 * @param {'full'|'bar'} footer          which footer to show
 */
export default function PageLayout({ theme = 'sun', footer = 'full', children }) {
  return (
    <div className={`min-h-screen ${THEMES[theme] ?? THEMES.sun}`}>
      <Header />
      <main className="stars">
        {theme === "about" ? (
          <div className="max-w-[1340px] mx-auto px-4 md:px-6">{children}</div>
        ) : (
          children
        )}
      </main>
      {footer === 'bar' ? <FooterBar /> : <Footer />}
    </div>
  );
}

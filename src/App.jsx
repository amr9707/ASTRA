import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Hero from './components/Hero.jsx';
import PlanetCard from './components/PlanetCard.jsx';
import PlanetDetails from './components/PlanetDetails.jsx';
import { getPlanets } from './api/planetsApi.js';
import './index.css';

function App() {
  const [planets, setPlanets] = useState([]);
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const [selectionCount, setSelectionCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    getPlanets()
      .then((planetData) => {
        if (isMounted) setPlanets(planetData);
      })
      .catch((error) => {
        if (isMounted) setErrorMessage(error.message);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  function handleSelect(planet) {
    setSelectedPlanet(planet);
    setSelectionCount((previous) => previous + 1);
  }

  function handleClose() {
    setSelectedPlanet(null);
  }

  function handleReset() {
    setSelectedPlanet(null);
    setSelectionCount(0);
  }

  return (
    <div className="site-shell">
      <Header activeSection={selectedPlanet ? 'planets' : 'home'} />
      <main>
        <Hero />
        <section className="planet-section container" id="planets">
          <div className="section-intro"><div><p className="eyebrow">01 / بداية الاستكشاف</p><h2>أول محطتين</h2></div><p>كوكبان صخريان، لكن لكل واحد منهما شخصية مختلفة تماماً.</p></div>
          {isLoading && <p className="empty-message">جاري تحميل الكواكب...</p>}
          {!isLoading && errorMessage && <p className="empty-message">{errorMessage}</p>}
          {!isLoading && !errorMessage && <div className="planet-grid">{planets.map((planet) => <PlanetCard key={planet.id} planet={planet} isSelected={selectedPlanet?.id === planet.id} onSelect={handleSelect} />)}</div>}
          <div className="selection-summary"><span>عدد مرات الاختيار: {selectionCount}</span>{selectionCount > 0 && <button type="button" onClick={handleReset}>إعادة الضبط</button>}</div>
          <PlanetDetails planet={selectedPlanet} onClose={handleClose} />
        </section>
        <section className="about-section container" id="about"><div className="about-mark">✦</div><div><p className="eyebrow">02 / عن أسترا</p><h2>نتعلّم بالدهشة.</h2><p>صُمّمت أسترا لتجعل المعلومات الفلكية أقرب وأوضح. ابدأ من أقرب كوكب للشمس، ثم تابع رحلتك إلى عالم الزهرة المليء بالغيوم والحرارة.</p></div><a className="button button-outline" href="#planets">ابدأ الاستكشاف <span aria-hidden="true">←</span></a></section>
      </main>
      <Footer />
    </div>
  );
}

export default App;

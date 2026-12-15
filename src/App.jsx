import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Hero from './components/Hero.jsx';
import PlanetCard from './components/PlanetCard.jsx';
import PlanetDetails from './components/PlanetDetails.jsx';
import CompareTable from './components/CompareTable.jsx';
import MercuryPage from './components/Mercury.jsx';
import VenusPage from './components/Venus.jsx';
import { usePlanets } from './hooks/usePlanets.js';
import { useRoute } from './hooks/useRoute.js';
import './index.css';

const customPages = {
  mercury: MercuryPage,
  venus: VenusPage,
};

function App() {
  const { planets, isLoading, errorMessage } = usePlanets();
  const { currentPath, navigate } = useRoute();

  const planetId = currentPath.match(/^\/planet\/([^/]+)\/?$/)?.[1];
  const selectedPlanet = planets.find((planet) => planet.id === planetId);
  const selectedIndex = planets.findIndex((planet) => planet.id === planetId);
  const otherPlanet = planets.length > 1 ? planets[(selectedIndex + 1) % planets.length] : null;

  if (planetId) {
    const CustomPage = customPages[planetId];
    if (CustomPage) {
      return (
        <div>
          <Header activeSection="planets" />
          <CustomPage onGoNext={() => navigate(`/planet/${otherPlanet.id}`)} />
          <Footer />
        </div>
      );
    }
    return (
      <div>
        <Header activeSection="planets" />
        <main className="w-[min(100%-40px,1040px)] mx-auto">
          {isLoading && <p className="py-6 text-muted">جاري تحميل معلومات الكوكب...</p>}
          {!isLoading && errorMessage && <p className="py-6 text-muted">{errorMessage}</p>}
          {!isLoading && !errorMessage && selectedPlanet && (
            <PlanetDetails
              planet={selectedPlanet}
              otherPlanet={otherPlanet}
              onBack={() => navigate('/')}
              onSelectOther={() => navigate(`/planet/${otherPlanet.id}`)}
            />
          )}
          {!isLoading && !errorMessage && !selectedPlanet && (
            <div className="py-6 text-muted">
              <p>لم نجد هذا الكوكب.</p>
              <button className="text-muted hover:text-gold" type="button" onClick={() => navigate('/')}>العودة إلى الرئيسية</button>
            </div>
          )}
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Header activeSection="home" />
      <main>
        <Hero planets={planets} />

        <section className="w-[min(100%-40px,1040px)] mx-auto py-14" id="planets">
          <div className="flex items-baseline justify-between gap-4 flex-wrap mb-7">
            <h2 className="m-0 text-[34px] font-bold max-sm:text-[28px]">الكواكب</h2>
            <p className="m-0 text-muted">اضغط على أي كوكب لتفتح صفحته.</p>
          </div>
          {isLoading && <p className="py-6 text-muted">جاري تحميل الكواكب...</p>}
          {!isLoading && errorMessage && <p className="py-6 text-muted">{errorMessage}</p>}
          {!isLoading && !errorMessage && (
            <ul className="grid grid-cols-2 gap-6 list-none m-0 p-0 max-sm:grid-cols-1">
              {planets.map((planet) => (
                <PlanetCard key={planet.id} planet={planet} onSelect={() => navigate(`/planet/${planet.id}`)} />
              ))}
            </ul>
          )}
        </section>

        <section className="w-[min(100%-40px,1040px)] mx-auto py-14" id="compare">
          <div className="flex items-baseline justify-between gap-4 flex-wrap mb-7">
            <h2 className="m-0 text-[34px] font-bold max-sm:text-[28px]">مقارنة سريعة</h2>
            <p className="m-0 text-muted">لاحظ أن الزهرة أبعد عن الشمس، ومع ذلك هي الأسخن.</p>
          </div>
          {!isLoading && !errorMessage && <CompareTable planets={planets} />}
        </section>

        <section className="w-[min(100%-40px,1040px)] mx-auto py-14" id="about">
          <div className="flex items-baseline justify-between gap-4 flex-wrap mb-7">
            <h2 className="m-0 text-[34px] font-bold max-sm:text-[28px]">عن الموقع</h2>
          </div>
          <p className="max-w-[640px] text-muted m-0">مشروع جماعي لعرض معلومات بسيطة عن كواكب المجموعة الشمسية الثمانية، بنفس التصميم والتنسيق لكل كوكب.</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
  useParams,
  Link,
} from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import PlanetCard from "./components/PlanetCard";
import PlanetDetails from "./components/PlanetDetails";
import CompareTable from "./components/CompareTable";
import Earth from "./components/Earth";
import Mars from "./components/Mars";
import Jupiter from "./components/Jupiter";
import Saturn from "./components/Saturn";
import Uranus from "./components/Uranus";
import Neptune from "./components/Neptune";
import Sun from "./pages/SunPage";
import Galaxy from "./pages/MilkyWayPage";
import About from "./pages/AboutPage";
import NotFound from "./pages/NotFoundPage";
import { usePlanets } from "./hooks/usePlanets";
import { useAccount } from "./hooks/useAccount";
import "./index.css";
import "./portal.css";

function Home({ planets, account }) {
  const [filter, setFilter] = useState(
    new URLSearchParams(location.search).has("favorites"),
  );
  const favorites = filter && account.user;
  const list = favorites
    ? planets.filter((p) => account.user.favorites.includes(p.id))
    : planets;
  useEffect(() => {
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);
  return (
    <main>
      <Hero />
      <div className="wrap">
        <section id="planets" className="py-10">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
            <h2 className="text-3xl font-bold">كواكب المجموعة الشمسية</h2>
            {account.user ? (
              <button className="text-gold" onClick={() => setFilter(!filter)}>
                {favorites ? "كل الكواكب" : "المفضلة ♡"}
              </button>
            ) : (
              <span className="text-muted text-sm">
                مرتّبة حسب البعد عن الشمس
              </span>
            )}
          </div>
          {account.error && <p role="alert">{account.error}</p>}
          {!list.length && (
            <p>اضغط على القلب بجانب الكوكب لإضافته إلى المفضلة.</p>
          )}
          <ul className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {list.map((p) => (
              <PlanetCard key={p.id} planet={p} account={account} />
            ))}
          </ul>
        </section>
        <section id="compare" className="py-10">
          <h2 className="text-3xl font-bold mb-6">مقارنة الكواكب</h2>
          <CompareTable planets={planets} />
        </section>
      </div>
    </main>
  );
}
const pages = {
  earth: Earth,
  mars: Mars,
  jupiter: Jupiter,
  saturn: Saturn,
  uranus: Uranus,
  neptune: Neptune,
};
function Details({ planets }) {
  const { id } = useParams();
  const go = useNavigate();
  const index = planets.findIndex((p) => p.id === id);
  const planet = planets[index],
    next = planets[index + 1];
  const Page = pages[id];
  if (!planet) return <NotFound />;
  if (!Page)
    return (
      <main className="wrap">
        <PlanetDetails
          planet={planet}
          otherPlanet={next}
          onBack={() => go("/")}
          onSelectOther={() => go("/planet/" + next.id)}
        />
      </main>
    );
  return (
    <>
      <Page onGoMars={() => go("/planet/mars")} />
      {index < 5 && (
        <div className="wrap flex justify-between py-6 text-gold">
          <Link to={"/planet/" + planets[index - 1].id}>
            → {planets[index - 1].name}
          </Link>
          <Link to={"/planet/" + next.id}>{next.name} ←</Link>
        </div>
      )}
    </>
  );
}
function Portal() {
  const account = useAccount();
  const { planets, isLoading, errorMessage } = usePlanets();
  const { pathname } = useLocation();
  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, behavior: "instant" });
    if (pathname === "/" || pathname.startsWith("/planet/"))
      document.title =
        "أسترا | " +
        (planets.find((p) => pathname === "/planet/" + p.id)?.name ??
          "المجموعة الشمسية");
  }, [pathname, planets]);
  return (
    <>
      <Header account={account} planets={planets} />
      {isLoading ? (
        <p className="wrap">جارٍ التحميل…</p>
      ) : errorMessage ? (
        <p className="wrap">
          تعذّر تحميل الكواكب{" "}
          <button onClick={() => location.reload()}>حاول مجددًا</button>
        </p>
      ) : (
        <Routes>
          <Route
            path="/"
            element={<Home planets={planets} account={account} />}
          />
          <Route path="/planet/:id" element={<Details planets={planets} />} />
          <Route path="/sun" element={<Sun />} />
          <Route path="/milky-way" element={<Galaxy />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      )}
      <footer className="border-t border-line mt-10 py-7">
        <div className="wrap flex justify-between text-sm text-muted">
          <Link to="/">ASTRA | أسترا</Link>
          <Link to="/about">مشروع برمجة الويب ١ · فريق أسترا</Link>
        </div>
      </footer>
    </>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <Portal />
    </BrowserRouter>
  );
}

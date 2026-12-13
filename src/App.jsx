import { useState, useEffect } from "react";
import EarthPage from "./Earth.jsx";
import MarsPage from "./Mars.jsx";
import JupiterPage from "./Jupiter.jsx";
function App() {
  const [page, setPage] = useState("earth");

  // يرجّع الصفحة لفوق كل ما تغيّر الكوكب
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);
  const tabs = [
    { key: "earth", label: "الأرض" },
    { key: "mars", label: "المريخ" },
    { key: "jupiter", label: "المشتري" },
  ];
  return (
    <>
      <div className="flex justify-center gap-3 p-3 bg-black">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setPage(t.key)}
            className={`px-4 py-2 rounded-lg font-bold transition ${
              page === t.key
                ? "bg-yellow-500 text-black"
                : "bg-gray-800 text-yellow-400 hover:bg-gray-700"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {page === "earth" && <EarthPage onGoMars={() => setPage("mars")} />}
      {page === "mars" && <MarsPage onGoJupiter={() => setPage("jupiter")} />}
      {page === "jupiter" && <JupiterPage onGoMars={() => setPage("mars")} />}
    </>
  );
}
export default App;
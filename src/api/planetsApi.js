const PLANETS_ENDPOINT = import.meta.env.VITE_MOCKI_URL || "/api/planets";

export async function getPlanets() {
  const response = await fetch(PLANETS_ENDPOINT);

  if (!response.ok) {
    throw new Error("تعذر تحميل بيانات الكواكب");
  }

  const planets = await response.json();
  const ids = [
    "mercury",
    "venus",
    "earth",
    "mars",
    "jupiter",
    "saturn",
    "uranus",
    "neptune",
  ];
  if (
    !Array.isArray(planets) ||
    ids.some((id, i) => planets[i]?.id !== id) ||
    planets.length !== ids.length
  )
    throw Error("بيانات الكواكب غير مكتملة");
  return planets;
}

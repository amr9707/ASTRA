const PLANETS_ENDPOINT = '/api/planets';

export async function getPlanets() {
  const response = await fetch(PLANETS_ENDPOINT);

  if (!response.ok) {
    throw new Error('تعذر تحميل بيانات الكواكب');
  }

  return response.json();
}

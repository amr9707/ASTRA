function PlanetDetails({ planet, onClose }) {
  if (!planet) {
    return <p className="empty-message">اختر كوكباً من البطاقات لرؤية تفاصيله.</p>;
  }

  return (
    <section className={`planet-details ${planet.id}-details`} aria-live="polite">
      <div className="detail-heading"><div><p className="eyebrow">{planet.number} / {planet.kind}</p><h2>{planet.name} <em>{planet.englishName}</em></h2><p>{planet.description}</p></div><div className={`detail-planet planet-visual ${planet.id}-visual`} aria-hidden="true"><div className="planet-surface" /></div></div>
      <div className="detail-content">
        <div className="fact-list"><div><span>البعد عن الشمس</span><strong>{planet.distance}</strong></div><div><span>طول السنة</span><strong>{planet.year}</strong></div><div><span>القطر</span><strong>{planet.diameter}</strong></div></div>
        <div className="detail-copy"><p>{planet.story}</p><p className="highlight">هل تعلم؟ {planet.fact}</p></div>
      </div>
      <button className="close-details" type="button" onClick={onClose}>إغلاق التفاصيل ×</button>
    </section>
  );
}

export default PlanetDetails;

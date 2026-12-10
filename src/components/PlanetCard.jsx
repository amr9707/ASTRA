function PlanetCard({ planet, isSelected, onSelect }) {
  return (
    <article className={`planet-card ${planet.id}-card ${isSelected ? 'selected' : ''}`}>
      <div className="card-top"><span>{planet.number}</span><span>{planet.kind}</span></div>
      <button className="planet-card-button" type="button" onClick={() => onSelect(planet)} aria-pressed={isSelected}>
        <div className={`planet-visual ${planet.id}-visual`} aria-hidden="true"><div className="planet-surface" /></div>
        <div className="card-info">
          <div><h3>{planet.name} <small>{planet.englishName}</small></h3><p>{planet.tagline}</p></div>
          <span className="round-arrow" aria-hidden="true">↗</span>
        </div>
      </button>
    </article>
  );
}

export default PlanetCard;

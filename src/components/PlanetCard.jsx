import PlanetArt from './PlanetArt.jsx';

function PlanetCard({ planet, onSelect }) {
  return (
    <li className="border border-line rounded-card bg-panel overflow-hidden transition hover:border-muted hover:-translate-y-[3px] motion-reduce:transition-none">
      <a
        className="block"
        href={`/planet/${planet.id}`}
        onClick={(event) => { event.preventDefault(); onSelect(); }}
      >
        <div className="grid place-items-center h-[230px] bg-[radial-gradient(circle_at_50%_45%,#232a38,#171b25)]">
          <PlanetArt id={planet.id} color={planet.color} image={planet.image} size={150} />
        </div>
        <div className="px-[26px] pt-[22px] pb-[26px]">
          <p className="m-0 text-gold text-sm font-semibold">الكوكب {planet.order} · {planet.kind}</p>
          <h3 className="mt-[2px] mb-[6px] text-[26px]">{planet.name} <small>{planet.englishName}</small></h3>
          <p className="mb-3 text-muted">{planet.tagline}</p>
          <span className="text-gold font-semibold">عرض التفاصيل ←</span>
        </div>
      </a>
    </li>
  );
}

export default PlanetCard;

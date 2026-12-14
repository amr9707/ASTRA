import PlanetArt from './PlanetArt.jsx';

// account اختياري: بيخليها تشتغل براحتها لحالها (زي هلق)، وبنفس الوقت
// جاهزة لو يوم انضمت لنظام حسابات/مفضّلة متل يلي بفرع main
function PlanetCard({ planet, onSelect, account }) {
  const isFavorite = Boolean(account?.user?.favorites?.includes(planet.id));

  const handleFavoriteClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    account.request('favorite', { id: planet.id });
  };

  return (
    <li className="relative border border-line rounded-card bg-panel overflow-hidden transition hover:border-muted hover:-translate-y-[3px] motion-reduce:transition-none">
      {account?.user && (
        <button
          type="button"
          className="absolute top-3 end-3 z-10 text-lg text-gold"
          aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
          onClick={handleFavoriteClick}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      )}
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

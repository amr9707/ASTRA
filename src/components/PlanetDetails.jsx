import PlanetArt from "./PlanetArt.jsx";

function PlanetDetails({ planet, otherPlanet, onBack, onSelectOther }) {
  return (
    <article className="pb-18">
      <button
        className="mt-7 p-0 border-0 bg-none text-muted cursor-pointer hover:text-gold"
        type="button"
        onClick={onBack}
      >
        → كل الكواكب
      </button>

      <div className="grid grid-cols-[1.2fr_1fr] items-center gap-12 my-7 mb-10 max-md:grid-cols-1 max-md:gap-8">
        <div>
          <p className="mb-2 text-gold font-semibold text-[15px]">
            الكوكب {planet.order} · {planet.kind}
          </p>
          <h1 className="mb-[10px] text-[56px] font-bold leading-[1.25] max-md:text-[42px]">
            {planet.name} <small>{planet.englishName}</small>
          </h1>
          <p className="m-0 text-muted text-xl">{planet.description}</p>
        </div>
        <figure className="m-0 grid place-items-center gap-[18px] min-h-[360px] p-7 border border-line rounded-[20px] bg-[radial-gradient(circle_at_50%_42%,#232a38,#171b25)] max-md:min-h-[260px] max-md:order-first">
          <PlanetArt
            id={planet.id}
            color={planet.color}
            image={planet.image}
            size={230}
          />
          {planet.imageNote && (
            <figcaption className="text-muted text-[13px] text-center">
              {planet.imageNote}
            </figcaption>
          )}
        </figure>
      </div>

      <dl className="grid grid-cols-3 gap-4 mb-10 max-md:grid-cols-1 max-md:gap-[10px]">
        <div className="px-[22px] py-[18px] border border-line rounded-card bg-panel">
          <dt className="text-muted text-sm">البعد عن الشمس</dt>
          <dd className="m-0 text-[22px] font-bold">{planet.distance}</dd>
        </div>
        <div className="px-[22px] py-[18px] border border-line rounded-card bg-panel">
          <dt className="text-muted text-sm">طول السنة</dt>
          <dd className="m-0 text-[22px] font-bold">{planet.year}</dd>
        </div>
        <div className="px-[22px] py-[18px] border border-line rounded-card bg-panel">
          <dt className="text-muted text-sm">القطر</dt>
          <dd className="m-0 text-[22px] font-bold">{planet.diameter}</dd>
        </div>
      </dl>

      <div className="max-w-[680px]">
        <p>{planet.story}</p>
        <p className="mt-6 px-5 py-4 border-r-[3px] border-gold rounded-tr-lg rounded-br-lg bg-panel">
          <strong className="text-gold">هل تعلم؟</strong> {planet.fact}
        </p>
      </div>

      {otherPlanet && (
        <button
          className="mt-9 px-[22px] py-[10px] border border-line rounded-lg bg-transparent text-ink cursor-pointer hover:border-gold hover:text-gold"
          type="button"
          onClick={onSelectOther}
        >
          الكوكب التالي: {otherPlanet.name} ←
        </button>
      )}
    </article>
  );
}

export default PlanetDetails;

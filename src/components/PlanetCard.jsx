import { Link } from "react-router-dom";
export default function PlanetCard({ planet: p }) {
  return (
    <li className="relative group">
      <Link
        className="planet flex flex-col items-center rounded-2xl border border-line hover:border-gold/70 pt-7 pb-4"
        title={p.tagline}
        to={"/planet/" + p.id}
      >
        <img
          src={p.image}
          alt=""
          className="w-[68%] max-w-28 transition-transform group-hover:scale-110"
        />
        <h3 className="mt-3 text-xl font-bold">{p.name}</h3>
        <span className="text-sm text-muted tracking-wide">
          {p.englishName}
        </span>
      </Link>
    </li>
  );
}

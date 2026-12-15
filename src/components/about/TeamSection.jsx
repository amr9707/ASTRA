import { TEAM } from '../../data/about.jsx';

export default function TeamSection() {
  return (
    <section className="mt-16" aria-labelledby="team-title">
      <h2 id="team-title" className="text-[28px] md:text-[34px] font-extrabold">
        فريق العمل
      </h2>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {TEAM.map((member) => (
          <article key={member.id} className="rounded-xl border border-white/10 bg-ink-navy p-6 text-center">
            <h3 className="text-[18px] font-bold">{member.name}</h3>
            <p className="mt-1 text-[14px] text-gold-bright">{member.role}</p>
            <p className="mt-4 text-[13px] text-white/55">
              الرقم الجامعي: <span className="font-mono text-white/80" dir="ltr">{member.id}</span>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

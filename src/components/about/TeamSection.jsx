import { TEAM } from "../../data/about.jsx";
import { NodeTag } from "./AboutIntro.jsx";

function MemberCard({ member }) {
  return (
    <article className="member-card rounded-2xl glass border border-white/5 p-6 flex flex-col">
      <span
        className={`w-14 h-14 rounded-full border flex items-center justify-center text-[24px] font-extrabold ${member.accent.avatar}`}
        aria-hidden="true"
      >
        {member.initial}
      </span>
      <h3 className="mt-4 text-[20px] font-extrabold">{member.name}</h3>
      <div
        className={`mt-1 text-[13px] font-bold text-right ${member.accent.text}`}
        dir="ltr"
      >
        {member.role}
      </div>
      <p className="mt-3 text-[13px] leading-[1.9] text-white/65">
        {member.bio}
      </p>
      <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between text-[12px]">
        <span className="text-white/50">الرقم الجامعي</span>
        <span className="font-mono font-bold text-white/80" dir="ltr">
          {member.id}
        </span>
      </div>
    </article>
  );
}

export default function TeamSection() {
  return (
    <>
      {/* Divider */}
      <div className="relative mt-14 md:mt-20 flex justify-center">
        <div className="absolute inset-x-0 top-1/2 h-px bg-white/5" />
        <NodeTag className="relative px-4 py-1.5 bg-[#151722] text-[11px]" />
      </div>

      <section className="mt-12 md:mt-16" aria-labelledby="team-title">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 xl:gap-10">
          <div>
            <div className="text-[13px] font-bold text-cyan-300">
              فريق العمل والابتكار
            </div>
            <h2
              id="team-title"
              className="mt-2 text-[30px] md:text-[42px] xl:text-[46px] font-extrabold leading-tight text-cyan-100"
            >
              طلبة هندسة وبرمجة النظام
            </h2>
          </div>
          <p className="max-w-[470px] text-[14px] md:text-[15px] leading-[1.9] text-white/65">
            نخبة من طلاب كلية علوم الحاسب، عملوا بروح الفريق الواحد على مدار
            الفصل الدراسي لتحويل أفكار استكشاف الفضاء إلى منصة واقعية متطورة.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {TEAM.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      </section>
    </>
  );
}

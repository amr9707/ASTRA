import { Link } from "react-router-dom";
export default function PlanetOverview({
  name,
  hero,
  stats,
  features,
  question,
  topic,
  moon,
  facts,
  next,
}) {
  return (
    <div className="min-h-screen bg-black text-white">
      <section
        id="home"
        className="relative min-h-[480px] flex items-center px-8 md:px-20 py-16 overflow-hidden isolate"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-cover bg-center"
          style={{ backgroundImage: "url(" + hero.image + ")", ...hero.style }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-l from-black via-black/55 to-transparent max-md:bg-black/30"
        />
        <div className="max-w-xl text-right">
          <p className="text-yellow-400 mb-3">{hero.label}</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            كوكب {name}
            <span className="text-yellow-400 text-2xl block mt-2">
              {hero.subtitle}
            </span>
          </h1>
          <p className="text-gray-200 mb-7">{hero.description}</p>
          <a
            href="#features"
            className="inline-block bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-7 py-3 rounded-lg"
          >
            {hero.button}
          </a>
        </div>
      </section>
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 px-6 md:px-12 py-10">
        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-gray-900 border border-white/10 rounded-xl p-5 text-center"
          >
            <p className="text-gray-400 text-sm mb-3">{item.title}</p>
            <h3 className="text-yellow-400 text-xl font-bold">
              <bdi>{item.value}</bdi>
            </h3>
          </div>
        ))}
      </section>
      <section id="features" className="px-6 md:px-12 py-14">
        <div className="text-right mb-10">
          <p className="text-yellow-400  mb-2">اكتشف أسرار كوكب {name}</p>
          <h2 className="text-3xl font-bold">{question}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((item) => (
            <div
              key={item.title}
              className="bg-gray-900 border border-white/10 rounded-xl p-6 text-right hover:border-yellow-500 "
            >
              <div className="text-3xl mb-5">{item.icon}</div>
              <h3 className="text-lg font-bold text-yellow-400 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="grid md:grid-cols-2 gap-8 items-center px-6 md:px-12 py-14">
        <div className="text-right">
          <p className="text-yellow-400 mb-3">معلومات عن كوكب {name}</p>
          <h2 className="text-3xl font-bold mb-5">{topic.title}</h2>
          <p className="text-gray-300  mb-6">{topic.description}</p>
          <div className="space-y-5">
            {topic.bars.map(({ label, value, color }) => (
              <div key={label}>
                <div className="flex justify-between mb-2">
                  <span className="text-yellow-400" dir="ltr">
                    {value}%
                  </span>
                  <span>{label}</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full">
                  <div
                    className={"h-2 rounded-full " + color}
                    style={{ width: value + "%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <img
          src={topic.image}
          alt={topic.title}
          className="w-full h-[350px] object-cover rounded-2xl"
        />
      </section>
      <section
        id="moon"
        className="grid md:grid-cols-2 gap-10 items-center px-6 md:px-12 py-16 bg-slate-900"
      >
        <img
          src={moon.image}
          alt={moon.title}
          className="w-full h-[300px] object-cover rounded-full max-w-[300px]"
        />
        <div className="text-right">
          <p className="text-yellow-400 mb-3">{moon.label}</p>
          <h2 className="text-3xl font-bold mb-5">{moon.title}</h2>
          <p className="text-gray-300 ">{moon.description}</p>
        </div>
      </section>
      <section id="facts" className="px-6 md:px-12 py-16">
        <div className="text-right mb-10">
          <p className="text-yellow-400 mb-2">معلومات علمية مميزة</p>
          <h2 className="text-3xl font-bold">
            حقائق وأرقام قياسية تميز {name}
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {facts.map((fact, index) => (
            <div
              key={fact.title}
              className="bg-gray-900 border border-white/10 rounded-xl p-7 text-right"
            >
              <span className="text-4xl text-yellow-500 font-bold">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-bold my-4">{fact.title}</h3>
              <p className="text-gray-400 leading-7">{fact.description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-6 md:mx-12 my-12 p-8 md:p-12 rounded-2xl bg-slate-800 grid md:grid-cols-2 gap-8 items-center">
        <img
          src={next.image}
          alt={next.name}
          className="w-full h-[250px] object-cover object-bottom rounded-xl"
        />
        <div className="text-right">
          <p className="text-yellow-400 mb-3">هل أنت مستعد للمغامرة؟</p>
          <h2 className="text-3xl font-bold mb-5">
            هل أنت مستعد لمغادرة {name} نحو {next.name}؟
          </h2>
          <p className="text-gray-300  mb-6">{next.description}</p>
          <Link
            to={next.path}
            className="inline-block bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold "
          >
            استكشف {next.name}
          </Link>
        </div>
      </section>
    </div>
  );
}

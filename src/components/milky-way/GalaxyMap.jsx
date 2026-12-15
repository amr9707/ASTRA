import { ORBIT_FACTS } from "../../data/milkyWay.jsx";
import { CompassIcon } from "../Icons.jsx";

// Spiral arm paths for the top-down map (two main arms in teal, two minor arms in violet)
const ARMS = [
  {
    color: "#0f8790",
    width: 5,
    d: "M283 228 L283 231 L281 233 L280 236 L278 238 L275 240 L272 242 L268 244 L264 245 L260 246 L255 246 L249 245 L244 243 L238 241 L233 238 L228 234 L223 228 L218 222 L215 214 L213 206 L212 197 L212 187 L214 177 L218 166 L224 156 L232 145 L243 135 L256 126 L271 118 L289 112 L308 109 L329 107 L352 109 L376 115 L400 124 L425 137 L448 154",
  },
  {
    color: "#0f8790",
    width: 5,
    d: "M257 212 L257 209 L259 207 L260 204 L262 202 L265 200 L268 198 L272 196 L276 195 L280 194 L285 194 L291 195 L296 197 L302 199 L307 202 L312 206 L317 212 L322 218 L325 226 L327 234 L328 243 L328 253 L326 263 L322 274 L316 284 L308 295 L297 305 L284 314 L269 322 L251 328 L232 331 L211 333 L188 331 L164 325 L140 316 L115 303 L92 286",
  },
  {
    color: "#6e5a8f",
    width: 4,
    d: "M261 232 L259 232 L256 231 L254 230 L252 228 L249 226 L247 224 L246 221 L244 218 L243 215 L242 211 L242 207 L243 203 L244 198 L245 194 L248 189 L251 185 L256 181 L261 177 L267 173 L274 170 L281 168 L290 167 L299 166 L309 167 L319 169 L329 173 L339 177 L350 184 L359 192 L368 202 L376 214 L383 227 L388 242 L391 258 L392 275 L391 294",
  },
  {
    color: "#6e5a8f",
    width: 4,
    d: "M279 208 L281 208 L284 209 L286 210 L288 212 L291 214 L293 216 L294 219 L296 222 L297 225 L298 229 L298 233 L297 237 L296 242 L295 246 L292 251 L289 255 L284 259 L279 263 L273 267 L266 270 L259 272 L250 273 L241 274 L231 273 L221 271 L211 267 L201 263 L190 256 L181 248 L172 238 L164 226 L157 213 L152 198 L149 182 L148 165 L149 146",
  },
];

export function MapSvg() {
  return (
    <svg
      viewBox="0 0 540 440"
      className="w-full h-auto block"
      role="img"
      aria-label="مخطط أذرع مجرة درب التبانة وموقع المجموعة الشمسية"
    >
      <defs>
        <radialGradient id="core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd58a" stopOpacity=".55" />
          <stop offset="100%" stopColor="#ffd58a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* guide rings */}
      <g fill="none" stroke="#ffffff" strokeOpacity=".12">
        <circle cx="270" cy="220" r="60" />
        <circle cx="270" cy="220" r="110" />
        <circle cx="270" cy="220" r="185" strokeDasharray="3 5" />
      </g>
      <circle cx="270" cy="220" r="70" fill="url(#core)" />

      {/* slowly rotating arms */}
      <g className="map-arms" fill="none" strokeLinecap="round">
        {ARMS.map((arm) => (
          <path
            key={arm.d.slice(0, 12)}
            stroke={arm.color}
            strokeWidth={arm.width}
            d={arm.d}
          />
        ))}
      </g>

      {/* Galactic core: Sgr A* */}
      <circle cx="270" cy="220" r="11" fill="#f2b45a" />
      <circle cx="270" cy="220" r="5" fill="#1a1208" />
      <text
        x="250"
        y="200"
        textAnchor="end"
        fill="#f2b45a"
        fontSize="12"
        fontWeight="700"
        fontFamily="Tajawal"
      >
        الرامي أ* (المركز)
      </text>

      {/* Solar system marker (fixed, on the Orion spur) */}
      <line
        x1="190"
        y1="256"
        x2="150"
        y2="320"
        stroke="#d9a858"
        strokeWidth="1.4"
      />
      <circle
        className="pulse"
        cx="190"
        cy="256"
        r="15"
        fill="#5fd0dc"
        fillOpacity=".25"
      />
      <circle cx="190" cy="256" r="6" fill="#e6fbff" />
      <text
        x="150"
        y="336"
        textAnchor="middle"
        fill="#e3b46b"
        fontSize="12"
        fontWeight="700"
        fontFamily="Tajawal"
      >
        مجموعتنا الشمسية (الأرض)
      </text>
      <text
        x="150"
        y="352"
        textAnchor="middle"
        fill="#ffffff"
        fillOpacity=".6"
        fontSize="9"
        fontFamily="JetBrains Mono"
        direction="ltr"
      >
        SOLAR SYSTEM - ORION SPUR
      </text>
    </svg>
  );
}

export default function GalaxyMap() {
  return (
    <section className="mt-14 md:mt-24 grid grid-cols-1 xl:grid-cols-[1fr_1fr] gap-8 xl:gap-12 items-center">
      {/* Text (right in RTL) */}
      <div>
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1e1d2a] border border-white/5 text-[12px] text-[#e3b46b]">
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4M11 8v6M8 11h6" />
          </svg>
          الموقع الكوني الدقيق
        </span>
        <h2 className="mt-4 text-[28px] md:text-[40px] xl:text-[44px] font-extrabold leading-[1.3]">
          أين تقع مجموعتنا الشمسية في مجرة درب التبانة؟
        </h2>
        <p className="mt-5 text-[16px] md:text-[17px] leading-[1.9] text-white/85">
          لسنا في مركز المجرة الصاخب والممتلئ بالإشعاعات القاتلة، ولا في أطرافها
          المعزولة المظلمة؛ بل في موقع استثنائي محمي يعرف بـ{" "}
          <span className="text-gold font-bold">
            ذراع الجبار{" "}
            <span dir="ltr" className="inline-block">
              (Orion Spur)
            </span>
          </span>
          .
        </p>
        <p className="mt-4 text-[15px] leading-[1.95] text-white/70">
          تبعد شمسنا حوالي 26,000 سنة ضوئية عن الثقب الأسود العملاق في المركز.
          تقع في منطقة صالحة للسكن المجرّي، حيث الكثافة النجمية معتدلة ومعدل
          انفجارات السوبرنوفا منخفض جداً، ما سمح للحياة على كوكب الأرض بالنمو
          والاستقرار على مدى مليارات السنين.
        </p>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ORBIT_FACTS.map((fact) => (
            <div
              key={fact.title}
              className="rounded-xl bg-space-card border border-white/5 px-5 py-5"
            >
              <h3 className="text-[17px] font-bold text-[#e3b46b]">
                {fact.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.95] text-white/70">
                {fact.text}
              </p>
              <div
                className="mt-3 font-mono text-[12px] text-white/45 text-right"
                dir="ltr"
              >
                {fact.code}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Map (left in RTL) */}
      <div className="rounded-2xl bg-space-card border border-white/5 p-5 md:p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="flex items-center gap-2 text-[16px] md:text-[18px] font-bold text-[#e3b46b]">
            <CompassIcon />
            المخطط الإحداثي لأذرع المجرة
          </h3>
          <span
            className="font-mono text-[10px] md:text-[11px] font-bold tracking-wider text-white/45"
            dir="ltr"
          >
            TOP-DOWN VECTOR MAP
          </span>
        </div>

        <div className="relative mt-4 rounded-xl bg-[#080a10] border border-white/5 overflow-hidden">
          <MapSvg />
          <div className="m-3 mt-0 sm:m-0 sm:absolute sm:left-3 sm:bottom-3 rounded-lg bg-[#121722]/95 border border-white/10 px-3.5 py-2.5 text-right">
            <div className="text-[12px] font-bold text-teal-glow">
              مسافة الأمان الكوني
            </div>
            <div
              className="mt-0.5 font-mono text-[13px] font-bold text-white/90"
              dir="ltr"
            >
              26,000 LY to Galactic Core
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-[12px] text-white/65">
            الأذرع الرئيسية: فرساوس، الترس-الصليب، قنطورس، رامي القوس
          </span>
          <span className="font-mono text-[12px] font-bold text-gold" dir="ltr">
            ZONE: GOLDILOCKS
          </span>
        </div>
      </div>
    </section>
  );
}

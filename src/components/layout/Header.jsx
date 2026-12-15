import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MAIN_NAV, PLANETS } from '../../data/site.js';
import useClickOutside from '../../hooks/useClickOutside.js';
import { AstraLogo, ChevronDownIcon, CloseIcon, MenuIcon, UserIcon } from '../Icons.jsx';

const ACTIVE_PILL =
  'px-5 py-2 rounded-lg bg-[#c9a063] text-[#1a1208] font-bold border border-[#e2bd80]/60';

const desktopLinkClass = ({ isActive }) =>
  isActive ? `${ACTIVE_PILL} shadow-[0_0_14px_rgba(201,160,99,.25)]` : 'hover:text-white';

const mobileLinkClass = ({ isActive }) =>
  isActive ? `my-1 self-start ${ACTIVE_PILL}` : 'py-2.5 hover:text-white';

function PlanetsDropdown() {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  useClickOutside(wrapperRef, close, open);

  return (
    <div className="relative" ref={wrapperRef}>
      <button
        type="button"
        className="flex items-center gap-2 hover:text-white"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
      >
        الكواكب
        <ChevronDownIcon className={`w-3 h-3 opacity-70 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute top-full right-0 mt-4 w-56 rounded-xl bg-[#14121d] border border-white/10 shadow-2xl py-2 text-[15px]">
          {PLANETS.map((p) => (
            <a key={p.en} href="#" className="block px-4 py-2 hover:bg-white/5" onClick={close}>
              كوكب {p.ar} ({p.en})
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function MobileMenu() {
  const [planetsOpen, setPlanetsOpen] = useState(false);

  return (
    <div className="xl:hidden border-t border-white/5 bg-ink-nav">
      <nav className="max-w-[1340px] mx-auto px-4 md:px-6 py-3 flex flex-col text-[16px] text-white/85 font-medium">
        <Link to="/" className="py-2.5 hover:text-white">الرئيسية</Link>
        <button
          type="button"
          className="py-2.5 flex items-center justify-between hover:text-white"
          aria-expanded={planetsOpen}
          onClick={() => setPlanetsOpen((v) => !v)}
        >
          الكواكب
          <ChevronDownIcon className={`w-3 h-3 opacity-70 transition-transform ${planetsOpen ? 'rotate-180' : ''}`} />
        </button>
        {planetsOpen && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 pr-4 pb-2 text-[14px] text-white/70">
            {PLANETS.map((p) => (
              <a key={p.en} href="#" className="py-1.5 hover:text-white">
                كوكب {p.ar} ({p.en})
              </a>
            ))}
          </div>
        )}
        {MAIN_NAV.map((item) => (
          <NavLink key={item.to} to={item.to} className={mobileLinkClass}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu after navigating to another page
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="bg-ink-nav border-b border-white/5 sticky top-0 z-50">
      <div className="max-w-[1340px] mx-auto px-4 md:px-6 h-[64px] xl:h-[78px] flex items-center justify-between xl:grid xl:grid-cols-[1fr_auto_1fr]">
        {/* Logo (right side in RTL) */}
        <Link to="/" className="flex items-center gap-3 xl:gap-4 xl:justify-self-start">
          <AstraLogo className="hidden sm:block h-9 w-9" />
          <div className="leading-tight">
            <div className="text-[18px] xl:text-[21px] font-extrabold tracking-tight">ASTRA | أسترا</div>
            <div className="text-[11px] text-white/70 mt-0.5">بوابة استكشاف الفضاء</div>
          </div>
        </Link>

        {/* Desktop links */}
        <nav className="hidden xl:flex items-center gap-11 text-[17px] text-white/85 font-medium">
          <Link to="/" className="hover:text-white">الرئيسية</Link>
          <PlanetsDropdown />
          {MAIN_NAV.map((item) => (
            <NavLink key={item.to} to={item.to} className={desktopLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Badge, avatar and mobile toggle (left side in RTL) */}
        <div className="flex items-center gap-3 xl:gap-4 xl:justify-self-end">
          <span className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#141a26] border border-white/5 text-[12px] text-white/80">
            <span className="w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_6px_#67e8f9]" />
            مشروع برمجة الويب 1
          </span>
          <button
            type="button"
            aria-label="الحساب"
            className="w-10 h-10 xl:w-11 xl:h-11 rounded-full bg-gold flex items-center justify-center text-[#5a3d12]"
          >
            <UserIcon className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'القائمة'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-white/85"
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {mobileOpen && <MobileMenu />}
    </header>
  );
}

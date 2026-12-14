import { NavLink, useLocation } from "react-router-dom";
import { useRef, useState } from "react";
import useClickOutside from "../hooks/useClickOutside";
import Account from "./Account";
import { MAIN_NAV } from "../data/site";
export default function Header({ account, planets = [] }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const header = useRef(null);
  const { pathname } = useLocation();
  function close() {
    setOpen(false);
    setExpanded(false);
  }
  useClickOutside(header, close, open || expanded);
  return (
    <header
      ref={header}
      className="relative z-30 bg-[#08070e] border-b border-line"
    >
      <div className="wrap flex items-center justify-between h-20 gap-3">
        <a href="/" className="w-32 max-sm:w-24">
          <img
            className="w-full h-16 object-cover"
            src="/astra-logo.png"
            alt="أسترا"
          />
        </a>
        <nav
          onClick={(event) => {
            if (event.target.closest("a")) close();
          }}
          className={
            (open ? "flex" : "hidden") +
            " lg:flex max-lg:absolute max-lg:top-20 max-lg:inset-x-0 max-lg:bg-panel max-lg:p-6 max-lg:flex-col max-lg:max-h-[calc(100dvh-5rem)] max-lg:overflow-auto items-center gap-7 font-semibold text-[15px]"
          }
        >
          <NavLink to="/">الرئيسية</NavLink>
          <div
            className="relative"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget))
                setExpanded(false);
            }}
          >
            <button
              className={
                "mx-auto flex items-center gap-1 hover:text-gold " +
                (pathname.startsWith("/planet/") ? "active" : "")
              }
              aria-expanded={expanded}
              aria-controls="planet-links"
              onClick={() => setExpanded(!expanded)}
            >
              الكواكب
              <span aria-hidden="true" className="material-symbols-outlined">
                expand_more
              </span>
            </button>
            <div
              id="planet-links"
              hidden={!expanded}
              className="lg:absolute lg:right-0 mt-3 w-56 rounded-xl border border-line bg-panel p-2 text-sm shadow-xl"
            >
              <a className="block px-3 py-2 text-gold" href="/#planets">
                جميع الكواكب
              </a>
              {planets.map((planet) => (
                <NavLink
                  key={planet.id}
                  to={"/planet/" + planet.id}
                  className="flex justify-between rounded-lg px-3 py-2 hover:bg-panel-2"
                >
                  <span>{planet.name}</span>
                  <span lang="en" className="text-muted">
                    {planet.englishName}
                  </span>
                </NavLink>
              ))}
            </div>
          </div>
          {MAIN_NAV.map((n) => (
            <NavLink key={n.to} to={n.to}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {account && <Account account={account} />}
          <button
            aria-label="القائمة"
            aria-expanded={open}
            className="lg:hidden"
            onClick={() => (open ? close() : setOpen(true))}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}

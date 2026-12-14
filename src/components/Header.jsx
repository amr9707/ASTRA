import { NavLink } from "react-router-dom";
import { useState } from "react";
import Account from "./Account";
import { MAIN_NAV } from "../data/site";
export default function Header({ account }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="relative z-30 bg-[#08070e] border-b border-line">
      <div className="wrap flex items-center justify-between h-20 gap-3">
        <a href="/" className="w-32 max-sm:w-24">
          <img
            className="w-full h-16 object-cover"
            src="/astra-logo.png"
            alt="أسترا"
          />
        </a>
        <nav
          onClick={() => setOpen(false)}
          className={
            (open ? "flex" : "hidden") +
            " lg:flex max-lg:absolute max-lg:top-20 max-lg:inset-x-0 max-lg:bg-panel max-lg:p-6 max-lg:flex-col items-center gap-7 font-semibold text-[15px]"
          }
        >
          <NavLink to="/">الرئيسية</NavLink>
          <a
            className={location.pathname.startsWith("/planet/") ? "active" : ""}
            href="/#planets"
          >
            الكواكب
          </a>
          {MAIN_NAV.map((n) => (
            <NavLink key={n.to} to={n.to}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Account account={account} />
          <button
            aria-label="القائمة"
            aria-expanded={open}
            className="lg:hidden"
            onClick={() => setOpen(!open)}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}

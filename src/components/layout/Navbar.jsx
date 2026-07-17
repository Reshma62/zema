import { useState } from "react";
import { Link, NavLink } from "react-router";
import { NAV_LINKS } from "../../data/site.js";

/** Minimal inline icons (search / account / bag / burger / close) */
const Icon = ({ path, className = "h-5 w-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {path}
  </svg>
);

const icons = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6" />
    </>
  ),
  bag: (
    <>
      <path d="M6 8h12l-1 13H7L6 8Z" />
      <path d="M9 8a3 3 0 1 1 6 0" />
    </>
  ),
  burger: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12M18 6 6 18" />
    </>
  ),
};

/**
 * Sticky site header: logo, centered nav (desktop),
 * action icons and a slide-down menu on mobile.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-linen bg-cream/95 backdrop-blur px-[1.5rem] md:px-[6rem]">
      <div className="wrap flex items-center justify-between py-[clamp(0.75rem,1.5vw,1.1rem)]">
        {/* Logo */}
        <Link to="/" className="font-display text-[1.5rem] tracking-[0.2em]">
          ZEMA
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-[clamp(1rem,2.5vw,2.25rem)] lg:flex">
          {NAV_LINKS.map(({ label, href }) => (
            <NavLink
              key={label}
              to={href}
              className="text-[0.875rem] text-stone transition-colors hover:text-gold"
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Action icons */}
        <div className="flex items-center gap-4 text-ink">
          <button
            aria-label="Search"
            className="transition-colors hover:text-gold"
          >
            <Icon path={icons.search} />
          </button>
          <button
            aria-label="Account"
            className="hidden transition-colors hover:text-gold sm:block"
          >
            <Icon path={icons.user} />
          </button>
          <button
            aria-label="Cart"
            className="transition-colors hover:text-gold"
          >
            <Icon path={icons.bag} />
          </button>
          {/* Mobile menu toggle */}
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden"
          >
            <Icon
              path={open ? icons.close : icons.burger}
              className="h-6 w-6"
            />
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {open && (
        <nav className="border-t border-linen bg-cream lg:hidden">
          <ul className="wrap flex flex-col py-2">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <NavLink
                  to={href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-linen/60 py-3 text-sm tracking-wide text-stone last:border-0 hover:text-gold"
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

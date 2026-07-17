import { Link } from "react-router";
import { FOOTER_LINKS } from "../../data/site.js";

/**
 * Site footer: brand blurb, link columns, newsletter form
 * and a bottom legal strip.
 */
export default function Footer() {
  return (
    <footer className="border-t border-linen bg-sand section">
      {/* Main grid */}
      <div className="wrap  grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        {/* Brand */}
        <div>
          <Link to="/" className="font-display text-xl tracking-[0.2em]">
            ZEMA
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone">
            Modern luxury jewelry, crafted with excellence and designed to be
            worn every day.
          </p>
        </div>

        {/* Link columns */}
        {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
          <nav key={heading} aria-label={heading}>
            <h3 className="kicker mb-4">{heading}</h3>
            <ul className="space-y-2">
              {links.map((label) => (
                <li key={label}>
                  <Link
                    to="/"
                    className="text-sm text-stone transition-colors hover:text-gold"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* Newsletter */}
        <div>
          <h3 className="kicker mb-4">20% Off Your First Purchase</h3>
          <p className="mb-4 text-sm text-stone">
            Special offers for subscribers. Don't miss out on future offers, new
            arrivals &amp; expert fashion tips.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex max-w-sm border border-ink/40"
          >
            <input
              type="email"
              required
              placeholder="Email address"
              aria-label="Email address"
              className="w-full bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-stone/70"
            />
            <button
              type="submit"
              className="shrink-0 bg-ink px-4 text-[0.65rem] tracking-[0.2em] uppercase text-cream transition-colors hover:bg-gold"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Legal strip */}
      <div className="border-t border-linen">
        <div className="wrap flex flex-col items-center justify-between gap-3 py-5 sm:flex-row">
          <p className="text-xs text-stone">
            © {new Date().getFullYear()} Zema. All rights reserved.
          </p>
          <div className="flex gap-5 text-xs tracking-widest text-stone">
            {["X", "F", "IG", "YT"].map((s) => (
              <a
                key={s}
                href="#"
                aria-label={s}
                className="transition-colors hover:text-gold"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

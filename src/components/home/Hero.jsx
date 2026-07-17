import { Link } from "react-router";
import { HERO } from "../../data/site.js";

/**
 * Full-width hero with a background photo, dark overlay
 * and left-aligned headline + CTA.
 */
export default function Hero() {
  return (
    <section
      className="relative flex min-h-[clamp(3rem,60vh,34rem)] md:min-h-[45rem] items-center bg-sand bg-cover bg-center px-[1.5rem] md:px-[6rem]"
      style={{ backgroundImage: `url(${HERO.image})` }}
    >
      {/* Legibility overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-ink/30 to-transparent" />

      <div className="wrap relative z-10 py-[clamp(3rem,8vw,6rem)]">
        <p className="kicker mb-3 text-cream/90">{HERO.kicker}</p>
        <h1 className="max-w-[14ch] font-display text-[3rem] leading-tight text-cream">
          {HERO.title}
        </h1>
        <Link to="/" className="btn btn-light mt-[clamp(1.25rem,3vw,2rem)]">
          {HERO.cta}
        </Link>
      </div>
    </section>
  );
}

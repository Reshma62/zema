import { Link } from "react-router";
import { PROMOS } from "../../data/site.js";

/** Two wide photo banners with centered copy and CTA. */
export default function PromoBanners() {
  return (
    <section className="section pt-0">
      <div className="wrap grid gap-[clamp(0.75rem,2vw,1.5rem)] lg:grid-cols-2">
        {PROMOS.map(({ id, kicker, title, cta, image }) => (
          <article
            key={id}
            className="relative flex min-h-[clamp(14rem,32vw,20rem)] items-center overflow-hidden bg-cover bg-center"
            style={{ backgroundImage: `url(${image})` }}
          >
            <div className="absolute inset-0 bg-ink/35" />
            <div className="relative z-10 w-full px-[clamp(1.25rem,3vw,2.5rem)] text-center">
              <p className="kicker mb-2 text-cream/85">{kicker}</p>
              <h3 className="mx-auto max-w-[18ch] font-display text-[1.75rem] leading-snug text-cream">
                {title}
              </h3>
              <Link to="/" className="btn btn-light mt-5">
                {cta}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

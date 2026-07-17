import { Link } from "react-router";
import Img from "../common/Img.jsx";
import { DISCOVER, STATS } from "../../data/site.js";

/**
 * Editorial strip: photo — copy — photo, followed by brand stats.
 */
export default function Discover() {
  return (
    <section className="section bg-sand">
      <div className="wrap">
        {/* 3-column editorial row */}
        <div className="grid items-center gap-[clamp(1.5rem,3vw,2.5rem)] md:grid-cols-3">
          <Img
            src={DISCOVER.imageLeft}
            alt="Hands wearing modern gold rings"
            className="aspect-[4/5] w-full object-cover"
          />

          <div className="order-first text-center md:order-none md:text-left">
            <h2 className="heading">
              Find something new in every{" "}
              <span className="text-gold">Zema</span> collection
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone">{DISCOVER.text}</p>
            <Link to="/" className="btn mt-6">
              {DISCOVER.cta}
            </Link>
          </div>

          <Img
            src={DISCOVER.imageRight}
            alt="Model wearing layered necklaces"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>

        {/* Stats */}
        <div className="mt-[clamp(2rem,4vw,3rem)] grid gap-8 border-t border-linen pt-[clamp(1.5rem,3vw,2.5rem)] sm:grid-cols-2">
          {STATS.map(({ value, label }) => (
            <div key={value} className="text-center sm:text-left">
              <p className="font-display text-[2.5rem] text-gold">{value}</p>
              <p className="mt-1 text-sm text-stone">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

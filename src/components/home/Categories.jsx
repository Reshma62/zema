import { Link } from "react-router";
import SectionHeading from "../common/SectionHeading.jsx";
import Img from "../common/Img.jsx";
import { CATEGORIES } from "../../data/site.js";

/** Four category tiles with a hover zoom and name overlay. */
export default function Categories() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHeading kicker="Endless Options" title="Our Categories" />

        <div className="grid grid-cols-2 gap-[clamp(0.75rem,2vw,1.5rem)] lg:grid-cols-4">
          {CATEGORIES.map(({ id, name, image }) => (
            <Link key={id} to="/" className="group relative block overflow-hidden">
              <Img
                src={image}
                alt={`${name} category`}
                className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Name badge */}
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-cream/90 px-4 py-1.5 text-[0.65rem] tracking-[0.25em] uppercase text-ink backdrop-blur-sm">
                {name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

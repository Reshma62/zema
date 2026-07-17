import { Link } from "react-router";
import SectionHeading from "../common/SectionHeading.jsx";
import Img from "../common/Img.jsx";
import { ARTICLES } from "../../data/site.js";

/** Latest blog articles — three cards with photo, title and date. */
export default function Articles() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHeading kicker="Our Blogs" title="Latest Articles" />

        <div className="grid gap-[clamp(1rem,2.5vw,2rem)] sm:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map(({ id, title, date, image }) => (
            <Link key={id} to="/" className="group block">
              <div className="overflow-hidden">
                <Img
                  src={image}
                  alt={title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 font-display text-[1.125rem] leading-snug transition-colors group-hover:text-gold">
                {title}
              </h3>
              <time className="mt-1 block text-xs text-stone">{date}</time>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

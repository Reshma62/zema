import Img from "../common/Img.jsx";
import { TESTIMONIAL } from "../../data/site.js";

/** Photo + customer review split section. */
export default function Testimonial() {
  const { heading, quote, author, location, image } = TESTIMONIAL;

  return (
    <section className="section">
      <div className="wrap grid overflow-hidden lg:grid-cols-2">
        {/* Customer photo */}
        <Img
          src={image}
          alt={`${author}, happy Zema customer`}
          className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto"
        />

        {/* Review */}
        <figure className="flex flex-col justify-center bg-sand p-[clamp(1.5rem,4vw,3.5rem)]">
          <div aria-label="5 out of 5 stars" className="text-gold tracking-[0.3em]">
            ★★★★★
          </div>
          <h3 className="mt-3 font-display text-[1.5rem]">{heading}</h3>
          <blockquote className="mt-4 text-sm leading-relaxed text-stone">
            "{quote}"
          </blockquote>
          <figcaption className="mt-6">
            <p className="font-display">{author}</p>
            <p className="text-xs text-stone">{location}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

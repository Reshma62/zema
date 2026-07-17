import Img from "../common/Img.jsx";
import { GALLERY } from "../../data/site.js";

/** Edge-to-edge Instagram-style photo strip. */
export default function Gallery() {
  return (
    <section aria-label="Zema on Instagram">
      <div className="grid grid-cols-4 md:grid-cols-8">
        {GALLERY.map((src, i) => (
          <a
            key={src}
            href="#"
            aria-label={`Zema gallery photo ${i + 1}`}
            className="group block overflow-hidden"
          >
            <Img
              src={src}
              alt=""
              className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </a>
        ))}
      </div>
    </section>
  );
}

import { Link } from "react-router";
import Img from "../common/Img.jsx";
import { STORE } from "../../data/site.js";

/** Physical store block: address card + interior photo. */
export default function StoreInfo() {
  return (
    <section className="section pt-0">
      <div className="wrap grid overflow-hidden lg:grid-cols-[1fr_1.4fr]">
        {/* Info card */}
        <div className="flex flex-col justify-center bg-gold-dark p-[clamp(1.5rem,4vw,3rem)] text-cream">
          <h2 className="font-display text-[1.75rem]">{STORE.title}</h2>
          <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed text-cream/90">
            <p>{STORE.address}</p>
            <p>
              <a href={`mailto:${STORE.email}`} className="hover:underline">
                {STORE.email}
              </a>
            </p>
            <p>
              <a href={`tel:${STORE.phone}`} className="hover:underline">
                {STORE.phone}
              </a>
            </p>
          </address>
          <Link to="/" className="btn btn-light mt-6 self-start">
            {STORE.cta}
          </Link>
        </div>

        {/* Store photo */}
        <Img
          src={STORE.image}
          alt="Inside the Zema store"
          className="h-full min-h-[14rem] w-full object-cover"
        />
      </div>
    </section>
  );
}

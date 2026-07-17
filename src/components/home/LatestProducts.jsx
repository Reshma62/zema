import { Link } from "react-router";
import SectionHeading from "../common/SectionHeading.jsx";
import ProductCard from "../common/ProductCard.jsx";
import { LATEST_PRODUCTS } from "../../data/site.js";

/** Eight-up grid of the newest pieces with a "view all" CTA. */
export default function LatestProducts() {
  return (
    <section className="section bg-sand/60">
      <div className="wrap">
        <SectionHeading kicker="Zema Trends" title="Latest Products" />

        <div className="grid grid-cols-2 gap-[clamp(0.75rem,2vw,1.5rem)] md:grid-cols-3 lg:grid-cols-4">
          {LATEST_PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="mt-[clamp(1.5rem,3vw,2.5rem)] text-center">
          <Link to="/" className="btn">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}

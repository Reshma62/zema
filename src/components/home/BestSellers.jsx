import SectionHeading from "../common/SectionHeading.jsx";
import ProductCard from "../common/ProductCard.jsx";
import { BEST_SELLERS } from "../../data/site.js";

/** Four-up grid of the shop's best-selling pieces. */
export default function BestSellers() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHeading kicker="Diamond Lovers" title="Best Sellers" />
        <div className="grid grid-cols-2 gap-[clamp(0.75rem,2vw,1.5rem)] lg:grid-cols-4">
          {BEST_SELLERS.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

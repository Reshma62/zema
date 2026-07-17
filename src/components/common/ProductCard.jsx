import { Link } from "react-router";
import Img from "./Img.jsx";

/** Currency formatter shared by all cards */
const usd = (n) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });

/**
 * Product card — square photo, name and price.
 * Shows a strikethrough "old price" + SALE tag when `oldPrice` exists.
 */
export default function ProductCard({ product }) {
  const { name, price, oldPrice, image } = product;

  return (
    <Link to="/" className="group block">
      {/* Photo */}
      <div className="relative aspect-square overflow-hidden bg-sand">
        <Img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {oldPrice && (
          <span className="absolute left-3 top-3 bg-gold px-2 py-1 text-[0.6rem] tracking-[0.2em] uppercase text-cream">
            Sale
          </span>
        )}
      </div>

      {/* Meta */}
      <div className="pt-3 text-center">
        <h3 className="font-display text-[1rem] text-ink transition-colors group-hover:text-gold">
          {name}
        </h3>
        <p className="mt-1 text-[0.875rem]">
          {usd(price)}{" "}
          {oldPrice && (
            <span className="ml-1 text-stone/60 line-through">{usd(oldPrice)}</span>
          )}
        </p>
      </div>
    </Link>
  );
}

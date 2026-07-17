import { PARTNERS } from "../../data/site.js";

/** "Trusted partners" logo strip (text wordmarks). */
export default function Partners() {
  return (
    <section className="border-y border-linen  section">
      <div className="wrap flex flex-col items-center gap-6 lg:flex-row lg:justify-between">
        <div className="text-center lg:text-left">
          <h2 className="font-display text-base">Trusted Partners</h2>
          <p className="mt-1 text-xs text-stone">
            Explore our selection of top brands known for quality &amp; style.
          </p>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-x-[clamp(1.5rem,4vw,3rem)] gap-y-3">
          {PARTNERS.map((name) => (
            <li
              key={name}
              className="font-display text-[1rem] tracking-wide text-stone/80"
            >
              ◆ {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

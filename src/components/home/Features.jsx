import { FEATURES } from "../../data/site.js";

/** Simple stroke icons for the four service promises. */
const ICONS = {
  shipping: <><rect x="3" y="7" width="12" height="10" /><path d="M15 10h4l2 3v4h-6" /><circle cx="7.5" cy="17" r="1.5" /><circle cx="17.5" cy="17" r="1.5" /></>,
  payment: <><rect x="3" y="6" width="18" height="13" rx="1" /><path d="M3 10h18" /></>,
  delivery: <><circle cx="12" cy="12" r="8" /><path d="M12 7v5l3 3" /></>,
  support: <><path d="M4 13a8 8 0 0 1 16 0" /><rect x="3" y="13" width="4" height="6" rx="1" /><rect x="17" y="13" width="4" height="6" rx="1" /></>,
};

/** Four-up strip: shipping / payment / delivery / support. */
export default function Features() {
  return (
    <section className="border-y border-linen py-[clamp(1.75rem,4vw,3rem)]">
      <div className="wrap grid grid-cols-2 gap-8 lg:grid-cols-4">
        {FEATURES.map(({ id, icon, title, text }) => (
          <div key={id} className="text-center">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mx-auto h-8 w-8 text-gold"
              aria-hidden="true"
            >
              {ICONS[icon]}
            </svg>
            <h3 className="mt-3 font-display text-[1rem]">{title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-stone">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

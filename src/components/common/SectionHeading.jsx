/**
 * Centered section heading with a small uppercase kicker on top.
 * Used by every major landing-page section for consistent rhythm.
 */
export default function SectionHeading({ kicker, title, className = "" }) {
  return (
    <div className={`mb-[clamp(1.5rem,3.5vw,2.75rem)] text-center ${className}`}>
      {kicker && <p className="kicker mb-2">{kicker}</p>}
      <h2 className="heading">{title}</h2>
    </div>
  );
}

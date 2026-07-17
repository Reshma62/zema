import { useState } from "react";

/**
 * Elegant fallback shown if a remote stock photo ever fails to load —
 * a soft sand-colored placeholder with a small diamond mark.
 */
const FALLBACK =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'>
      <rect width='400' height='400' fill='#F2ECE1'/>
      <path d='M200 160l30 26-30 54-30-54z' fill='#A6794E' opacity='.5'/>
    </svg>`
  );

/**
 * <Img/> — drop-in replacement for <img> with:
 *  - lazy loading by default
 *  - graceful fallback when the network image is unavailable
 */
export default function Img({ src, alt = "", className = "", ...rest }) {
  const [failed, setFailed] = useState(false);

  return (
    <img
      src={failed ? FALLBACK : src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}

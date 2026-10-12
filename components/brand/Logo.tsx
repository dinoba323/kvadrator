/* eslint-disable @next/next/no-img-element -- logo je vektorski SVG, next/image nije potreban */

/** Omjer širine i visine izvornog logotipa (viewBox 392.36 × 83.46). */
const RATIO = 392.36 / 83.46;

/**
 * Logotip Kvadrator (znak + naziv) iz dizajna, public/logo.svg.
 */
export function Logo({ height = 42 }: { height?: number }) {
  return (
    <img
      src="/logo.svg"
      alt="Kvadrator"
      width={Math.round(height * RATIO)}
      height={height}
      style={{ height, width: "auto", display: "block" }}
    />
  );
}

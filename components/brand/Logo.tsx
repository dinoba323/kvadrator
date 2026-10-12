import { Mark } from "./icons";

/**
 * Placeholder logotipa (znak + naziv). Izvorni logo iz dizajna nije bio u paketu.
 */
export function Logo({ height = 42 }: { height?: number }) {
  return (
    <span role="img" aria-label="Kvadrator" className="inline-flex items-center" style={{ height, gap: height * 0.22 }}>
      <Mark height={height} width={height * 0.91} />
      <span
        aria-hidden="true"
        className="h-display leading-none tracking-[-0.01em] text-navy"
        style={{ fontSize: height * 0.52 }}
      >
        kvadrator
      </span>
    </span>
  );
}

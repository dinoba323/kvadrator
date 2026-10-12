import type { CSSProperties } from "react";

export const NAVY = "#003366";
export const BLUE = "#3399cc";
export const WHITE = "#ffffff";

/** Tri plohe Kvadrator znaka (lijevi zid, desni zid, pod). */
export const MARK_L = "-5.8,0.0 -5.8,66.0 -63.1,99.1 -63.1,33.0";
export const MARK_R = "5.8,0.0 5.8,66.0 63.1,99.1 63.1,33.0";
export const MARK_F = "57.2,109.2 0.0,142.2 -57.2,109.2 0.0,76.1";

/** Romb – osnovni grafički element (bullet, pin, oznaka koraka). */
export function Diamond({
  width = 16,
  height = 12,
  fill = BLUE,
  style,
}: {
  width?: number;
  height?: number;
  fill?: string;
  style?: CSSProperties;
}) {
  return (
    <svg viewBox="0 0 64 48" width={width} height={height} aria-hidden="true" style={{ flex: "none", ...style }}>
      <polygon fill={fill} points="64,24 32,48 0,24 32,0" />
    </svg>
  );
}

/** Romb s brojem ili slovom (koraci, avatar agencije). */
export function NumberDiamond({ label, text, width = 60, height = 45 }: { label: string; text: string; width?: number; height?: number }) {
  return (
    <svg viewBox="0 0 64 48" width={width} height={height} role="img" aria-label={label} style={{ flex: "none" }}>
      <polygon fill={NAVY} points="64,24 32,48 0,24 32,0" />
      <text x="32" y="31" textAnchor="middle" fontSize="20" fontWeight="700" fill={WHITE} fontFamily="'Century Gothic','Montserrat',sans-serif">
        {text}
      </text>
    </svg>
  );
}

/** Kvadrator znak (otvorena kutija). */
export function Mark({
  width,
  height,
  colors = [BLUE, BLUE, NAVY],
  viewBox = "-72 -8 144 158",
  className,
  style,
  label,
}: {
  width?: number | string;
  height?: number | string;
  colors?: [string, string, string];
  viewBox?: string;
  className?: string;
  style?: CSSProperties;
  label?: string;
}) {
  return (
    <svg
      viewBox={viewBox}
      width={width}
      height={height}
      className={className}
      style={style}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <polygon fill={colors[0]} points={MARK_L} />
      <polygon fill={colors[1]} points={MARK_R} />
      <polygon fill={colors[2]} points={MARK_F} />
    </svg>
  );
}

/** Veliki dekorativni znak u kutu sekcije. */
export function CornerMark({ width, height, style, colors }: { width: number; height: number; style: CSSProperties; colors: [string, string, string] }) {
  return <Mark viewBox="-72 -10 144 162" width={width} height={height} style={{ position: "absolute", ...style }} colors={colors} />;
}

export function HeartIcon({ label }: { label?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke={NAVY}
      strokeWidth="2"
      strokeLinejoin="round"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.4A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
    </svg>
  );
}

export function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={NAVY} strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 5h16v11H9l-5 4z" />
    </svg>
  );
}

export function ChevronIcon() {
  return (
    <svg className="chev" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ marginLeft: "auto", flex: "none" }}>
      <path d="M6 9l6 6 6-6" fill="none" stroke={NAVY} strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

/** Mali logo-romb od četiri dijela (AI pretraga, kategorija "Ostalo"). */
export function SmartIcon({ width = 30, height = 24 }: { width?: number; height?: number }) {
  return (
    <svg viewBox="-40 -32 80 64" width={width} height={height} aria-hidden="true" style={{ flex: "none" }}>
      <polygon fill={BLUE} points="0,-26 14,-18 0,-10 -14,-18" />
      <polygon fill={NAVY} points="-18,-8 -4,0 -18,8 -32,0" />
      <polygon fill={NAVY} points="18,-8 32,0 18,8 4,0" />
      <polygon fill={BLUE} points="0,10 14,18 0,26 -14,18" />
    </svg>
  );
}

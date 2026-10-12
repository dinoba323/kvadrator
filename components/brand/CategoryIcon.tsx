import type { CategoryId } from "@/lib/categories";
import { BLUE, MARK_F, MARK_L, MARK_R, NAVY, WHITE } from "./icons";

type Poly = [fill: string, points: string];

/** Izometrijska prizma (stupac grafikona) za ikonicu investicija. */
function prism(cx: number, base: number, h: number, w: number): Poly[] {
  const hw = w / 2;
  const dy = hw * 0.57735;
  const pts = (v: number[]) =>
    [0, 2, 4, 6].map((i) => `${v[i].toFixed(1)},${v[i + 1].toFixed(1)}`).join(" ");
  return [
    [BLUE, pts([cx - hw, base - dy, cx, base, cx, base - h, cx - hw, base - h - dy])],
    [BLUE, pts([cx + hw, base - dy, cx, base, cx, base - h, cx + hw, base - h - dy])],
    [NAVY, pts([cx, base - h - 2 * dy, cx + hw, base - h - dy, cx, base - h, cx - hw, base - h - dy])],
  ];
}

const HOUSE_WALLS: Poly[] = [
  [BLUE, "-5.8,36.0 -5.8,88.0 -63.1,121.0 -63.1,69.0"],
  [BLUE, "5.8,36.0 5.8,88.0 63.1,121.0 63.1,69.0"],
  [NAVY, "57.2,131.1 0.0,164.1 -57.2,131.1 0.0,98.1"],
  [NAVY, "-66.1,32.8 0.0,-5.4 66.1,32.8 66.1,58.8 0.0,20.6 -66.1,58.8"],
];

const OFFICE_WINDOWS = [
  "-52.0,30.6 -52.0,50.6 -36.0,41.4 -36.0,21.4", "-28.0,16.8 -28.0,36.8 -12.0,27.6 -12.0,7.6",
  "12.0,7.6 12.0,27.6 28.0,36.8 28.0,16.8", "36.0,21.4 36.0,41.4 52.0,50.6 52.0,30.6",
  "-52.0,64.6 -52.0,84.6 -36.0,75.4 -36.0,55.4", "-28.0,50.8 -28.0,70.8 -12.0,61.6 -12.0,41.6",
  "12.0,41.6 12.0,61.6 28.0,70.8 28.0,50.8", "36.0,55.4 36.0,75.4 52.0,84.6 52.0,64.6",
  "-52.0,98.6 -52.0,118.6 -36.0,109.4 -36.0,89.4", "-28.0,84.8 -28.0,104.8 -12.0,95.6 -12.0,75.6",
  "12.0,75.6 12.0,95.6 28.0,104.8 28.0,84.8", "36.0,89.4 36.0,109.4 52.0,118.6 52.0,98.6",
];

const ICONS: Record<CategoryId | "novogradnja", [viewBox: string, polys: Poly[]]> = {
  stanovi: ["-72 -8 144 158", [[BLUE, MARK_L], [BLUE, MARK_R], [NAVY, MARK_F], [NAVY, "-50.0,41.5 -50.0,67.5 -24.0,52.5 -24.0,26.5"], [NAVY, "24.0,26.5 24.0,52.5 50.0,67.5 50.0,41.5"]]],
  kuce: ["-72 -12 144 182", [...HOUSE_WALLS, [NAVY, "-46.0,71.2 -46.0,95.2 -24.0,82.5 -24.0,58.5"], [NAVY, "24.0,58.5 24.0,82.5 46.0,95.2 46.0,71.2"]]],
  zemljista: ["-72 40 144 112", [[BLUE, "-5.8,52.0 -5.8,78.0 -63.1,111.0 -63.1,85.0"], [BLUE, "5.8,52.0 5.8,78.0 63.1,111.0 63.1,85.0"], [NAVY, "63.0,109.2 0.0,145.6 -63.0,109.2 0.0,72.8"], [BLUE, "32.0,109.2 0.0,127.7 -32.0,109.2 0.0,90.7"]]],
  odmor: ["-72 -20 144 190", [...HOUSE_WALLS, [BLUE, "52,-16 64,-9 52,-2 40,-9"]]],
  poslovni: ["-72 -16 144 202", [[BLUE, "-5.8,-10.0 -5.8,102.0 -63.1,135.0 -63.1,23.0"], [BLUE, "5.8,-10.0 5.8,102.0 63.1,135.0 63.1,23.0"], [NAVY, "57.2,145.1 0.0,178.1 -57.2,145.1 0.0,112.1"], ...OFFICE_WINDOWS.map((p): Poly => [WHITE, p])]],
  turisticki: ["-60 -4 120 132", [[NAVY, "52.0,30.0 0.0,60.0 -52.0,30.0 0.0,0.0"], [BLUE, "52.0,62.0 0.0,92.0 -52.0,62.0 0.0,32.0"], [NAVY, "52.0,94.0 0.0,124.0 -52.0,94.0 0.0,64.0"]]],
  investicione: ["-34 -62 68 84", [...prism(-22, 14, 14, 20), ...prism(0, 14, 34, 20), ...prism(22, 14, 54, 20)]],
  luksuzne: ["-72 -32 144 184", [[BLUE, MARK_L], [BLUE, MARK_R], [NAVY, MARK_F], [NAVY, "0,-30 14,-22 0,-14 -14,-22"]]],
  garaze: ["-72 -8 144 158", [[BLUE, MARK_L], [BLUE, MARK_R], [NAVY, MARK_F], [NAVY, "15.0,29.3 15.0,69.3 52.0,90.6 52.0,50.6"], [WHITE, "17.0,36.4 17.0,39.6 50.0,58.7 50.0,55.5"], [WHITE, "17.0,45.4 17.0,48.6 50.0,67.7 50.0,64.5"], [WHITE, "17.0,54.4 17.0,57.6 50.0,76.7 50.0,73.5"], [WHITE, "17.0,63.4 17.0,66.6 50.0,85.7 50.0,82.5"]]],
  sobe: ["-72 22 144 118", [[BLUE, "-5.8,30.0 -5.8,70.0 -63.1,103.0 -63.1,63.0"], [BLUE, "5.8,30.0 5.8,70.0 63.1,103.0 63.1,63.0"], [NAVY, "57.2,90.1 0.0,123.1 -57.2,90.1 0.0,57.0"]]],
  ostalo: ["-40 -32 80 64", [[BLUE, "0,-26 14,-18 0,-10 -14,-18"], [NAVY, "-18,-8 -4,0 -18,8 -32,0"], [NAVY, "18,-8 32,0 18,8 4,0"], [BLUE, "0,10 14,18 0,26 -14,18"]]],
  novogradnja: ["-72 -8 144 158", [[BLUE, MARK_L], [BLUE, "5.8,38.0 5.8,66.0 63.1,99.1 63.1,71.1"], [BLUE, "5.8,10.0 5.8,32.0 35.9,49.4 35.9,27.4"], [NAVY, MARK_F]]],
};

export function CategoryIcon({
  id,
  height,
  width,
  className,
  style,
}: {
  id: CategoryId | "novogradnja";
  height?: number | string;
  width?: number | string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [viewBox, polys] = ICONS[id];
  return (
    <svg viewBox={viewBox} height={height} width={width} className={className} style={style} aria-hidden="true">
      {polys.map(([fill, points], i) => (
        <polygon key={i} fill={fill} points={points} />
      ))}
    </svg>
  );
}

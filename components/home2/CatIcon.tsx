import type { CategoryId } from "@/lib/categories";
import { HOME2 } from "@/lib/home2";

/**
 * Šarena izometrijska ikona kategorije: geometrija znaka Kvadratora, tri tona boje kategorije
 * (lijevi zid svijetli, desni srednji, pod i krov tamni) i mekana sjenka ispod.
 */
export function CatIcon({
  id,
  height,
  shadow = true,
  label,
}: {
  id: CategoryId;
  height: number;
  shadow?: boolean;
  label?: string;
}) {
  const icon = HOME2.icons[id];
  const dark = HOME2.cats.find((c) => c.id === id)?.colors.d ?? "#003366";
  const [x, y, w, h] = icon.vb.split(" ").map(Number);
  const pad = shadow ? h * 0.1 : 0;
  const width = Math.round((height * w) / (h + pad));
  return (
    <svg
      viewBox={`${x} ${y} ${w} ${h + pad}`}
      width={width}
      height={height}
      className="block flex-none"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      {shadow && <ellipse cx={x + w / 2} cy={y + h + pad * 0.35} rx={w * 0.36} ry={pad * 0.42} fill={dark} opacity={0.16} />}
      {icon.polys.map((p, i) => (
        <polygon key={i} fill={p.fill} points={p.points} />
      ))}
    </svg>
  );
}

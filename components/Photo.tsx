/* eslint-disable @next/next/no-img-element -- fotografije pune roditeljski okvir (object-fit: cover) */
import type { CSSProperties } from "react";
import { PHOTO_SRC, SVG_PHOTOS, type PhotoKey } from "@/lib/photos";

/**
 * Fotografija iz dizajna. Prostorije su prave fotografije iz public/photos,
 * a zemljište, poslovni prostor i garaža su SVG ilustracije iz dizajna.
 */
export function Photo({
  k,
  alt,
  className,
  style,
}: {
  k: PhotoKey;
  alt: string;
  className?: string;
  style?: CSSProperties;
}) {
  const src = PHOTO_SRC[k] ?? SVG_PHOTOS[k];
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={k === "hero" ? "eager" : "lazy"}
      style={{ width: "100%", height: "100%", display: "block", objectFit: "cover", ...style }}
    />
  );
}

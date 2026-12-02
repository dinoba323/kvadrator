/**
 * Smanjivanje slika u pregledniku prije spremanja (demo baza je u localStorage, koji ima malo mjesta).
 * Svaka slika (i SVG) prolazi kroz canvas, pa se dalje šalje samo čist PNG ili JPEG.
 */

export const MAX_ULAZ = 8 * 1024 * 1024;
export const DOZVOLJENE = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];

export async function smanjiSliku(
  file: File,
  o: { maxW: number; maxH: number; tip: "image/png" | "image/jpeg"; kvalitet?: number },
): Promise<{ src: string; omjer: number }> {
  if (!DOZVOLJENE.includes(file.type)) throw new Error("Dozvoljeni su PNG, JPG, WEBP i SVG fajlovi.");
  if (file.size > MAX_ULAZ) throw new Error("Fajl je veći od 8 MB.");
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode().catch(() => {
      throw new Error("Slika se ne može otvoriti.");
    });
    // SVG bez zadanih dimenzija: pretpostavi širinu 800
    const sw = img.naturalWidth || 800;
    const sh = img.naturalHeight || 240;
    const k = Math.min(1, o.maxW / sw, o.maxH / sh);
    const w = Math.max(1, Math.round(sw * k));
    const h = Math.max(1, Math.round(sh * k));
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d")!;
    if (o.tip === "image/jpeg") {
      g.fillStyle = "#ffffff";
      g.fillRect(0, 0, w, h);
    }
    g.drawImage(img, 0, 0, w, h);
    return { src: c.toDataURL(o.tip, o.kvalitet ?? 0.85), omjer: w / h };
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Kvadratni isječak iz sredine slike (profilna slika), JPEG stranice `velicina` px. */
export async function kvadratnaSlika(file: File, velicina: number): Promise<string> {
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) throw new Error("Dozvoljeni su PNG, JPG i WEBP fajlovi.");
  if (file.size > MAX_ULAZ) throw new Error("Fajl je veći od 8 MB.");
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode().catch(() => {
      throw new Error("Slika se ne može otvoriti.");
    });
    const s = Math.min(img.naturalWidth, img.naturalHeight);
    const c = document.createElement("canvas");
    c.width = velicina;
    c.height = velicina;
    const g = c.getContext("2d")!;
    g.fillStyle = "#ffffff";
    g.fillRect(0, 0, velicina, velicina);
    g.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, velicina, velicina);
    return c.toDataURL("image/jpeg", 0.85);
  } finally {
    URL.revokeObjectURL(url);
  }
}

import { notFound } from "next/navigation";
import { isMarket, localize } from "@/lib/i18n";
import { FORMATI } from "@/lib/objave";
import { getOglas } from "@/lib/oglasi";
import { slikaObjave } from "@/lib/slikaObjave";

/**
 * Slika koja se prikaže kad neko podijeli link oglasa (Facebook, Viber, WhatsApp, LinkedIn…):
 * prva fotografija oglasa, naslov, mjesto i cijena, klasični predložak kao u Marketingu.
 */
export const alt = "Oglas na Kvadratoru";
export const size = { width: FORMATI.facebook.width, height: FORMATI.facebook.height };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ m: string; id: string }> }) {
  const { m, id } = await params;
  const found = getOglas(id);
  if (!found || !isMarket(m)) notFound();
  const o = localize(m, found);
  return slikaObjave({
    format: "facebook",
    predlozak: "klasicni",
    naslov: o.title,
    mjesto: o.location,
    cijena: o.price.main,
    oznaka: `${o.catLabel} · ${o.vrstaLabel.toLowerCase()}`,
    foto: o.photos[0].k,
  });
}

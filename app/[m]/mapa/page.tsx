import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header2 } from "@/components/home2/Header2";
import { MapSearch } from "@/components/mapa/MapSearch";
import { isMarket, localize, zemlja, type Market } from "@/lib/i18n";
import { LOKACIJE, type MapListing } from "@/lib/mapa";
import { OGLASI } from "@/lib/oglasi";
import { KOORDINATE } from "@/lib/trzista";

export const metadata: Metadata = {
  title: "Pretraga na mapi",
  description: "Pronađite nekretnine na mapi: pomjerite ili zumirajte mapu i lista oglasa se osvježi.",
};

/**
 * Oglasi s poznatom lokacijom; oglasi iz istog kvarta se malo razmaknu da im se oznake ne preklapaju.
 * Za Hrvatsku, Srbiju i Crnu Goru demo oglasi stoje na koordinatama kvarta u koji su premješteni.
 */
function mapItems(m: Market): MapListing[] {
  const seen = new Map<string, number>();
  const z = zemlja(m);
  const koord = z === "ba" ? LOKACIJE : KOORDINATE[z];
  return OGLASI.flatMap((o) => {
    const ll = koord[o.location];
    if (!ll) return [];
    const i = seen.get(o.location) ?? 0;
    seen.set(o.location, i + 1);
    return [
      {
        slug: o.slug,
        title: o.title,
        loc: o.location,
        price: o.price.main,
        area: o.keyFacts.find((k) => k.icon === "area")?.value ?? "",
        vrsta: o.vrstaLabel,
        photo: o.photos[0].k,
        lat: ll[0] + i * 0.0025,
        lng: ll[1] + i * 0.0035,
      },
    ];
  });
}

export default async function MapaPage({ params }: PageProps<"/[m]/mapa">) {
  const { m } = await params;
  if (!isMarket(m)) notFound();
  return (
    <div className="bg-white text-navy">
      <Header2 sirina="mx-auto max-w-[1380px]" />
      {/* na računaru stranica najviše 1380px, centrirana */}
      <main className="mx-auto w-full max-w-[1380px]">
        <MapSearch items={localize(m, mapItems(m))} />
      </main>
    </div>
  );
}

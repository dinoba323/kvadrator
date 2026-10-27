import { notFound } from "next/navigation";
import { Categories } from "@/components/home2/Categories";
import { Header2 } from "@/components/home2/Header2";
import { MobileNav } from "@/components/home2/MobileNav";
import { SearchFeatured, type Gallery, type NewListing } from "@/components/home2/SearchFeatured";
import { Footer2, MontazneKuce, TopProjekti, TvStrip, Regije, Znanje } from "@/components/home2/Sections";
import { HOME2 } from "@/lib/home2";
import { isMarket, localize } from "@/lib/i18n";
import { getOglas, OGLASI } from "@/lib/oglasi";

/** Fotografije punih oglasa za kartice izdvojenih i novih oglasa (samo slug-ovi koje kartice koriste). */
const GALLERY: Gallery = Object.fromEntries(
  [...new Set([...HOME2.rows.flatMap((r) => r.cards.map((c) => c.slug)), ...OGLASI.map((o) => o.slug)])].map((s) => [
    s,
    getOglas(s)?.photos.map((p) => p.k) ?? [],
  ]),
);

/**
 * Zadnje objavljeni oglasi, najnoviji prvi. Primjeri oglasa imaju isti datum objave,
 * pa redoslijed određuje šifra oglasa (KV-2026-009457 je objavljen poslije KV-2026-000912).
 */
const NOVI: NewListing[] = [...OGLASI]
  .sort((a, b) => b.code.localeCompare(a.code))
  .map((o) => ({
    label: o.catLabel,
    f: {
      photo: o.photos[0].k,
      title: o.title,
      loc: o.location,
      price: o.price.main,
      facts: o.keyFacts.find((k) => k.icon === "area")?.value ?? "",
      vrsta: o.vrstaLabel,
      slug: o.slug,
    },
  }));

/**
 * Početna (redizajn 13.10.2026.): brzi linkovi i Kvadrator TV, traka pametne pretrage, sve kategorije u jednom redu,
 * izdvojene nekretnine i novi oglasi (po jedan red koji se prevlači), zanimljivosti i znanje i regije.
 * `m` je tržište (ba, hr, rs, me) koje bira proxy.ts; dizajn: docs/sajt/Home2.dc.html i Home2-mobil.dc.html.
 */
export default async function Home({ params }: PageProps<"/[m]">) {
  const { m } = await params;
  if (!isMarket(m)) notFound();
  return (
    <div className="bg-white text-navy">
      <Header2 centered />
      <main>
        <SearchFeatured m={m} gallery={GALLERY} novi={localize(m, NOVI)}>
          <Categories m={m} />
        </SearchFeatured>
        <TopProjekti m={m} />
        <MontazneKuce m={m} />
        {/* traka Kvadrator TV-a ispod montažnih kuća */}
        <div className="bg-white px-4 pb-2 pt-1 md:px-8 md:pb-0 md:pt-1">
          <div className="max-w-[1920px] md:h-[166px]">
            <TvStrip m={m} />
          </div>
        </div>
        <Znanje m={m} />
        <Regije m={m} />
      </main>
      <Footer2 m={m} />
      <MobileNav />
    </div>
  );
}

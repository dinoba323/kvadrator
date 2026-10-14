import { notFound } from "next/navigation";
import { Categories } from "@/components/home2/Categories";
import { FilterSearch } from "@/components/home2/FilterSearch";
import { Header2 } from "@/components/home2/Header2";
import { SearchFeatured } from "@/components/home2/SearchFeatured";
import { Aukcije, Footer2, Kontakt, KvadratorTV, Montazne, Novogradnja, Regije, Znanje } from "@/components/home2/Sections";
import { isMarket } from "@/lib/i18n";

/**
 * Početna (redizajn 13.10.2026.): traka pametne pretrage, izdvojene nekretnine u četiri niza
 * (stanovi, kuće, poslovni prostori, zemljišta), sve kategorije u jednom redu, pretraga s filterima,
 * Kvadrator TV, novogradnja, montažne kuće, javne prodaje, zanimljivosti i znanje, regije i kontakt.
 * `m` je tržište (ba, hr, rs, me) koje bira proxy.ts; dizajn: docs/sajt/Home2.dc.html i Home2-mobil.dc.html.
 */
export default async function Home({ params }: PageProps<"/[m]">) {
  const { m } = await params;
  if (!isMarket(m)) notFound();
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <main>
        <SearchFeatured m={m}>
          <Categories m={m} />
        </SearchFeatured>
        <FilterSearch m={m} />
        <KvadratorTV m={m} />
        <Novogradnja m={m} />
        <Montazne m={m} />
        <Aukcije m={m} />
        <Znanje m={m} />
        <Regije m={m} />
        <Kontakt m={m} />
      </main>
      <Footer2 m={m} />
    </div>
  );
}

import { Categories } from "@/components/home2/Categories";
import { FilterSearch } from "@/components/home2/FilterSearch";
import { Header2 } from "@/components/home2/Header2";
import { SearchFeatured } from "@/components/home2/SearchFeatured";
import { Aukcije, Footer2, Kontakt, KvadratorTV, Montazne, Novogradnja, Regije, Znanje } from "@/components/home2/Sections";

/**
 * Početna (redizajn 13.10.2026.): traka pametne pretrage, izdvojeni oglasi koji se prevlače vodoravno,
 * šarene kategorije, pretraga s filterima, Kvadrator TV, novogradnja, montažne kuće, javne prodaje,
 * zanimljivosti i znanje, regije i kontakt. Dizajn: docs/sajt/Home2.dc.html i Home2-mobil.dc.html.
 */
export default function Home() {
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <main>
        <SearchFeatured />
        <Categories />
        <FilterSearch />
        <KvadratorTV />
        <Novogradnja />
        <Montazne />
        <Aukcije />
        <Znanje />
        <Regije />
        <Kontakt />
      </main>
      <Footer2 />
    </div>
  );
}

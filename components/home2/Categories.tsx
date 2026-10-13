import { HOME2 } from "@/lib/home2";
import { localize, type Market } from "@/lib/i18n";
import { CatIcon } from "./CatIcon";

/**
 * Sve kategorije u jednom kompaktnom redu ispod izdvojenih nekretnina.
 * Na mobitelu se red prevlači; klik otvara primjer oglasa u novoj kartici.
 */
export function Categories({ m }: { m: Market }) {
  const H = localize(m, HOME2);
  return (
    <section id="kategorije" aria-label="Kategorije" className="bg-white pb-6 pt-2 md:pb-10 md:pt-4">
      <h2 className="h-display mb-2.5 max-w-[1920px] px-4 text-lg md:mb-3 md:px-8 md:text-xl">Sve kategorije</h2>
      <nav aria-label="Kategorije nekretnina" className="track !gap-2 !pb-1 !pt-0 md:!gap-2.5">
        {H.cats.map((c) => (
          <a
            key={c.id}
            href={`/oglas/${c.slug}`}
            target="_blank"
            rel="noopener"
            className="lift relative flex w-[92px] flex-col items-center gap-1.5 rounded-2xl px-1.5 pb-2.5 pt-3 text-center text-navy no-underline md:w-[100px]"
            style={{ background: c.colors.t }}
          >
            <span className="lift-icon flex h-10 items-end md:h-11">
              <CatIcon id={c.id} height={40} />
            </span>
            <span className="h-display text-[12px] leading-[1.2] md:text-[13px]">{c.label}</span>
            <span className="sr-only">(otvara se u novoj kartici)</span>
          </a>
        ))}
      </nav>
    </section>
  );
}

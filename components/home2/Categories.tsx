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
    <section id="kategorije" aria-label="Kategorije" className="bg-white pb-5 pt-1 md:pb-8 md:pt-2">
      <nav aria-label="Kategorije nekretnina" className="track !gap-2 !pb-1 !pt-1">
        {H.cats.map((c) => (
          <a
            key={c.id}
            href={`/oglas/${c.slug}`}
            target="_blank"
            rel="noopener"
            className="lift relative flex h-11 items-center gap-2 whitespace-nowrap rounded-full py-1 pl-1.5 pr-4 text-navy no-underline md:h-12"
            style={{ background: c.colors.t }}
          >
            <span className="lift-icon flex h-8 w-8 items-center justify-center rounded-full bg-white md:h-9 md:w-9">
              <CatIcon id={c.id} height={24} shadow={false} />
            </span>
            <span className="h-display text-[14px] leading-none md:text-[15px]">{c.label}</span>
            <span className="sr-only">(otvara se u novoj kartici)</span>
          </a>
        ))}
      </nav>
    </section>
  );
}

import { HOME2 } from "@/lib/home2";
import { localize, type Market } from "@/lib/i18n";
import { CatIcon } from "./CatIcon";

/**
 * Sve kategorije u jednom kompaktnom redu iznad izdvojenih nekretnina.
 * Na mobitelu se red prevlači; klik otvara primjer oglasa u novoj kartici.
 */
export function Categories({ m }: { m: Market }) {
  const H = localize(m, HOME2);
  return (
    <section id="kategorije" aria-label="Kategorije" className="relative bg-white pb-2 pt-2 md:-mt-[3px] md:pb-[10px] md:pt-0">
      {/* na mobitelu traka koja se prevlači, na računaru sve kategorije popune širinu ispod okvira */}
      <nav aria-label="Kategorije nekretnina" className="track !gap-2 !py-0 md:justify-center md:!overflow-visible">
        {H.cats.map((c) => (
          <a
            key={c.id}
            href={`/oglas/${c.slug}`}
            target="_blank"
            rel="noopener"
            className="lift relative flex aspect-square w-24 flex-none flex-col items-center justify-center gap-1 rounded-lg bg-white p-1 text-center text-[#333333] no-underline md:w-[calc((100%-80px)/11*0.7)]"
          >
            {/* kvadrat: ikona iznad naziva, oboje centrirano; na računaru 70% širine punog reda od 11 */}
            <span className="lift-icon flex h-8 w-8 flex-none items-center justify-center">
              <CatIcon id={c.id} height={26} shadow={false} />
            </span>
            <span className="h-display text-[12px] font-normal leading-[1.15] md:text-[11px] xl:text-[13px]">{c.label}</span>
            <span className="sr-only">(otvara se u novoj kartici)</span>
          </a>
        ))}
      </nav>
    </section>
  );
}

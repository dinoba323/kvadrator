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
    <section id="kategorije" aria-label="Kategorije" className="border-t border-band-line bg-band pb-1 pt-4 md:pt-6">
      {/* na mobitelu traka koja se prevlači, na računaru sve kategorije popune širinu ispod okvira */}
      <nav aria-label="Kategorije nekretnina" className="track !gap-2 !py-0 md:!overflow-visible">
        {H.cats.map((c) => (
          <a
            key={c.id}
            href={`/oglas/${c.slug}`}
            target="_blank"
            rel="noopener"
            className="lift relative flex h-12 items-center gap-2 whitespace-nowrap py-1 pl-1.5 pr-3.5 text-navy no-underline md:h-14 md:min-w-0 md:flex-1 md:justify-center md:whitespace-normal md:px-2"
            style={{ background: c.colors.t }}
          >
            <span className="lift-icon flex h-9 w-9 flex-none items-center justify-center bg-white">
              <CatIcon id={c.id} height={24} shadow={false} />
            </span>
            <span className="h-display text-[14px] leading-[1.15] md:text-[13px] xl:text-[14px]">{c.label}</span>
            <span className="sr-only">(otvara se u novoj kartici)</span>
          </a>
        ))}
      </nav>
    </section>
  );
}

import { HOME2 } from "@/lib/home2";
import { CatIcon } from "./CatIcon";
import { RowHeading } from "./ScrollRow";

/** Šarene kategorije; klik otvara primjer oglasa tog tipa u novoj kartici. */
export function Categories() {
  return (
    <section id="kategorije" aria-label="Kategorije" className="bg-white pb-8 pt-5 md:pb-14 md:pt-8">
      <div className="mx-auto mb-3.5 max-w-[1240px] px-4 md:mb-5 md:px-6">
        <RowHeading title="Šta tražite?" sub="Svaka vrsta nekretnine ima svoja pitanja, pa i svoj oglas." />
      </div>
      <nav
        aria-label="Kategorije nekretnina"
        className="mx-auto grid max-w-[1240px] grid-cols-3 gap-2.5 px-4 md:grid-cols-[repeat(auto-fill,minmax(150px,1fr))] md:gap-3.5 md:px-6"
      >
        {HOME2.cats.map((c) => (
          <a
            key={c.id}
            href={`/oglas/${c.slug}`}
            target="_blank"
            rel="noopener"
            className="lift flex flex-col items-center gap-1.5 rounded-[22px] px-1.5 pb-3 pt-3.5 text-center text-navy no-underline md:gap-2 md:px-2.5 md:pb-4 md:pt-5"
            style={{ background: c.colors.t }}
          >
            <span className="lift-icon flex h-14 items-end justify-center md:h-[78px]">
              <span className="md:hidden">
                <CatIcon id={c.id} height={56} />
              </span>
              <span className="hidden md:block">
                <CatIcon id={c.id} height={76} />
              </span>
            </span>
            <span className="h-display text-[13px] leading-[1.2] md:text-[15px]">{c.label}</span>
            <span className="hidden text-[13px] leading-[1.3] text-muted md:block">{c.sub}</span>
            <span className="sr-only">(otvara se u novoj kartici)</span>
          </a>
        ))}
      </nav>
    </section>
  );
}

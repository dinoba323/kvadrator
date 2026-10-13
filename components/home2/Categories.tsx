import type { CategoryId } from "@/lib/categories";
import { HOME2 } from "@/lib/home2";
import { CatIcon } from "./CatIcon";
import { RowHeading } from "./ScrollRow";

/** Udarne kategorije, ovim redom; ostale idu u jedan kompaktan red ispod. */
const MAIN: CategoryId[] = ["kuce", "stanovi", "poslovni", "zemljista"];

const byId = (id: CategoryId) => HOME2.cats.find((c) => c.id === id)!;

/**
 * Kategorije: četiri udarne kao velike pločice (2×2 na mobitelu, 4 u redu na računaru),
 * a ostale u jednom redu ispod, koji se na mobitelu prevlači. Klik otvara oglas u novoj kartici.
 */
export function Categories() {
  const rest = HOME2.cats.filter((c) => !MAIN.includes(c.id));
  return (
    <section id="kategorije" aria-label="Kategorije" className="bg-white pb-6 pt-5 md:pb-12 md:pt-8">
      <div className="mx-auto mb-3.5 max-w-[1240px] px-4 md:mb-5 md:px-6">
        <RowHeading title="Šta tražite?" sub="Odaberite vrstu nekretnine." />
      </div>
      <nav aria-label="Kategorije nekretnina">
        <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-2.5 px-4 md:grid-cols-4 md:gap-4 md:px-6">
          {MAIN.map((id) => {
            const c = byId(id);
            return (
              <a
                key={c.id}
                href={`/oglas/${c.slug}`}
                target="_blank"
                rel="noopener"
                className="lift relative flex flex-col items-start gap-2 rounded-3xl p-4 text-navy no-underline md:flex-row md:items-center md:gap-4 md:p-5"
                style={{ background: c.colors.t }}
              >
                <span className="lift-icon flex h-16 w-full items-end justify-center md:h-[96px] md:w-auto md:flex-none">
                  <span className="md:hidden">
                    <CatIcon id={c.id} height={64} />
                  </span>
                  <span className="hidden md:block">
                    <CatIcon id={c.id} height={92} />
                  </span>
                </span>
                <span className="flex w-full flex-col items-center gap-0.5 text-center md:items-start md:text-left">
                  <span className="h-display text-base leading-[1.2] md:text-xl">{c.label}</span>
                  <span className="text-[13px] leading-[1.3] text-muted md:text-sm">{c.sub}</span>
                </span>
                <span className="sr-only">(otvara se u novoj kartici)</span>
              </a>
            );
          })}
        </div>
        <div className="track mt-2.5 !pb-1 !pt-0 md:mx-auto md:mt-4 md:grid md:max-w-[1240px] md:grid-cols-7 md:gap-3 md:overflow-visible md:!px-6">
          {rest.map((c) => (
            <a
              key={c.id}
              href={`/oglas/${c.slug}`}
              target="_blank"
              rel="noopener"
              className="lift relative flex items-center gap-2 rounded-2xl py-2 pl-2.5 pr-3.5 text-navy no-underline md:flex-col md:gap-1.5 md:px-2 md:py-3 md:text-center"
              style={{ background: c.colors.t }}
            >
              <span className="lift-icon flex h-9 items-end md:h-12">
                <span className="md:hidden">
                  <CatIcon id={c.id} height={34} shadow={false} />
                </span>
                <span className="hidden md:block">
                  <CatIcon id={c.id} height={46} />
                </span>
              </span>
              <span className="h-display whitespace-nowrap text-sm leading-[1.2] md:whitespace-normal md:text-[13px]">{c.label}</span>
              <span className="sr-only">(otvara se u novoj kartici)</span>
            </a>
          ))}
        </div>
      </nav>
    </section>
  );
}

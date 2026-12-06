import Link from "next/link";
import { SrceDugme } from "@/components/nalog/SpremiDugme";
import { Photo } from "@/components/Photo";
import type { PhotoKey } from "@/lib/photos";
import type { ProjektStan } from "@/lib/topProjekti";
import { UnitStrip } from "./UnitStrip";

export type ProjektKartica = { title: string; loc: string; photo: PhotoKey; units: ProjektStan[]; count: string; regija?: string; mjesto?: string; /** zasebna stranica (npr. tip montažne kuće); bez nje vodi na stranicu rubrike */ href?: string };

/** Najniža cijena među jedinicama ("od 145.000 KM"), za spremljene oglase. */
function cijenaOd(units: ProjektStan[]) {
  const broj = (p: string) => Number(p.replace(/[^\d]/g, "")) || Infinity;
  const min = [...units].sort((a, b) => broj(a.price) - broj(b.price))[0];
  return min ? `od ${min.price}` : "";
}

/** Kartica projekta (fotografija preko cijele kartice, naziv i lokacija gore lijevo, srce za spremanje gore desno, jedinice na dnu). */
export function ProjektCard({ p, href: rubrika, className = "w-[196px] md:w-[252px]" }: { p: ProjektKartica; href: string; className?: string }) {
  const montazna = rubrika === "/montazne-kuce";
  const href = p.href ?? rubrika;
  return (
    <article className={`relative h-[177px] overflow-hidden bg-navy text-white md:h-[190px] ${className}`}>
      {/* tamni prelaz gore za naziv, dolje za jedinice */}
      <Photo k={p.photo} alt={p.title} />
      <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.6)_0%,transparent_32%,transparent_50%,rgba(0,0,0,0.8)_100%)]" />
      {/* naziv projekta (podebljan) i lokacija gore lijevo; desno mjesto za srce */}
      <Link href={href} className="absolute inset-x-0 top-0 flex flex-col gap-0.5 py-2.5 pl-3 pr-11 text-white no-underline hover:underline">
        <span className="h-display line-clamp-2 text-[14px] leading-tight md:text-[15px]">{p.title}</span>
        <span className="truncate text-[13px] font-normal leading-tight md:text-[14px]">{p.loc}</span>
      </Link>
      <SrceDugme
        mali
        className="right-2 top-2"
        o={{
          slug: `${montazna ? "kuca" : "projekat"}-${p.title.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-")}`,
          title: p.title,
          loc: p.loc,
          vrsta: montazna ? "Montažna kuća" : "Projekat",
          kategorija: montazna ? "Montažne kuće" : "Novogradnja",
          m2: 0,
          povrsina: "",
          price: cijenaOd(p.units),
          dana: -1,
          photos: [p.photo, ...p.units.map((u) => u.photo)].filter((k, i, a) => a.indexOf(k) === i).slice(0, 6),
          href,
        }}
      />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 pb-2">
        <Link href={href} className="px-2 text-[12px] text-white no-underline hover:underline md:text-[13px]">
          {p.count} →
        </Link>
        {/* jedinice: male bijele kartice, prevlače se ili listaju strelicama */}
        <UnitStrip units={p.units} href={href} />
      </div>
    </article>
  );
}

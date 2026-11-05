import Link from "next/link";
import { Photo } from "@/components/Photo";
import type { PhotoKey } from "@/lib/photos";
import type { ProjektStan } from "@/lib/topProjekti";
import { UnitStrip } from "./UnitStrip";

export type ProjektKartica = { title: string; loc: string; photo: PhotoKey; units: ProjektStan[]; count: string; regija?: string; mjesto?: string };

/** Kartica projekta (fotografija preko cijele kartice, naziv i lokacija gore lijevo, jedinice na dnu). */
export function ProjektCard({ p, href, className = "w-[196px] md:w-[252px]" }: { p: ProjektKartica; href: string; className?: string }) {
  return (
    <article className={`relative h-[177px] overflow-hidden bg-navy text-white md:h-[190px] ${className}`}>
      {/* tamni prelaz gore za naziv, dolje za jedinice */}
      <Photo k={p.photo} alt={p.title} />
      <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.6)_0%,transparent_32%,transparent_50%,rgba(0,0,0,0.8)_100%)]" />
      {/* naziv projekta (podebljan) i lokacija gore lijevo */}
      <Link href={href} className="absolute inset-x-0 top-0 flex flex-col gap-0.5 px-3 pt-2.5 text-white no-underline hover:underline">
        <span className="h-display line-clamp-2 text-[14px] leading-tight md:text-[15px]">{p.title}</span>
        <span className="truncate text-[13px] font-normal leading-tight md:text-[14px]">{p.loc}</span>
      </Link>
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

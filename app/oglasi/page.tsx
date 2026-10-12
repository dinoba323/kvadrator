import type { Metadata } from "next";
import Link from "next/link";
import { Diamond } from "@/components/brand/icons";
import { Logo } from "@/components/brand/Logo";
import { SimpleHeader } from "@/components/layout/SimpleHeader";
import { Photo } from "@/components/Photo";
import { CATS } from "@/lib/categories";
import { OGLASI } from "@/lib/oglasi";

export const metadata: Metadata = {
  title: "Oglasi po tipu nekretnine",
  description: "Primjer stranice oglasa za svaki tip nekretnine, sa svim atributima iz kataloga.",
};

export default function OglasiPage() {
  const cats = CATS.filter((c) => OGLASI.some((o) => o.cat === c.id));
  return (
    <div className="min-h-screen bg-sand text-navy">
      <SimpleHeader
        ctaHref="/#koraci"
        nav={[
          { href: "/", label: "Prodaja" },
          { href: "/", label: "Najam" },
          { href: "/", label: "Novogradnja" },
          { href: "/", label: "Tražim nekretninu" },
        ]}
      />
      <main className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 pb-[72px] pt-8">
        <header className="flex flex-col gap-2">
          <h1 className="h-display m-0 text-[32px] leading-[1.1] sm:text-[44px]">Oglasi po tipu nekretnine</h1>
          <p className="m-0 max-w-[720px] text-[17px] text-muted">
            Primjer stranice oglasa za svaki od {cats.length} tipova nekretnina, za prodaju i najam, sa svim atributima iz kataloga.
          </p>
        </header>
        {cats.map((c) => (
          <section key={c.id} aria-label={c.label} className="flex flex-col gap-4">
            <h2 className="h-display m-0 flex items-center gap-3 text-2xl">
              <Diamond width={18} height={13} />
              {c.label}
            </h2>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5">
              {OGLASI.filter((o) => o.cat === c.id).map((o) => (
                <Link
                  key={o.slug}
                  href={`/oglas/${o.slug}`}
                  className="flex flex-col overflow-hidden rounded-[20px] bg-white no-underline shadow-[0_8px_24px_rgba(0,51,102,0.08)] hover:no-underline"
                >
                  <div className="relative h-44 bg-sky">
                    <Photo k={o.photos[0].k} alt={o.photos[0].alt} />
                    <span className="absolute left-3 top-3 rounded-full bg-navy px-3 py-1 text-[13px] font-bold text-white">{o.vrstaLabel}</span>
                  </div>
                  <div className="flex flex-col gap-1 p-5">
                    <span className="h-display text-xl">{o.price.main}</span>
                    <span className="font-bold leading-snug">{o.title}</span>
                    <span className="text-sm text-muted">{o.location}</span>
                    <span className="mt-2 text-sm text-muted">{o.attrCount} atributa</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </main>
      <footer className="border-t border-line-soft bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-8">
          <Logo height={36} />
          <span className="text-sm text-muted">© 2026 Kvadrator. Sva prava zadržana.</span>
        </div>
      </footer>
    </div>
  );
}

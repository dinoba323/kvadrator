import Link from "next/link";
import type { ReactNode } from "react";
import { Footer2 } from "@/components/home2/Sections";
import { CatIcon } from "@/components/home2/CatIcon";
import { Header2 } from "@/components/home2/Header2";
import { MapCard } from "@/components/oglas/MapCard";
import { HOME2 } from "@/lib/home2";
import { localize, tr, type Market } from "@/lib/i18n";
import HIGHLIGHTS from "@/lib/oglasHighlights.json";
import type { Oglas } from "@/lib/oglasi";
import type { PhotoKey } from "@/lib/photos";
import { Gallery } from "./Gallery";
import { HlIcon } from "./HlIcon";
import { SpremiDugme } from "@/components/nalog/SpremiDugme";
import { m2IzTeksta } from "@/lib/kategorijaIzNaslova";
import { Podijeli } from "./Podijeli";
import { QuickContact } from "./QuickContact";

import { T, TF, TX } from "@/components/T";
/** Grupe koje nisu podaci o nekretnini (prikazane su drugdje ili su interne). */
const HIDDEN_GROUPS = new Set(["Opis i mediji", "Oglašivač", "Status i meta", "Funkcije platforme"]);

/** Boje kategorija s početne, da grupe atributa ne budu jednolične. */
const GROUP_COLORS = HOME2.cats.map((c) => c.colors.r);

function ChevronDown() {
  return (
    <svg className="chev ml-auto flex-none transition-transform" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Jednostavna stranica oglasa: fotografije, cijena, četiri glavna podatka i kontakt jednim klikom.
 * Svi ostali atributi iz kataloga su ispod, pod „Ako vas zanima još“, u zatvorenim grupama.
 */
export function OglasView2({
  oglas,
  m,
  traka,
  arhiva,
  oznaka,
}: {
  oglas: Oglas;
  m: Market;
  /** Traka odmah ispod zaglavlja (npr. podaci o završetku arhiviranog oglasa). */
  traka?: ReactNode;
  /** Arhivirani oglas: bez kontakta, dijeljenja i donje trake za poziv. */
  arhiva?: boolean;
  /** Prodan ili iznajmljen oglas koji ostaje javan: oznaka u naslovu i preko svih fotografija. */
  oznaka?: string;
}) {
  const tj = (s: string) => tr(m, s, { premjesti: false });
  const cat = HOME2.cats.find((c) => c.id === oglas.cat)!;
  const col = cat.colors;
  const lead = HOME2.featured.find((f) => f.slug === oglas.slug)?.photo;
  // vlastite fotografije oglasa, dopunjene fotografijama iz iste kategorije da galerija ne bude prazna
  const own: { k: PhotoKey; alt: string }[] = lead ? [{ k: lead, alt: oglas.title }, ...oglas.photos.filter((p) => p.k !== lead)] : oglas.photos;
  const extra = [...(HOME2.rows.find((r) => r.cat === oglas.cat)?.cards ?? []), ...HOME2.featured.filter((f) => f.cat === oglas.cat)].map((c) => ({ k: c.photo, alt: oglas.title }));
  const photos = [...own, ...extra].filter((p, i, a) => a.findIndex((q) => q.k === p.k) === i).slice(0, 7);
  const highlights = localize(m, oglas.istaknuto ?? (HIGHLIGHTS as Record<string, { icon: string; title: string; text: string }[]>)[oglas.cat] ?? []);
  const groups = oglas.groups.filter((g) => !HIDDEN_GROUPS.has(g.title));
  const shown = groups.reduce((n, g) => n + g.rows.length, 0);

  return (
    <div className="bg-white pb-24 text-navy md:pb-0">
      <Header2 />
      {traka}

      <nav aria-label={tj("Putanja")} className="flex flex-wrap gap-x-2 gap-y-1 border-b border-band-line bg-band px-4 py-2.5 text-sm text-muted md:px-8">
        <Link href="/"><T>Početna</T></Link>
        <span aria-hidden="true">›</span>
        <Link href="/oglasi"><TX>{oglas.catLabel}</TX></Link>
        <span aria-hidden="true">›</span>
        <span><TX>{oglas.crumbCity}</TX></span>
      </nav>

      <main>
        <section aria-label={tj("Fotografije")} className="md:max-w-[1320px] md:px-8 md:pt-6">
          <Gallery photos={photos} total={Math.max(oglas.photoCount, photos.length)} tint={col.l} oznaka={oznaka} />
        </section>

        <div className="flex max-w-[1320px] flex-wrap items-start gap-x-10 gap-y-6 px-4 pb-14 pt-5 md:px-8 md:pt-8">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-8">
            {/* naslov i cijena */}
            <section aria-label="Naslov oglasa" className="flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="tint inline-flex items-center gap-1.5 py-1 pl-1.5 pr-3 text-[13px] font-bold" style={{ "--tint": col.t } as React.CSSProperties}>
                  <CatIcon id={oglas.cat} height={22} shadow={false} />
                  <TX>{oglas.catLabel}</TX>
                </span>
                <span className="bg-navy px-3 py-1 text-[13px] font-bold text-white"><TX>{oglas.vrstaLabel}</TX></span>
                {oglas.badges
                  .filter((b) => b.startsWith("Sniženo"))
                  .map((b) => (
                    <span key={b} className="bg-sun px-3 py-1 text-[13px] font-bold"><TX>{b}</TX></span>
                  ))}
              </div>
              <h1 className="h-display m-0 text-[24px] leading-[1.2] md:text-[32px]">
                {oznaka && <span className="mr-3 inline-block -translate-y-[3px] bg-sun px-2.5 py-1 align-middle text-[15px] uppercase tracking-[0.12em] md:text-[17px]"><TX>{oznaka}</TX></span>}
                {oglas.title}
              </h1>
              <p className="m-0 text-base text-muted md:text-lg"><TX>{oglas.location}</TX></p>
              <p className="m-0 mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="h-display bg-sun px-3 py-2 text-[26px] leading-none md:px-4 md:text-[32px]"><TX>{oglas.price.main}</TX></span>
                {oglas.price.sub && <span className="text-[15px] text-muted"><TX>{oglas.price.sub}</TX></span>}
                {oglas.price.old && <span className="text-[15px] text-muted line-through"><TX>{oglas.price.old}</TX></span>}
              </p>
            </section>

            {/* 3-4 stvari koje prodaju nekretninu, na podlozi u boji kategorije */}
            {highlights.length > 0 && (
              <section aria-label={tj("Zašto baš ova nekretnina")} className="tint p-4 md:p-6" style={{ "--tint": col.t } as React.CSSProperties}>
                <h2 className="h-display m-0 mb-4 flex items-center gap-2.5 text-lg md:text-xl">
                  <span aria-hidden="true" className="h-3 w-3 flex-none" style={{ background: col.d }} />
                  <T>Zašto baš ova nekretnina</T>
                </h2>
                <div className="grid gap-2.5 sm:grid-cols-2 md:gap-3">
                  {highlights.map((h) => (
                    <div key={h.title} className="flex items-start gap-3.5 bg-white p-3.5">
                      <span className="flex h-11 w-11 flex-none items-center justify-center" style={{ background: col.d }}>
                        <HlIcon name={h.icon} color="#ffffff" />
                      </span>
                      <div className="min-w-0 pt-0.5">
                        <div className="h-display text-[16px] leading-snug"><TX>{h.title}</TX></div>
                        <div className="text-[14px] leading-snug text-muted"><TX>{h.text}</TX></div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* osnovni podaci: četiri bloka, svaki s trakom u jednoj od boja sajta */}
            <section aria-label={tj("Osnovni podaci")} className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
              {oglas.keyFacts.map((f, i) => (
                <div key={f.value + f.sub} className="flex flex-col gap-0.5 border-t-4 bg-ice px-4 py-3" style={{ borderColor: ["#003366", "#3399cc", "#ffc93c", col.r][i % 4] }}>
                  <span className="h-display text-lg leading-tight"><TX>{f.value}</TX></span>
                  <span className="text-[13px] leading-snug text-ink"><TX>{f.sub}</TX></span>
                </div>
              ))}
            </section>

            <section aria-label={tj("Opis")} className="flex flex-col gap-2.5">
              {oglas.description.map((p) => (
                <p key={p} className="m-0 text-[17px] leading-relaxed text-ink"><TX>{p}</TX></p>
              ))}
            </section>

            {/* ostali atributi */}
            <section aria-label={tj("Ako vas zanima još")} className="flex flex-col gap-3 border-t border-band-line bg-band p-4 md:p-6">
              <div>
                <h2 className="h-display m-0 flex items-center gap-2.5 text-[22px] md:text-[26px]">
                  <span aria-hidden="true" className="h-3.5 w-3.5 flex-none bg-navy" />
                  <T>Ako vas zanima još</T>
                </h2>
                <p className="m-0 mt-1 text-[15px] text-muted"><TF s="Svi podaci o nekretnini ({a}), složeni po temama. Otvorite samo ono što vas zanima." v={{ a: shown }} /></p>
              </div>
              <div className="flex flex-col gap-2">
                {groups.map((g, gi) => (
                  <details key={g.title} className="acc border-l-4 bg-white px-4 md:px-5" style={{ borderColor: GROUP_COLORS[gi % GROUP_COLORS.length] }}>
                    <summary className="flex min-h-14 cursor-pointer items-center gap-3 text-[17px] font-bold">
                      <TX>{g.title}</TX>
                      <span className="text-sm font-normal text-muted"><TX>{g.rows.length}</TX></span>
                      <ChevronDown />
                    </summary>
                    <dl className="m-0 pb-3">
                      {g.rows.map((r, i) => (
                        <div key={`${r.dt}-${i}`} className={`flex justify-between gap-4 py-2.5 ${i < g.rows.length - 1 ? "border-b border-line-soft" : ""}`}>
                          <dt className="text-muted"><TX>{r.dt}</TX></dt>
                          <dd className="m-0 text-right font-bold"><TX>{r.dd}</TX></dd>
                        </div>
                      ))}
                    </dl>
                  </details>
                ))}
              </div>
            </section>
          </div>

          {/* kontakt i mapa */}
          <aside id="kontakt" aria-label={tj("Kontakt")} className="flex w-full min-w-0 flex-[1_1_340px] flex-col gap-5 self-start md:sticky md:top-6">
            <div className="flex flex-col gap-4 border-t-[6px] border-navy bg-white p-5 shadow-[0_18px_44px_rgba(0,51,102,0.14)] md:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 flex-none items-center justify-center text-lg font-bold text-white" style={{ background: col.d }}>
                  {oglas.advertiser.private ? "V" : "A"}
                </span>
                <div className="min-w-0">
                  <div className="font-bold"><TX>{oglas.advertiser.name}</TX></div>
                  <div className="text-sm text-muted"><TX>{oglas.advertiser.private ? "Privatna osoba" : (oglas.uloga ?? "Agencija, provjeren oglašivač")}</TX></div>
                </div>
              </div>
              {/* WhatsApp ide na broj oglašivača (wa.me link, bez troškova) */}
              {!arhiva && <QuickContact m={m} phone={oglas.advertiser.phone} whatsapp={oglas.advertiser.phone} subject={oglas.title} oglas={{ slug: oglas.slug, naslov: oglas.title, mjesto: oglas.location, cijena: oglas.price.main, foto: oglas.photos[0]?.k, privatni: oglas.advertiser.private }} />}
              <p className="m-0 text-[13px] text-muted">
                <TF s="Šifra {a}, objavljeno {b}" v={{ a: oglas.code, b: oglas.published }} />
              </p>
              {!arhiva && (
                <div className="flex flex-col gap-3 border-t border-line-soft pt-4">
                  <SpremiDugme
                    o={{
                      slug: oglas.slug,
                      title: oglas.title,
                      loc: oglas.location,
                      vrsta: oglas.vrstaLabel,
                      kategorija: oglas.catLabel,
                      m2: m2IzTeksta(oglas.keyFacts.find((f) => f.icon === "area")?.value ?? ""),
                      price: oglas.price.main,
                      oldPrice: oglas.price.old,
                      dana: -1,
                      photos: oglas.photos.map((f) => f.k),
                    }}
                  />
                  <Podijeli tekst={`${oglas.title}, ${oglas.location}, ${oglas.price.main}`} />
                </div>
              )}
            </div>
            <MapCard area={oglas.mapArea} pin={oglas.price.pin} nearby={oglas.nearby} labels={oglas.mapLabels} directions={oglas.directions} />
          </aside>
        </div>
      </main>

      {/* mobitel: cijena i poziv uvijek pri ruci, odmah iznad donje plave trake (MobileNav, 51 px) */}
      <div className={`fixed inset-x-0 bottom-[calc(51px+env(safe-area-inset-bottom))] z-20 ${arhiva ? "hidden" : "flex"} items-center gap-2 border-t border-sky bg-white px-4 py-2.5 md:hidden`}>
        <span className="h-display mr-auto min-w-0 truncate bg-sun px-2.5 py-1.5 text-lg leading-none"><TX>{oglas.price.main}</TX></span>
        <a href={`tel:${oglas.advertiser.phone.replace(/\s/g, "")}`} className="btn-primary min-h-11 px-4 text-[15px]">
          <T>Pozovi</T>
        </a>
        <a href="#kontakt" className="h-display flex min-h-11 items-center bg-ice px-4 text-[15px] no-underline">
          <T>Poruka</T>
        </a>
      </div>

      <Footer2 m={m} />
    </div>
  );
}

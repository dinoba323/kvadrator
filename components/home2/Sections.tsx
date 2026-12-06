import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { SrceDugme } from "@/components/nalog/SpremiDugme";
import { TemaIzbor } from "@/components/nalog/NalogMeni";
import { Photo } from "@/components/Photo";
import { HOME2 } from "@/lib/home2";
import { m2IzTeksta } from "@/lib/kategorijaIzNaslova";
import { EPIZODE } from "@/lib/tv";
import { localize, MARKET_INFO, tr, zemlja, type Market } from "@/lib/i18n";
import { lokacijaOglasa, regijeTrzista } from "@/lib/lokacija";
import type { PhotoKey } from "@/lib/photos";
import { NOVI_PROJEKTI, PROJEKT_STANOVI, type ProjektStan } from "@/lib/topProjekti";
import { CatIcon } from "./CatIcon";
import { JezikSelect, RegionSelect } from "./RegionSelect";
import { ProjektCard, type ProjektKartica } from "./ProjektCard";
import { ProjektiFilter } from "./ProjektiFilter";
import { MontazneFirmiFilter, MontazneFirmiRow } from "./MontazneFirmi";
import { BareRow, RowHeading, ScrollRow } from "./ScrollRow";

import { T, TX } from "@/components/T";
const COLORS = Object.fromEntries(HOME2.cats.map((c) => [c.id, c.colors]));

function Pill({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className={`block px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wide ${dark ? "bg-navy text-white" : "bg-white text-navy"}`}>{children}</span>
  );
}

/** Kvadrator TV na žutoj traci, da se izdvoji od ostatka stranice. */
export function KvadratorTV({ m }: { m: Market }) {
  return (
    <ScrollRow
      id="tv"
      label="Kvadrator TV"
      bg="#ffc93c"
      darkArrows
      more={{ href: "/tv", text: "Sve epizode" }}
      className="!pb-3.5 !pt-8 md:!pb-9 md:!pt-16"
      heading={
        <>
          <span className="mb-2.5 inline-flex items-center gap-2 bg-navy px-3 py-1.5 text-[13px] font-bold text-sun">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <rect x="3" y="6" width="18" height="12" rx="3" fill="none" stroke="currentColor" strokeWidth="2.2" />
              <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" />
            </svg>
            <TX>{tr(m, "Nove epizode svake sedmice")}</TX>
          </span>
          <h2 className="h-display m-0 text-[30px] leading-[1.05] md:text-[46px]"><T>Kvadrator TV</T></h2>
          <p className="m-0 mt-2 max-w-[620px] text-[15px] md:text-lg"><T>Video obilasci nekretnina i savjeti za kupce.</T></p>
        </>
      }
    >
      {localize(m, EPIZODE.filter((e) => !e.short).slice(0, 8)).map((t) => (
        <Link key={t.slug} href={`/tv/${t.slug}`} className="lift flex w-[220px] flex-col gap-2.5 text-navy no-underline md:w-[260px]">
          <div className="relative aspect-square overflow-hidden bg-navy">
            <Photo k={t.photo} alt={t.title} />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent from-45% to-[rgba(0,51,102,0.55)]" />
            <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <rect width="48" height="48" fill="#ffc93c" />
              <path d="M19 15l15 9-15 9z" fill="#003366" />
            </svg>
            <span className="absolute bottom-2.5 right-2.5 bg-black/60 px-2 py-0.5 text-[13px] font-bold text-white">{t.dur}</span>
            <span className="absolute left-0 top-0">
              <Pill>{t.tag}</Pill>
            </span>
          </div>
          <span className="h-display text-[15px] leading-[1.3] md:text-[17px]">{t.title}</span>
        </Link>
      ))}
    </ScrollRow>
  );
}

/** Mala traka Kvadrator TV-a pored brzih linkova na vrhu početne; kartice se prevlače vodoravno. */
export function TvStrip({ m }: { m: Market }) {
  return (
    <section aria-label="Kvadrator TV" className="flex h-full min-w-0 flex-col gap-2 border border-sky bg-white px-3 py-2.5 text-navy">
      <div className="flex items-center justify-between gap-3">
        <span className="h-display text-[15px]"><T>Kvadrator TV</T></span>
        <Link href="/tv" className="text-[13px] text-navy no-underline hover:underline">
          <T>Sve epizode ›</T>
        </Link>
      </div>
      <div className="flex min-h-0 flex-1 snap-x snap-mandatory gap-2.5 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {localize(m, EPIZODE.filter((e) => !e.short).slice(0, 8)).map((t) => (
          <Link
            key={t.slug}
            href={`/tv/${t.slug}`}
            className="relative flex aspect-square h-[130px] flex-none snap-start overflow-hidden bg-navy text-white no-underline md:h-full"
          >
            <Photo k={t.photo} alt="" />
            <span className="absolute inset-0 bg-gradient-to-b from-transparent from-30% to-[rgba(0,0,0,0.75)]" />
            <svg viewBox="0 0 48 48" width="32" height="32" aria-hidden="true" className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
              <path d="M17 12l19 12-19 12z" fill="#ffffff" />
            </svg>
            <span className="absolute inset-x-2 bottom-1.5 line-clamp-2 text-[12px] leading-tight">{t.title}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** 1 stan, 2–4 stana, 5 i više stanova (11–14 stanova). */
function stanova(n: number) {
  const d = n % 10, h = n % 100;
  if (d === 1 && h !== 11) return "stan";
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return "stana";
  return "stanova";
}


/** "Zgrada uz Miljacku, Grbavica" -> naziv "Zgrada uz Miljacku" i lokacija "Grbavica". */
function nazivILokacija(full: string) {
  const i = full.indexOf(", ");
  return i < 0 ? { title: full, loc: "" } : { title: full.slice(0, i), loc: full.slice(i + 2) };
}

/** Naslov trake ili bloka: mali naslov lijevo, opcionalni link desno. */
function RowHead({ title, href, more, as: Tag = "h2" }: { title: string; href?: string; more?: string; as?: "h1" | "h2" }) {
  return (
    <div className="flex w-full max-w-[1920px] items-center justify-between gap-6 px-4 pt-1 md:px-8 md:pt-0">
      <Tag className="m-0 text-[14px] font-normal leading-[1.15] text-[#333333] md:text-[20px]"><T>{title}</T></Tag>
      {href && more && (
        <Link href={href} className="h-display flex-none py-2 text-[15px] text-[#333333] no-underline hover:underline">
          <T>{more}</T> ›
        </Link>
      )}
    </div>
  );
}

/**
 * Traka s karticama projekata, iste visine i izgleda kao "Novi oglasi": fotografija preko cijele kartice,
 * naziv i raspon cijena gore lijevo, a na dnu jedinice (stanovi ili modeli) koje se prevlače.
 */
function ProjektiRow({ title, href, more, items }: { title: string; href: string; more?: string; items: ProjektKartica[] }) {
  return (
    <section aria-label={title} className="flex flex-col gap-2 bg-white pb-1 md:gap-3 md:pb-3">
      <RowHead title={title} href={href} more={more} />
      <BareRow label={title}>
        {items.map((p) => (
          <ProjektCard key={p.title} p={p} href={href} />
        ))}
      </BareRow>
    </section>
  );
}

const projektStanovi = (title: string, photo: PhotoKey, units: ProjektStan[]): ProjektKartica => ({
  ...nazivILokacija(title),
  photo,
  units,
  count: `${units.length} ${stanova(units.length)} u ovom projektu`,
});

/** Traka "Novogradnja – Top projekti": projekti sa stanovima u ponudi. */
export function TopProjekti({ m }: { m: Market }) {
  const H = localize(m, HOME2);
  const stanovi = localize(m, PROJEKT_STANOVI);
  // ključ tabele stanova je izvorni (nelokalizovani) naziv projekta
  const items = H.novogradnja.map((p, i) => projektStanovi(p.title, p.photo, stanovi[HOME2.novogradnja[i].title] ?? []));
  return <ProjektiRow title="Novogradnja – Top projekti" href="/novogradnja" more="Svi projekti" items={items} />;
}

/**
 * Traka "Montažne kuće": tipovi kuća proizvođača iz Alata, izdvojeni prvi (kartica vodi na stranicu tipa, modeli
 * na stranice modela).
 */
export function MontazneKuce() {
  return (
    <section aria-label="Montažne kuće" className="flex flex-col gap-2 bg-white pb-1 md:gap-3 md:pb-3">
      <RowHead title="Montažne kuće" href="/montazne-kuce" more="Svi modeli" />
      <MontazneFirmiRow label="Montažne kuće" href="/montazne-kuce" />
    </section>
  );
}

/**
 * Raspored zasebne stranice rubrike (Novogradnja, Montažne kuće): red izdvojenih koji se prevlači,
 * plava traka s naslovom, pa nove kartice u mreži s filterima lijevo.
 */
function RubrikaLanding(props: {
  title: string;
  href: string;
  izdvojeniTitle: string;
  noviTitle: string;
  izdvojeni: ProjektKartica[];
  novi: ProjektKartica[];
  kind: "stanovi" | "modeli";
  m: Market;
  /** umjesto kartica izdvojenih i mreže novih (npr. tipovi kuća iz demo baze, koji se čitaju u pregledniku) */
  izdvojeniRed?: React.ReactNode;
  noviFilter?: React.ReactNode;
}) {
  return (
    <main className="pb-12 md:pb-16">
      <div className="pt-4 md:pt-6">
        {props.izdvojeniRed ? (
          <section aria-label={props.izdvojeniTitle} className="flex flex-col gap-2 bg-white pb-1 md:gap-3 md:pb-3">
            <RowHead title={props.izdvojeniTitle} />
            {props.izdvojeniRed}
          </section>
        ) : (
          <ProjektiRow title={props.izdvojeniTitle} href={props.href} items={props.izdvojeni} />
        )}
      </div>
      {/* naslov u tankom zlatnom okviru na krem podlozi, isti stil kao okvir izdvojenih nekretnina na početnoj */}
      <div className="max-w-[1920px] px-4 pb-2 pt-3 md:px-8 md:pb-3 md:pt-4">
        <div className="border border-[#c9a659] bg-[#fdf9ef] px-4 py-2 shadow-[0_2px_12px_rgba(201,166,89,0.18)] md:px-6 md:py-2.5">
          <h1 className="m-0 text-[24px] font-normal leading-[1.15] text-[#333333] md:text-[32px]"><T>{props.title}</T></h1>
        </div>
      </div>
      <section aria-label={props.noviTitle} className="flex flex-col gap-2 pt-2 md:gap-3 md:pt-3">
        <RowHead title={props.noviTitle} />
        {/* filteri lijevo, mreža kartica desno */}
        {/* regija i mjesto iz tabele lokacija države odabrane na vrhu stranice */}
        {props.noviFilter ?? <ProjektiFilter items={props.novi.map((p) => ({ ...p, ...lokacijaOglasa(zemlja(props.m), p.loc) }))} regije={regijeTrzista(zemlja(props.m))} href={props.href} kind={props.kind} />}
      </section>
    </main>
  );
}

/** Naslov zasebne stranice rubrike (h1), u istom stilu kao naslovi traka na početnoj. */
function PageHeading({ title, sub }: { title: string; sub: string }) {
  return (
    <>
      <h1 className="h-display m-0 flex items-center gap-3 text-[28px] leading-[1.15] md:text-[40px]">
        <span aria-hidden="true" className="h-3 w-3 flex-none bg-current md:h-4 md:w-4" />
        <T>{title}</T>
      </h1>
      <p className="m-0 mt-1.5 max-w-[640px] text-[15px] text-muted md:text-[17px]"><T>{sub}</T></p>
    </>
  );
}

/**
 * Stranica /novogradnja: naslov, prvi red "Izdvojeni projekti" (traka koja se prevlači, kao na početnoj),
 * pa "Novi projekti" u mreži istih kartica.
 */
export function Novogradnja({ m }: { m: Market }) {
  const H = localize(m, HOME2);
  const stanovi = localize(m, PROJEKT_STANOVI);
  const izdvojeni = H.novogradnja.map((p, i) => projektStanovi(p.title, p.photo, stanovi[HOME2.novogradnja[i].title] ?? []));
  const novi = localize(m, NOVI_PROJEKTI).map((p) => projektStanovi(p.title, p.photo, p.stanovi));
  return (
    <RubrikaLanding title="Novogradnja" href="/novogradnja" izdvojeniTitle="Izdvojeni projekti" noviTitle="Novi projekti" izdvojeni={izdvojeni} novi={novi} kind="stanovi" m={m} />
  );
}

/**
 * Stranica /montazne-kuce: isti raspored kao Novogradnja, s tipovima kuća proizvođača iz Alata: izdvojeni tip svakog
 * proizvođača u traci, a svi tipovi u mreži s filterima.
 */
export function Montazne({ m }: { m: Market }) {
  return (
    <RubrikaLanding
      title="Montažne kuće"
      href="/montazne-kuce"
      izdvojeniTitle="Izdvojene kuće"
      noviTitle="Nove kuće"
      izdvojeni={[]}
      novi={[]}
      izdvojeniRed={<MontazneFirmiRow label="Izdvojene kuće" href="/montazne-kuce" izdvojeni />}
      noviFilter={<MontazneFirmiFilter href="/montazne-kuce" />}
      kind="modeli"
      m={m}
    />
  );
}

/** Stranica /javne-prodaje: sudske i javne prodaje u mreži kartica. */
export function Aukcije({ m }: { m: Market }) {
  const H = localize(m, HOME2);
  return (
    <main className="max-w-[1920px] px-4 pb-12 pt-6 md:px-8 md:pb-16 md:pt-8">
      <PageHeading title="Javne prodaje i aukcije" sub="Sudske i javne prodaje, s datumom licitacije." />
      <ul className="m-0 mt-6 grid list-none grid-cols-2 gap-4 p-0 md:mt-8 md:grid-cols-[repeat(auto-fill,minmax(260px,1fr))] md:gap-6">
        {H.aukcije.map((a) => (
          <li key={a.title} className="flex flex-col gap-2 overflow-hidden rounded-lg border border-sky bg-white pb-4 text-navy">
            <div className="relative aspect-square overflow-hidden">
              <Photo k={a.photo} alt={a.title} />
              <span className="absolute left-0 top-0">
                <Pill dark>{a.kind}</Pill>
              </span>
              <SrceDugme
                className="right-2 top-2"
                o={{
                  slug: `aukcija-${a.title.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-")}`,
                  title: a.title,
                  // javna prodaja nema lokaciju u podacima; datum licitacije ide u naslov kartice
                  loc: "",
                  vrsta: a.kind,
                  kategorija: "Javne prodaje",
                  m2: m2IzTeksta(a.title.split(", ").pop() ?? ""),
                  povrsina: /\d/.test(a.title.split(", ").pop() ?? "") ? a.title.split(", ").pop() : "",
                  price: a.start.replace(/^Početna cijena\s*/, ""),
                  dana: -1,
                  photos: [a.photo],
                  href: "/javne-prodaje",
                }}
              />
            </div>
            <div className="flex flex-col gap-1.5 px-3">
              <h2 className="h-display m-0 text-base leading-[1.3]">{a.title}</h2>
              <span className="text-sm text-ink">{a.start}</span>
              <span className="self-start bg-sun px-2.5 py-1 text-[13px] font-bold">{a.date}</span>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}

export function Znanje({ m }: { m: Market }) {
  const H = localize(m, HOME2);
  return (
    <ScrollRow
      id="znanje"
      label="Zanimljivosti i znanje"
      className="!pt-3 md:!pt-[22px]"
      heading={<RowHeading title="Zanimljivosti i znanje" sub="Kratko o dokumentima, kvadraturi i troškovima." />}
      more={{ href: "#znanje", text: "Svi tekstovi" }}
    >
      {H.znanje.map((z) => {
        const c = COLORS[z.cat];
        return (
          <article key={z.title} className="tint flex w-[260px] flex-col gap-2.5 p-[22px] md:w-[300px]" style={{ "--tint": c.t } as React.CSSProperties}>
            <div className="flex items-center gap-2.5">
              <CatIcon id={z.cat} height={34} shadow={false} />
              <span className="tint-tekst text-[13px] font-bold" style={{ "--tint-tekst": c.d } as React.CSSProperties}>{z.kicker}</span>
            </div>
            <h3 className="h-display m-0 text-lg leading-[1.2] md:text-xl">{z.title}</h3>
            <p className="m-0 text-[15px] leading-normal text-ink">{z.text}</p>
          </article>
        );
      })}
    </ScrollRow>
  );
}

export function Regije({ m }: { m: Market }) {
  const H = localize(m, HOME2);
  return (
    <section aria-label="Pretraga po regijama" className="bg-white py-8 md:py-14">
      <div className="mb-4 max-w-[1920px] px-4 md:mb-6 md:px-8">
        <RowHeading title="Gdje tražite?" sub="BiH, Hrvatska, Crna Gora i Srbija." />
      </div>
      <div className="flex max-w-[1920px] flex-wrap gap-x-8 gap-y-5 px-4 md:px-8">
        {[...H.regije].sort((a, b) => Number(b.country === MARKET_INFO[zemlja(m)].country) - Number(a.country === MARKET_INFO[zemlja(m)].country)).map((r) => (
          <div key={r.country} className="min-w-0 flex-[1_1_240px]">
            <h3 className="h-display m-0 mb-2.5 text-base">{r.country}</h3>
            <div className="flex flex-wrap gap-1.5">
              {r.cities.map((c) => (
                <a key={c} href="#" className="bg-ice px-3 py-1.5 text-sm no-underline hover:underline">
                  {c}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Kontakt({ m }: { m: Market }) {
  return (
    <section aria-label="Objava oglasa i pomoć" className="bg-navy py-8 text-white md:py-16">
      <div className="flex max-w-[1920px] flex-wrap items-center gap-6 px-4 md:gap-12 md:px-8">
        <div className="relative h-[220px] min-w-0 flex-[1_1_360px] overflow-hidden md:h-80">
          <Photo k="komsije" alt="Komšije ispred dućana u starom dijelu grada" />
        </div>
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5">
          <h2 className="h-display m-0 text-[26px] leading-[1.12] md:text-[38px]"><T>Prodajete ili izdajete?</T></h2>
          <p className="m-0 text-base leading-[1.55] text-sky md:text-lg">
            <TX>{tr(m, "Objava je besplatna. Pitamo samo ono što kupce zanima, a ako zapne, javite nam se.")}</TX>
          </p>
          <div className="mt-1 flex flex-wrap gap-2.5">
            <a href="#" className="h-display inline-flex min-h-[52px] items-center bg-sun px-6 text-base text-navy no-underline">
              <T>Objavi oglas</T>
            </a>
            <a href="tel:+38733000000" className="h-display inline-flex min-h-[52px] items-center border-2 border-white px-[22px] text-base text-white no-underline">
              Pozovi +387 33 000 000
            </a>
          </div>
          <p className="m-0 text-sm text-sky"><T>Korisnička podrška: ponedjeljak – subota, 8 – 20 h</T></p>
        </div>
      </div>
    </section>
  );
}

const SEL_DNO = "h-9 cursor-pointer border border-sky bg-white px-2 text-[14px] text-navy outline-none";

export function Footer2({ m }: { m: Market }) {
  const H = localize(m, HOME2);
  const cols: [string, { href: string; text: string }[]][] = [
    ["Kategorije", H.cats.slice(0, 6).map((c) => ({ href: `/oglas/${c.slug}`, text: c.label }))],
    [
      "Rubrike",
      [
        { href: "/novogradnja", text: "Novogradnja" },
        { href: "/montazne-kuce", text: "Montažne kuće" },
        { href: "/javne-prodaje", text: "Javne prodaje" },
        { href: "/tv", text: "Kvadrator TV" },
      ],
    ],
    [
      "Pomoć",
      [
        { href: "#", text: "Kako objaviti oglas" },
        { href: "#", text: "Pravila oglašavanja" },
        { href: "#", text: "Kontakt" },
      ],
    ],
  ];
  return (
    <footer className="border-t border-line-soft bg-white">
      <div className="flex max-w-[1920px] flex-wrap gap-x-10 gap-y-7 px-4 pb-6 pt-8 md:px-8 md:pt-12">
        <div className="flex flex-[2_1_260px] flex-col gap-3">
          <Link href="/" aria-label="Kvadrator – početna" className="flex self-start no-underline">
            <Logo height={36} />
          </Link>
          <p className="m-0 max-w-[320px] text-sm text-muted">{tr(m, "Oglasnik nekretnina za Bosnu i Hercegovinu, Hrvatsku, Crnu Goru i Srbiju.", { premjesti: false })}</p>
        </div>
        {cols.map(([t, links]) => (
          <div key={t} className="flex-[1_1_150px]">
            <h3 className="h-display m-0 mb-2.5 text-[15px]">{tr(m, t, { premjesti: false })}</h3>
            {links.map((l) => (
              <a key={l.text} href={l.href} className="block py-1 text-sm text-ink no-underline hover:underline">
                {tr(m, l.text, { premjesti: false })}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="max-w-[1920px] border-t border-line-soft px-4 pb-6 pt-3.5 text-[13px] text-muted md:px-8">
        {/* zemlja (oglasi, mjesta, valuta) i jezik prikaza su odvojeni izbori */}
        <div className="mb-3 flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="flex items-center gap-2">
            <span aria-hidden="true">{tr(m, "Zemlja")}</span>
            <RegionSelect id="zemlja-dno" className={SEL_DNO} />
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden="true">{tr(m, "Jezik")}</span>
            <JezikSelect id="jezik-dno" className={SEL_DNO} />
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden="true">{tr(m, "Tema")}</span>
            <TemaIzbor naslov={false} className="flex h-9 items-center text-[14px] text-navy" />
          </span>
        </div>
        <TX>{tr(m, "© 2026 Kvadrator. Primjeri oglasa i cijene na ovoj stranici su ilustrativni.")}</TX>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Photo } from "@/components/Photo";
import { HOME2 } from "@/lib/home2";
import { EPIZODE } from "@/lib/tv";
import { localize, MARKET_INFO, MARKETS, tr, type Market } from "@/lib/i18n";
import { CatIcon } from "./CatIcon";
import { RowHeading, ScrollRow } from "./ScrollRow";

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
            {tr(m, "Nove epizode svake sedmice")}
          </span>
          <h2 className="h-display m-0 text-[30px] leading-[1.05] md:text-[46px]">Kvadrator TV</h2>
          <p className="m-0 mt-2 max-w-[620px] text-[15px] md:text-lg">Video obilasci nekretnina i savjeti za kupce.</p>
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
    <section aria-label="Kvadrator TV" className="flex h-full min-w-0 flex-col gap-2 rounded-lg border border-sky bg-white px-3 py-2.5 text-navy">
      <div className="flex items-center justify-between gap-3">
        <span className="h-display text-[15px]">Kvadrator TV</span>
        <Link href="/tv" className="text-[13px] text-navy no-underline hover:underline">
          Sve epizode ›
        </Link>
      </div>
      <div className="flex min-h-0 flex-1 snap-x snap-mandatory gap-2.5 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {localize(m, EPIZODE.filter((e) => !e.short).slice(0, 8)).map((t) => (
          <Link
            key={t.slug}
            href={`/tv/${t.slug}`}
            className="relative flex aspect-square h-[130px] flex-none snap-start overflow-hidden rounded-md bg-navy text-white no-underline md:h-full"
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

/** Naslov zasebne stranice rubrike (h1), u istom stilu kao naslovi traka na početnoj. */
function PageHeading({ title, sub }: { title: string; sub: string }) {
  return (
    <>
      <h1 className="h-display m-0 flex items-center gap-3 text-[28px] leading-[1.15] md:text-[40px]">
        <span aria-hidden="true" className="h-3 w-3 flex-none bg-current md:h-4 md:w-4" />
        {title}
      </h1>
      <p className="m-0 mt-1.5 max-w-[640px] text-[15px] text-muted md:text-[17px]">{sub}</p>
    </>
  );
}

/** Stranica /novogradnja: projekti u izgradnji u mreži kartica. */
export function Novogradnja({ m }: { m: Market }) {
  const H = localize(m, HOME2);
  return (
    <main className="max-w-[1920px] px-4 pb-12 pt-6 md:px-8 md:pb-16 md:pt-8">
      <PageHeading title="Novogradnja" sub="Stanovi u izgradnji, s rokom useljenja." />
      <ul className="m-0 mt-6 grid list-none grid-cols-2 gap-4 p-0 md:mt-8 md:grid-cols-[repeat(auto-fill,minmax(260px,1fr))] md:gap-6">
        {H.novogradnja.map((n) => (
          <li key={n.title} className="flex flex-col gap-2 text-navy">
            <div className="relative aspect-square overflow-hidden rounded-lg">
              <Photo k={n.photo} alt={n.title} />
              <span className="absolute left-0 top-0">
                <Pill>{n.status}</Pill>
              </span>
            </div>
            <h2 className="h-display m-0 text-base leading-[1.3]">{n.title}</h2>
            <span className="text-sm text-ink">{n.facts}</span>
            <span className="text-sm text-muted">{n.date}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}

/** Stranica /montazne-kuce: modeli kuća s cijenom po kvadratu u mreži kartica. */
export function Montazne({ m }: { m: Market }) {
  const H = localize(m, HOME2);
  return (
    <main className="max-w-[1920px] px-4 pb-12 pt-6 md:px-8 md:pb-16 md:pt-8">
      <PageHeading title="Montažne kuće" sub="Modeli kuća s cijenom po kvadratu." />
      <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 md:mt-8 md:grid-cols-[repeat(auto-fill,minmax(280px,1fr))] md:gap-6">
        {H.montazne.map((mo) => {
          const c = COLORS[mo.icon];
          return (
            <li key={mo.name} className="flex flex-col gap-2 rounded-lg p-[18px] text-navy" style={{ background: c.t }}>
              <span className="flex h-[110px] items-center justify-center md:h-[130px]">
                <CatIcon id={mo.icon} height={110} />
              </span>
              <h2 className="h-display m-0 text-base">{mo.name}</h2>
              <span className="text-sm text-ink">{mo.facts}</span>
              <span className="h-display text-base" style={{ color: c.d }}>{mo.price}</span>
              <span className="text-[13px] text-muted">{mo.note}</span>
            </li>
          );
        })}
      </ul>
    </main>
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
      heading={<RowHeading title="Zanimljivosti i znanje" sub="Kratko o dokumentima, kvadraturi i troškovima." />}
      more={{ href: "#znanje", text: "Svi tekstovi" }}
    >
      {H.znanje.map((z) => {
        const c = COLORS[z.cat];
        return (
          <article key={z.title} className="flex w-[260px] flex-col gap-2.5 p-[22px] md:w-[300px]" style={{ background: c.t }}>
            <div className="flex items-center gap-2.5">
              <CatIcon id={z.cat} height={34} shadow={false} />
              <span className="text-[13px] font-bold" style={{ color: c.d }}>{z.kicker}</span>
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
        {[...H.regije].sort((a, b) => Number(b.country === MARKET_INFO[m].country) - Number(a.country === MARKET_INFO[m].country)).map((r) => (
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
          <h2 className="h-display m-0 text-[26px] leading-[1.12] md:text-[38px]">Prodajete ili izdajete?</h2>
          <p className="m-0 text-base leading-[1.55] text-sky md:text-lg">
            {tr(m, "Objava je besplatna. Pitamo samo ono što kupce zanima, a ako zapne, javite nam se.")}
          </p>
          <div className="mt-1 flex flex-wrap gap-2.5">
            <a href="#" className="h-display inline-flex min-h-[52px] items-center bg-sun px-6 text-base text-navy no-underline">
              Objavi oglas
            </a>
            <a href="tel:+38733000000" className="h-display inline-flex min-h-[52px] items-center border-2 border-white px-[22px] text-base text-white no-underline">
              Pozovi +387 33 000 000
            </a>
          </div>
          <p className="m-0 text-sm text-sky">Korisnička podrška: ponedjeljak – subota, 8 – 20 h</p>
        </div>
      </div>
    </section>
  );
}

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
        { href: "#znanje", text: "Zanimljivosti i znanje" },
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
          <p className="m-0 max-w-[320px] text-sm text-muted">Oglasnik nekretnina za Bosnu i Hercegovinu, Hrvatsku, Crnu Goru i Srbiju.</p>
        </div>
        {cols.map(([t, links]) => (
          <div key={t} className="flex-[1_1_150px]">
            <h3 className="h-display m-0 mb-2.5 text-[15px]">{t}</h3>
            {links.map((l) => (
              <a key={l.text} href={l.href} className="block py-1 text-sm text-ink no-underline hover:underline">
                {l.text}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="max-w-[1920px] border-t border-line-soft px-4 pb-6 pt-3.5 text-[13px] text-muted md:px-8">
        <nav aria-label="Zemlja i jezik" className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>{tr(m, "Zemlja i jezik:")}</span>
          {MARKETS.map((x) => (
            <a key={x} href={`/${x}`} aria-current={x === m ? "true" : undefined} className={`  px-2.5 py-1 no-underline ${x === m ? "bg-navy text-white" : "bg-ice text-navy"}`}>
              {MARKET_INFO[x].label}
            </a>
          ))}
        </nav>
        © 2026 Kvadrator. Primjeri oglasa i cijene na ovoj stranici su ilustrativni.
      </div>
    </footer>
  );
}

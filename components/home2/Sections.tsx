import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Photo } from "@/components/Photo";
import { HOME2 } from "@/lib/home2";
import { CatIcon } from "./CatIcon";
import { RowHeading, ScrollRow } from "./ScrollRow";

const COLORS = Object.fromEntries(HOME2.cats.map((c) => [c.id, c.colors]));

function Pill({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${dark ? "bg-navy text-white" : "bg-white text-navy"}`}>{children}</span>
  );
}

/** Kvadrator TV na žutoj traci, da se izdvoji od ostatka stranice. */
export function KvadratorTV() {
  return (
    <ScrollRow
      id="tv"
      label="Kvadrator TV"
      bg="#ffc93c"
      darkArrows
      more={{ href: "#tv", text: "Sve epizode" }}
      className="!pb-3.5 !pt-8 md:!pb-9 md:!pt-16"
      heading={
        <>
          <span className="mb-2.5 inline-flex items-center gap-2 rounded-full bg-navy px-3 py-1.5 text-[13px] font-bold text-sun">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <rect x="3" y="6" width="18" height="12" rx="3" fill="none" stroke="currentColor" strokeWidth="2.2" />
              <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" />
            </svg>
            Nove epizode svake sedmice
          </span>
          <h2 className="h-display m-0 text-[30px] leading-[1.05] md:text-[46px]">Kvadrator TV</h2>
          <p className="m-0 mt-2 max-w-[620px] text-[15px] md:text-lg">Video obilasci, savjeti prije kupovine i priče iz kvartova. Kratko i bez reklamnog tona.</p>
        </>
      }
    >
      {HOME2.tv.map((t) => (
        <a key={t.title} href="#tv" className="lift flex w-[270px] flex-col gap-2.5 text-navy no-underline md:w-[340px]">
          <div className="relative h-[170px] overflow-hidden rounded-[20px] bg-navy md:h-[200px]">
            <Photo k={t.photo} alt={t.title} />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent from-45% to-[rgba(0,51,102,0.55)]" />
            <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <circle cx="24" cy="24" r="24" fill="#ffc93c" />
              <path d="M19 15l15 9-15 9z" fill="#003366" />
            </svg>
            <span className="absolute bottom-2.5 right-2.5 rounded-lg bg-black/60 px-2 py-0.5 text-[13px] font-bold text-white">{t.dur}</span>
            <span className="absolute left-2.5 top-2.5">
              <Pill>{t.tag}</Pill>
            </span>
          </div>
          <span className="h-display text-[15px] leading-[1.3] md:text-[17px]">{t.title}</span>
        </a>
      ))}
    </ScrollRow>
  );
}

export function Novogradnja() {
  return (
    <ScrollRow
      id="novogradnja"
      label="Novogradnja"
      heading={<RowHeading title="Novogradnja" sub="Projekti u izgradnji, s fazom radova i rokom useljenja." />}
      more={{ href: "#novogradnja", text: "Svi projekti" }}
    >
      {HOME2.novogradnja.map((n) => (
        <a key={n.title} href="#novogradnja" className="lift flex w-[270px] flex-col gap-2 text-navy no-underline md:w-[330px]">
          <div className="relative h-[180px] overflow-hidden rounded-[20px] md:h-[210px]">
            <Photo k={n.photo} alt={n.title} />
            <span className="absolute left-2.5 top-2.5">
              <Pill>{n.status}</Pill>
            </span>
          </div>
          <span className="h-display text-base leading-[1.3]">{n.title}</span>
          <span className="text-sm text-ink">{n.facts}</span>
          <span className="text-sm text-muted">{n.date}</span>
        </a>
      ))}
    </ScrollRow>
  );
}

export function Montazne() {
  return (
    <ScrollRow
      id="montazne"
      label="Montažne kuće"
      bg="#f6f1e9"
      heading={<RowHeading title="Montažne kuće" sub="Gotovi modeli s cijenom po kvadratu. Birate model, a parcela je vaša." />}
      more={{ href: "#montazne", text: "Svi modeli" }}
    >
      {HOME2.montazne.map((m) => {
        const c = COLORS[m.icon];
        return (
          <a key={m.name} href="#montazne" className="lift flex w-[240px] flex-col gap-2 rounded-[22px] p-[18px] text-navy no-underline md:w-[280px]" style={{ background: c.t }}>
            <span className="lift-icon flex h-[110px] items-center justify-center md:h-[130px]">
              <CatIcon id={m.icon} height={110} />
            </span>
            <span className="h-display text-base">{m.name}</span>
            <span className="text-sm text-ink">{m.facts}</span>
            <span className="h-display text-base" style={{ color: c.d }}>{m.price}</span>
            <span className="text-[13px] text-muted">{m.note}</span>
          </a>
        );
      })}
    </ScrollRow>
  );
}

export function Aukcije() {
  return (
    <ScrollRow
      id="aukcije"
      label="Javne prodaje i aukcije"
      bg="#eaf4fb"
      heading={<RowHeading title="Javne prodaje i aukcije" sub="Sudske, stečajne i javne prodaje na jednom mjestu, s datumom licitacije." />}
      more={{ href: "#aukcije", text: "Sve prodaje" }}
    >
      {HOME2.aukcije.map((a) => (
        <a key={a.title} href="#aukcije" className="lift flex w-[270px] flex-col gap-2 rounded-[22px] bg-white px-2.5 pb-4 pt-2.5 text-navy no-underline md:w-[330px]">
          <div className="relative h-40 overflow-hidden rounded-2xl md:h-[180px]">
            <Photo k={a.photo} alt={a.title} />
            <span className="absolute left-2.5 top-2.5">
              <Pill dark>{a.kind}</Pill>
            </span>
          </div>
          <div className="flex flex-col gap-1.5 px-1.5">
            <span className="h-display text-base leading-[1.3]">{a.title}</span>
            <span className="text-sm text-ink">{a.start}</span>
            <span className="self-start rounded-[10px] bg-sun px-2.5 py-1 text-[13px] font-bold">{a.date}</span>
          </div>
        </a>
      ))}
    </ScrollRow>
  );
}

export function Znanje() {
  return (
    <ScrollRow
      id="znanje"
      label="Zanimljivosti i znanje"
      heading={<RowHeading title="Zanimljivosti i znanje" sub="Kratke činjenice koje je dobro znati prije potpisa." />}
      more={{ href: "#znanje", text: "Svi tekstovi" }}
    >
      {HOME2.znanje.map((z) => {
        const c = COLORS[z.cat];
        return (
          <article key={z.title} className="flex w-[260px] flex-col gap-2.5 rounded-[22px] p-[22px] md:w-[300px]" style={{ background: c.t }}>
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

export function Regije() {
  return (
    <section aria-label="Pretraga po regijama" className="bg-white py-8 md:py-14">
      <div className="mx-auto mb-4 max-w-[1240px] px-4 md:mb-6 md:px-6">
        <RowHeading title="Gdje tražite?" sub="Isti oglasnik za cijelu regiju." />
      </div>
      <div className="mx-auto flex max-w-[1240px] flex-wrap gap-x-8 gap-y-5 px-4 md:px-6">
        {HOME2.regije.map((r) => (
          <div key={r.country} className="min-w-0 flex-[1_1_240px]">
            <h3 className="h-display m-0 mb-2.5 text-base">{r.country}</h3>
            <div className="flex flex-wrap gap-1.5">
              {r.cities.map((c) => (
                <a key={c} href="#" className="rounded-full bg-ice px-3 py-1.5 text-sm no-underline hover:underline">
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

export function Kontakt() {
  return (
    <section aria-label="Objava oglasa i pomoć" className="bg-navy py-8 text-white md:py-16">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-6 px-4 md:gap-12 md:px-6">
        <div className="relative h-[220px] min-w-0 flex-[1_1_360px] overflow-hidden rounded-3xl md:h-80">
          <Photo k="komsije" alt="Komšije ispred dućana u starom dijelu grada" />
        </div>
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5">
          <h2 className="h-display m-0 text-[26px] leading-[1.12] md:text-[38px]">Prodajete ili izdajete?</h2>
          <p className="m-0 text-base leading-[1.55] text-sky md:text-lg">
            Oglas se sam prilagodi vrsti nekretnine, pa pitamo samo ono što kupca zaista zanima: kakve su komšije, koliko je do škole, ima li lift. Ako negdje
            zapne, javite nam se.
          </p>
          <div className="mt-1 flex flex-wrap gap-2.5">
            <a href="#" className="h-display inline-flex min-h-[52px] items-center rounded-xl bg-sun px-6 text-base text-navy no-underline">
              Objavi oglas
            </a>
            <a href="tel:+38733000000" className="h-display inline-flex min-h-[52px] items-center rounded-xl border-2 border-white px-[22px] text-base text-white no-underline">
              Pozovi +387 33 000 000
            </a>
          </div>
          <p className="m-0 text-sm text-sky">Korisnička podrška: ponedjeljak – subota, 8 – 20 h</p>
        </div>
      </div>
    </section>
  );
}

export function Footer2() {
  const cols: [string, { href: string; text: string }[]][] = [
    ["Kategorije", HOME2.cats.slice(0, 6).map((c) => ({ href: `/oglas/${c.slug}`, text: c.label }))],
    [
      "Rubrike",
      [
        { href: "#novogradnja", text: "Novogradnja" },
        { href: "#montazne", text: "Montažne kuće" },
        { href: "#aukcije", text: "Javne prodaje" },
        { href: "#tv", text: "Kvadrator TV" },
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
      <div className="mx-auto flex max-w-[1240px] flex-wrap gap-x-10 gap-y-7 px-4 pb-6 pt-8 md:px-6 md:pt-12">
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
      <div className="mx-auto max-w-[1240px] border-t border-line-soft px-4 pb-6 pt-3.5 text-[13px] text-muted md:px-6">
        © 2026 Kvadrator. Primjeri oglasa i cijene na ovoj stranici su ilustrativni.
      </div>
    </footer>
  );
}

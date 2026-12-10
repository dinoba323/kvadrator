import Link from "next/link";
import { HOME2 } from "@/lib/home2";
import { localize, tr, type Market } from "@/lib/i18n";
import { KATEGORIJA_PATH } from "@/lib/kategorije";

/** Svaka kategorija ima vlastitu landing stranicu (stanovi i luksuzne svoje, ostale iz lib/kategorije.ts). */
const STRANICE: Partial<Record<string, string>> = { stanovi: "/stanovi", luksuzne: "/luksuzne-nekretnine", ...KATEGORIJA_PATH };

const dugme =
  "lift relative flex aspect-square w-full flex-none flex-col items-center justify-center gap-0.5 bg-white p-0.5 md:p-1 text-center shadow-[0_3px_10px_rgba(0,51,102,0.16)] text-[#333333] no-underline md:aspect-[10/7] md:w-[calc((100%-80px)/11*0.7)]";
const ikonaBox = "lift-icon flex h-4 w-4 flex-none items-center justify-center md:h-7 md:w-7 max-md:[&_svg]:h-4 max-md:[&_svg]:w-auto";
/** Ikona kategorije (public/ikone/kategorije): svijetla verzija, a u tamnoj temi verzija sa svijetlim linijama. */
const ikonaKategorije = "lift-icon h-5 w-auto flex-none md:h-7 xl:h-9";
/** Natpis „Putuješ?": na mobitelu u dvije kolone, na računaru u redu kategorija, ispred kategorija za putovanja. */
const putujes = "h-auto w-[57%] md:absolute md:left-1/2 md:top-1/2 md:h-[44%] md:w-auto md:max-w-none md:-translate-x-1/2 md:-translate-y-1/2";
/** Natpis „Next Level": dva reda rukopisa, pa je viši od „Putuješ?". */
const nextLevel = "h-auto w-[45%] md:absolute md:left-1/2 md:top-1/2 md:h-[70%] md:w-auto md:max-w-none md:-translate-x-1/2 md:-translate-y-1/2";
const naziv = "h-display text-[9px] font-medium text-navy leading-[1.1] md:text-[11px] md:leading-[1.15] xl:text-[13px]";

/**
 * Rubrike koje na računaru imaju dugmad s fotografijom iznad pretrage; na mobitelu su dugmad kao kategorije,
 * na početku mreže. Ikone su u istom izometrijskom stilu kao ikone kategorija.
 */
const RUBRIKE = [
  {
    href: "/novogradnja",
    // meki prijelom: "Novogradnja" je preširoka za jedan red uskog dugmeta
    label: "Novo­gradnja",
    icon: (
      <svg viewBox="0 0 40 40" width={22} height={22} aria-hidden="true">
        <polygon fill="#F2C14E" points="9,11 20,5 31,11 20,17" />
        <polygon fill="#E0A526" points="9,11 20,17 20,38 9,32" />
        <polygon fill="#B57F12" points="20,17 31,11 31,32 20,38" />
        <polygon fill="#B57F12" points="12,17 17,20 17,24 12,21" />
        <polygon fill="#B57F12" points="12,25 17,28 17,32 12,29" />
        <polygon fill="#F2C14E" points="23,20 28,17 28,21 23,24" />
        <polygon fill="#F2C14E" points="23,28 28,25 28,29 23,32" />
      </svg>
    ),
  },
  {
    href: "/montazne-kuce",
    label: "Montažne kuće",
    icon: (
      <svg viewBox="0 0 40 40" width={22} height={22} aria-hidden="true">
        <polygon fill="#2E7D5B" points="6,22 13,7 27,14 20,29" />
        <polygon fill="#8FD3AE" points="6,22 20,29 20,38 6,31" />
        <polygon fill="#5DB98C" points="20,29 27,14 34,22 34,31 20,38" />
        <polygon fill="#2E7D5B" points="24,28 29,25.5 29,32 24,34.5" />
      </svg>
    ),
  },
  {
    href: "/javne-prodaje",
    label: "Javne prodaje",
    icon: (
      <svg viewBox="0 0 40 40" width={22} height={22} aria-hidden="true">
        <polygon fill="#E79AA8" points="6,32 20,25 34,32 20,39" />
        <g transform="rotate(-35 20 17)">
          <rect x="11" y="6" width="18" height="9" fill="#9E2F45" />
          <rect x="11" y="6" width="18" height="3" fill="#C8546B" />
          <rect x="18.5" y="15" width="3" height="16" fill="#C8546B" />
        </g>
      </svg>
    ),
  },
];

/** Kategorije za putovanja, iza natpisa „Putuješ?" (stan na dan i turistički smještaj). */
const PUTOVANJA = ["turisticki", "stan-na-dan"];
/** Kategorije iza natpisa „Next Level" (investicije i luksuzne nekretnine). */
const NEXT_LEVEL = ["luksuzne", "investicione"];
/** Kategorije kojih nema u izborniku na naslovnoj (stranica kategorije i dalje postoji). */
const BEZ_DUGMETA = ["sobe"];

/**
 * Kategorije u kompaktnom redu iznad izdvojenih nekretnina, pa kategorije za putovanja („Putuješ?"), a na kraju
 * investicije i luksuzne nekretnine („Next Level").
 * Na mobitelu su u dva reda po sedam, s rubrikama (novogradnja, montažne kuće, javne prodaje) na početku;
 * klik otvara landing stranicu kategorije.
 */
export function Categories({ m }: { m: Market }) {
  const H = localize(m, HOME2);
  const kupovina = H.cats.filter((c) => !PUTOVANJA.includes(c.id) && !NEXT_LEVEL.includes(c.id) && !BEZ_DUGMETA.includes(c.id));
  const nextLevelKat = NEXT_LEVEL.flatMap((id) => H.cats.filter((c) => c.id === id));
  const putovanja = [
    { id: "stan-na-dan", label: tr(m, "Stan na dan", { premjesti: false }), slug: "" },
    ...H.cats.filter((c) => c.id === "turisticki"),
  ];
  /** Dugme kategorije: ikona iznad naziva, oboje centrirano; na računaru 70% širine punog reda od 11, visina 70% širine. */
  const kategorija = (c: { id: string; label: string; slug: string }, dodatno = "") => {
    // kategorija s vlastitom stranicom otvara nju u istoj kartici; ostale za sada otvaraju primjer oglasa u novoj
    const page = c.id === "stan-na-dan" ? "/stan-na-dan" : STRANICE[c.id];
    return (
      <a key={c.id} href={page ?? `/oglas/${c.slug}`} {...(page ? {} : { target: "_blank", rel: "noopener" })} className={`${dugme} ${dodatno}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- mala statična ikona, dvije verzije za temu */}
        <img src={`/ikone/kategorije/${c.id}.png`} alt="" className={`${ikonaKategorije} ikona-svijetla`} />
        {/* eslint-disable-next-line @next/next/no-img-element -- mala statična ikona, dvije verzije za temu */}
        <img src={`/ikone/kategorije/${c.id}-tamna.png`} alt="" className={`${ikonaKategorije} ikona-tamna`} />
        <span className={naziv}>{c.label}</span>
        {!page && <span className="sr-only">(otvara se u novoj kartici)</span>}
      </a>
    );
  };
  return (
    <section id="kategorije" aria-label="Kategorije" className="relative bg-white pb-1 pt-1.5 md:-mt-[3px] md:pb-[7px] md:pt-0">
      {/* na mobitelu dva reda po sedam (rubrike pa kategorije), na računaru sve kategorije popune širinu ispod okvira */}
      <nav aria-label="Kategorije nekretnina" className="track !gap-2 !py-0 max-md:!grid max-md:!grid-cols-7 max-md:!gap-1 max-md:!overflow-visible max-md:!pb-1 md:justify-center md:!overflow-visible">
        {RUBRIKE.map((r) => (
          <Link key={r.href} href={r.href} className={`${dugme} md:!hidden`}>
            <span className={ikonaBox}>{r.icon}</span>
            <span className={naziv}>{tr(m, r.label, { premjesti: false })}</span>
          </Link>
        ))}
        {/* natpis „Kupovina, prodaja, najam" na početku reda (samo računar): zauzima mjesto, pa je cijeli red s natpisima
            centriran ispod plavog okvira */}
        <span aria-hidden className="relative hidden flex-none self-stretch md:block md:w-[calc((100%-80px)/11*0.9)]">
          {/* eslint-disable-next-line @next/next/no-img-element -- statični natpis, dvije verzije za temu */}
          <img src="/ikone/kupovina-prodaja-najam.png" alt="" className="ikona-svijetla absolute left-1/2 top-1/2 h-[90%] max-w-none -translate-x-1/2 -translate-y-1/2" />
          {/* eslint-disable-next-line @next/next/no-img-element -- statični natpis, dvije verzije za temu */}
          <img src="/ikone/kupovina-prodaja-najam-tamna.png" alt="" className="ikona-tamna absolute left-1/2 top-1/2 h-[90%] max-w-none -translate-x-1/2 -translate-y-1/2" />
        </span>
        {kupovina.map((c) => kategorija(c))}
        {/* natpis „Next Level" pa investicije i luksuzne: na računaru na kraju reda (iza kategorija za putovanja), na
            mobitelu popunjavaju drugi red, odmah iza ostalih kategorija */}
        <span aria-hidden className="relative col-span-2 flex items-center justify-center md:order-1 md:block md:w-[calc((100%-80px)/11*0.7)] md:flex-none md:self-stretch">
          {/* eslint-disable-next-line @next/next/no-img-element -- statični natpis, dvije verzije za temu */}
          <img src="/ikone/next-level.png" alt="" className={`ikona-svijetla ${nextLevel}`} />
          {/* eslint-disable-next-line @next/next/no-img-element -- statični natpis, dvije verzije za temu */}
          <img src="/ikone/next-level-tamna.png" alt="" className={`ikona-tamna ${nextLevel}`} />
        </span>
        {nextLevelKat.map((c) => kategorija(c, "md:order-1"))}
        {/* natpis „Putuješ?" pa kategorije za putovanja, u istom redu iza ostalih; na računaru natpis ima mjesto jednog
            dugmeta, na mobitelu počinje novi red i zauzme dvije kolone, da ostane uz svoju dugmad */}
        <span aria-hidden className="relative col-span-2 col-start-1 flex items-center justify-center md:block md:w-[calc((100%-80px)/11*0.7)] md:flex-none md:self-stretch">
          {/* eslint-disable-next-line @next/next/no-img-element -- statični natpis, dvije verzije za temu */}
          <img src="/ikone/putujes.png" alt="" className={`ikona-svijetla ${putujes}`} />
          {/* eslint-disable-next-line @next/next/no-img-element -- statični natpis, dvije verzije za temu */}
          <img src="/ikone/putujes-tamna.png" alt="" className={`ikona-tamna ${putujes}`} />
        </span>
        {putovanja.map((c) => kategorija(c))}
      </nav>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { MapaLokacije } from "./MapaLokacije";
import { Photo } from "@/components/Photo";
import { T, TF } from "@/components/T";
import { DOZVOLJENE, smanjiSliku } from "@/components/nalog/slike";
import { btnSek, DemoNapomena, Kartica, Kvacica, NaslovStranice, Poruka, Ucitavanje } from "@/components/nalog/ui";
import { baza, besplatnihOvogMjeseca, dodajOglas, izdvojiOglas, naplatiCijenuNaUpit, stanjeKredita, type PodaciObjave } from "@/lib/auth/demo";
import { useNalog, type Stanje } from "@/lib/auth/useNalog";
import { GRADOVI } from "@/lib/gradovi";
import { MARKET_INFO, zemlja, type Zemlja } from "@/lib/i18n";
import { ima, limiti, rastavi } from "@/lib/korisnici";
import { CIJENA_NA_UPIT, fmtKrediti, IZDVAJANJE, novcanik } from "@/lib/krediti";
import { regijeTrzista } from "@/lib/lokacija";
import { NASELJA_DATA } from "@/lib/lokacijeData";
import { MARKETING, pogodnostiZa, poljaZa, tipoviZa, VRSTE_NEKRETNINE, vrsteOglasaZa, type PoljeDetalja } from "@/lib/objavaOglasa";
import { FOTO_KATEGORIJE } from "@/lib/objave";
import { useTr, useTrziste } from "@/lib/useTrziste";

const KORACI = [
  { naslov: "Osnovno", opis: "Naslov, vrsta nekretnine i cijena" },
  { naslov: "Fotografije", opis: "Naslovna fotografija i redoslijed" },
  { naslov: "Detalji", opis: "Površina, sobe, stanje i opis" },
  { naslov: "Lokacija", opis: "Regija, mjesto i tačka na mapi" },
  { naslov: "Izdvajanje", opis: "Izdvajanje i marketing" },
] as const;

type Nacrt = {
  naslov: string;
  vrsta: string;
  vrstaOglasa: string;
  tip: string;
  cijena: string;
  poDogovoru: boolean;
  zamjena: boolean;
  detalji: Record<string, string>;
  pogodnosti: string[];
  opis: string;
  regija: string;
  mjesto: string;
  naselje: string;
  adresa: string;
  tacnaLokacija: boolean;
  tacka: [number, number] | null;
  izdvajanje: number;
  marketing: string[];
};

const PRAZAN: Nacrt = {
  naslov: "",
  vrsta: "Stanovi",
  vrstaOglasa: "Prodaja",
  tip: "",
  cijena: "",
  poDogovoru: false,
  zamjena: false,
  detalji: {},
  pogodnosti: [],
  opis: "",
  regija: "",
  mjesto: "",
  naselje: "",
  adresa: "",
  tacnaLokacija: false,
  tacka: null,
  izdvajanje: 0,
  marketing: [],
};

type Foto = { id: string; src: string; naziv: string };
type Postavi = (p: Partial<Nacrt> | ((n: Nacrt) => Partial<Nacrt>)) => void;

/** Nacrt se čuva u pregledniku (bez fotografija, koje su prevelike za localStorage). */
const NACRT = "kvadrator-nacrt-oglasa";
const MAX_FOTO = 30;
const MIN_OPIS = 30;

/** Centar mape po zemlji kad mjesto nije među većim gradovima (lib/gradovi.ts). */
const CENTAR_ZEMLJE: Record<Zemlja, [number, number, number]> = {
  ba: [43.95, 17.75, 7],
  hr: [44.9, 16.2, 7],
  rs: [44.1, 20.8, 7],
  me: [42.75, 19.3, 8],
};

const ZNAK: Record<string, string> = { KM: "KM", EUR: "€", RSD: "RSD" };

const field = "h-11 w-full border border-field bg-white px-3 text-[15px] text-navy outline-none focus:border-navy";
const chip = (on: boolean) =>
  `cursor-pointer border px-3 py-2 text-[14px] ${on ? "border-navy bg-navy text-white" : "border-sky bg-white text-[#333333] hover:border-navy"}`;

/** "245000" -> "245.000" */
const hiljade = (s: string) => (s ? Number(s).toLocaleString("de-DE") : "");

/** Upisana cijena: "245.000 KM", "750 €/mj.", "60 €/noć". */
function upisanaCijena(n: Nacrt, z: Zemlja) {
  const znak = ZNAK[MARKET_INFO[z].valuta];
  const sufiks = n.vrstaOglasa === "Najam po noći" ? "/noć" : n.vrstaOglasa === "Najam" || n.vrstaOglasa === "Zakup" ? "/mj." : "";
  return `${hiljade(n.cijena)} ${znak}${sufiks}`;
}

/** Cijena kako je kupci vide na oglasu: upisana, ili "Cijena na upit" (plaćena opcija, upisana cijena se ne prikazuje). */
const tekstCijene = (n: Nacrt, z: Zemlja) => (n.poDogovoru ? "Cijena na upit" : n.cijena ? upisanaCijena(n, z) : "");

/**
 * Krediti koje objava troši: "Cijena na upit" (CIJENA_NA_UPIT) i izdvajanje, ako nije besplatno iz paketa.
 * Bez prijave (nema novčanika) stanje je 0, a objava ionako traži prijavu.
 */
function troskoviObjave(n: Nacrt, s: Stanje) {
  const k = s.korisnik;
  const ko = k ? novcanik(k) : "";
  const stanje = k ? stanjeKredita(s.baza, ko) : 0;
  const besplatnoIzdvajanje = !!k && besplatnihOvogMjeseca(s.baza, ko) < limiti(k.sifra, s.firma?.paket).izdvajanja;
  const izdvajanje = n.izdvajanje && !besplatnoIzdvajanje ? (IZDVAJANJE.find((x) => x.dana === n.izdvajanje)?.krediti ?? 0) : 0;
  const naUpit = n.poDogovoru ? CIJENA_NA_UPIT : 0;
  return { stanje, izdvajanje, naUpit, ukupno: izdvajanje + naUpit };
}

/** Šta nedostaje u koraku (prazno = korak je potpun). */
function greskeKoraka(k: number, n: Nacrt): string[] {
  const cat = VRSTE_NEKRETNINE.find((v) => v.naziv === n.vrsta)?.cat ?? "ostalo";
  const g: string[] = [];
  if (k === 1) {
    if (n.naslov.trim().length < 10) g.push("Naslov treba imati najmanje 10 znakova.");
    // cijena je obavezna i uz "Cijena na upit" (služi za pretragu i statistiku)
    if (!(Number(n.cijena) > 0)) g.push("Upišite cijenu.");
  }
  if (k === 3) {
    for (const p of poljaZa(cat)) if (p.obavezno && !n.detalji[p.id]) g.push(`Popunite polje „${p.naziv}“.`);
    if (n.opis.trim().length < MIN_OPIS) g.push(`Opis treba imati najmanje ${MIN_OPIS} znakova.`);
  }
  if (k === 4) {
    if (!n.regija) g.push("Odaberite regiju.");
    if (!n.mjesto) g.push("Odaberite mjesto ili grad.");
  }
  return g;
}

/**
 * Objava oglasa u pet koraka: 1. osnovno (naslov, vrsta, cijena), 2. fotografije, 3. detaljni podaci,
 * 4. lokacija (regija i mjesto iz tabele lokacija zemlje odabrane na vrhu stranice, tačka na mapi),
 * 5. izdvajanje i marketing. Desno je pregled kartice oglasa kakav će se vidjeti u rezultatima.
 * Demo: oglas se sprema u demo bazu (Moji oglasi), fotografije samo za pregled.
 */
export function NoviOglas() {
  const s = useNalog();
  const m = useTrziste();
  const z = zemlja(m);
  const t = useTr();
  const [korak, setKorak] = useState(1);
  const [n, setN] = useState<Nacrt>(PRAZAN);
  const [fotografije, setFotografije] = useState<Foto[]>([]);
  const [pokusaj, setPokusaj] = useState(false);
  const [gotovo, setGotovo] = useState<{ naslov: string; izdvajanje?: string; greska?: string; naUpit?: string } | null>(null);
  const [ucitan, setUcitan] = useState(false);
  const vrh = useRef<HTMLDivElement>(null);

  // nacrt iz preglednika (samo pri prvom učitavanju), pa čuvanje pri svakoj promjeni
  useEffect(() => {
    try {
      const sacuvan = localStorage.getItem(NACRT);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- nacrt postoji samo u pregledniku
      if (sacuvan) setN({ ...PRAZAN, ...(JSON.parse(sacuvan) as Partial<Nacrt>) });
    } catch {}
    setUcitan(true);
  }, []);
  useEffect(() => {
    if (!ucitan) return;
    try {
      localStorage.setItem(NACRT, JSON.stringify(n));
    } catch {}
  }, [n, ucitan]);

  // set prima i funkciju nad trenutnim nacrtom, da brzi uzastopni klikovi (pogodnosti, marketing) ne izgube izbor
  const set: Postavi = (p) => setN((x) => ({ ...x, ...(typeof p === "function" ? p(x) : p) }));
  const greske = greskeKoraka(korak, n);

  const idi = (k: number) => {
    setKorak(k);
    setPokusaj(false);
    vrh.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const dalje = () => {
    if (greske.length) return setPokusaj(true);
    idi(korak + 1);
  };
  // na korak se može skočiti ako su svi prethodni potpuni
  const dostupan = (k: number) => Array.from({ length: k - 1 }, (_, i) => i + 1).every((x) => greskeKoraka(x, n).length === 0);

  if (!s || !ucitan) return <Ucitavanje />;

  const k = s.korisnik;
  const lim = k ? limiti(k.sifra, s.firma?.paket).oglasa : 0;
  const aktivnih = k ? s.baza.oglasi.filter((o) => (rastavi(k.sifra) && k.firmaId ? o.firmaId === k.firmaId : o.korisnikId === k.id) && o.aktivan).length : 0;
  const smijeObjaviti = !!k && ima(k.sifra, "objava") && aktivnih < lim;
  const trosak = troskoviObjave(n, s);
  const dovoljnoKredita = !k || trosak.ukupno <= trosak.stanje;

  function objavi() {
    if (!k || !smijeObjaviti || !dovoljnoKredita) return;
    const objava: PodaciObjave = {
      vrstaOglasa: n.vrstaOglasa,
      tip: n.tip || undefined,
      detalji: { ...n.detalji, ...(n.zamjena ? { zamjena: "Moguća zamjena" } : {}) },
      pogodnosti: n.pogodnosti,
      regija: n.regija,
      naselje: n.naselje || undefined,
      adresa: n.adresa || undefined,
      tacnaLokacija: n.tacnaLokacija,
      lat: n.tacka?.[0],
      lng: n.tacka?.[1],
      brojFotografija: fotografije.length,
      marketing: n.marketing,
      skrivenaCijena: n.poDogovoru ? upisanaCijena(n, z) : undefined,
    };
    dodajOglas({
      naslov: n.naslov.trim(),
      mjesto: [n.mjesto, n.naselje.trim()].filter(Boolean).join(", "),
      cijena: tekstCijene(n, z),
      kategorija: n.vrsta,
      opis: n.opis.trim(),
      korisnikId: k.id,
      firmaId: k.firmaId,
      objava,
    });
    let izdvajanje: string | undefined;
    let greska: string | undefined;
    let naUpit: string | undefined;
    const novi = baza().oglasi[0];
    // "Cijena na upit" se naplaćuje odmah pri objavi (stanje je provjereno prije objave)
    if (n.poDogovoru) {
      const r = naplatiCijenuNaUpit(novi.id, novcanik(k), k.id);
      if (r.ok) naUpit = fmtKrediti(r.data.krediti);
      else greska = r.greska;
    }
    if (n.izdvajanje) {
      const r = izdvojiOglas(novi.id, n.izdvajanje, novcanik(k), limiti(k.sifra, s!.firma?.paket).izdvajanja, k.id);
      if (r.ok) izdvajanje = r.data.besplatno ? "besplatno" : fmtKrediti(r.data.krediti);
      else greska = r.greska;
    }
    try {
      localStorage.removeItem(NACRT);
    } catch {}
    setGotovo({ naslov: n.naslov.trim(), izdvajanje, greska, naUpit });
    vrh.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (gotovo)
    return (
      <div ref={vrh} className="scroll-mt-20">
        <NaslovStranice naslov="Oglas je objavljen" opis={gotovo.naslov} />
        <div className="max-w-[1920px] px-4 md:px-8">
          <Kartica className="md:max-w-[760px]">
            <p className="m-0 flex items-center gap-3 text-[17px]">
              <span className="flex h-10 w-10 flex-none items-center justify-center bg-[#2e8b57] text-white">
                <Kvacica size={22} />
              </span>
              <T>Oglas je aktivan i vidi se u Alatima, na kartici Oglasi.</T>
            </p>
            {gotovo.naUpit && (
              <Poruka tip="uspjeh">
                <TF s="Na oglasu piše „Cijena na upit“, naplaćeno {k}." v={{ k: gotovo.naUpit }} />
              </Poruka>
            )}
            {gotovo.izdvajanje && (
              <Poruka tip="uspjeh">
                <TF s={gotovo.izdvajanje === "besplatno" ? "Oglas je izdvojen na {d} dana (besplatno iz paketa)." : "Oglas je izdvojen na {d} dana, naplaćeno {k}."} v={{ d: n.izdvajanje, k: gotovo.izdvajanje }} />
              </Poruka>
            )}
            {gotovo.greska && (
              <Poruka>
                <TF s="Oglas je objavljen, ali naplata nije uspjela: {g} Oglas možete urediti u Alatima." v={{ g: gotovo.greska }} />
              </Poruka>
            )}
            {n.marketing.includes("mreze") && (
              <Poruka tip="info">
                <T>Tekst i sliku objave za društvene mreže pripremite u Alatima, na kartici Marketing.</T>
              </Poruka>
            )}
            <div className="flex flex-wrap gap-2.5">
              <Link href="/alati?tab=oglasi" className="btn-primary h-[52px] px-8 text-base">
                <T>Moji oglasi</T>
              </Link>
              <button
                type="button"
                className={`${btnSek} h-[52px]`}
                onClick={() => {
                  setN(PRAZAN);
                  setFotografije([]);
                  setGotovo(null);
                  setKorak(1);
                }}
              >
                <T>Objavi novi oglas</T>
              </button>
            </div>
          </Kartica>
        </div>
      </div>
    );

  return (
    <div ref={vrh} className="scroll-mt-20">
      <NaslovStranice naslov="Objavi oglas" opis="U pet koraka: osnovno, fotografije, detalji, lokacija i izdvajanje. Nacrt se čuva dok ne objavite." />

      <div className="max-w-[1920px] px-4 md:px-8">
        {!k && (
          <div className="mb-4 md:max-w-[900px]">
            <Poruka tip="info">
              <T>Oglas možete pripremiti i bez naloga, a za objavu se prijavite ili napravite besplatan nalog. Nacrt ostaje sačuvan.</T>
            </Poruka>
          </div>
        )}
        {k && !smijeObjaviti && (
          <div className="mb-4 md:max-w-[900px]">
            <Poruka>
              {ima(k.sifra, "objava") ? (
                <TF s="Dostigli ste ograničenje od {n} aktivnih oglasa. Završite neki oglas ili promijenite paket u Alatima." v={{ n: lim }} />
              ) : (
                <T>Vaš nalog nema pravo objave oglasa.</T>
              )}
            </Poruka>
          </div>
        )}

        <Koraci korak={korak} idi={idi} dostupan={dostupan} />

        <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-6">
          <Kartica>
            <div>
              <p className="m-0 text-[13px] uppercase tracking-[0.12em] text-muted">
                <TF s="Korak {a} od {b}" v={{ a: korak, b: KORACI.length }} />
              </p>
              <h2 className="h-display m-0 mt-1 text-[22px] leading-tight md:text-[24px]">{t(KORACI[korak - 1].opis)}</h2>
            </div>

            {korak === 1 && <KorakOsnovno n={n} set={set} z={z} stanje={k ? trosak.stanje : null} />}
            {korak === 2 && <KorakFotografije fotografije={fotografije} setFotografije={setFotografije} />}
            {korak === 3 && <KorakDetalji n={n} set={set} />}
            {korak === 4 && <KorakLokacija n={n} set={set} z={z} />}
            {korak === 5 && <KorakIzdvajanje n={n} set={set} s={s} />}

            {pokusaj && greske.length > 0 && (
              <div className="flex flex-col gap-1.5">
                {greske.map((g) => (
                  <Poruka key={g}>{t(g).replace(/„(.+?)“/, (_, x: string) => `„${t(x)}“`)}</Poruka>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5 border-t border-sky pt-4">
              {korak > 1 && (
                <button type="button" className={`${btnSek} h-[52px] px-6`} onClick={() => idi(korak - 1)}>
                  ← <T>Nazad</T>
                </button>
              )}
              {korak < KORACI.length ? (
                <button type="button" className="btn-primary ml-auto h-[52px] px-8 text-base" onClick={dalje}>
                  <T>Dalje</T> →
                </button>
              ) : k ? (
                <button type="button" disabled={!smijeObjaviti || !dovoljnoKredita} className="btn-primary ml-auto h-[52px] px-8 text-base disabled:opacity-50" onClick={objavi}>
                  <T>Objavi oglas</T>
                </button>
              ) : (
                <span className="ml-auto flex flex-wrap gap-2.5">
                  <Link href="/registracija" className="btn-primary h-[52px] px-8 text-base">
                    <T>Napravi nalog i objavi</T>
                  </Link>
                  <Link href="/prijava" className={`${btnSek} h-[52px]`}>
                    <T>Prijava</T>
                  </Link>
                </span>
              )}
            </div>
            <DemoNapomena>Demo: oglas se sprema u demo bazu i vidi se u Alatima, na kartici Oglasi; fotografije služe samo za pregled i ne spremaju se.</DemoNapomena>
          </Kartica>

          <Pregled n={n} fotografije={fotografije} z={z} />
        </div>
      </div>
    </div>
  );
}

/** Traka koraka: na računaru svih pet s brojem i nazivom, na mobitelu traka napretka i naziv trenutnog. */
function Koraci({ korak, idi, dostupan }: { korak: number; idi: (k: number) => void; dostupan: (k: number) => boolean }) {
  const t = useTr();
  return (
    <nav aria-label={t("Koraci objave")}>
      <div className="md:hidden">
        <div className="flex h-1.5 gap-1" aria-hidden="true">
          {KORACI.map((_, i) => (
            <span key={i} className={`flex-1 ${i < korak ? "bg-[#3399cc]" : "bg-sky"}`} />
          ))}
        </div>
      </div>
      <ol className="m-0 hidden list-none grid-cols-5 gap-2 p-0 md:grid">
        {KORACI.map((x, i) => {
          const broj = i + 1;
          const trenutni = broj === korak;
          const zavrsen = broj < korak;
          const moze = !trenutni && dostupan(broj);
          return (
            <li key={x.naslov}>
              <button
                type="button"
                disabled={!moze}
                aria-current={trenutni ? "step" : undefined}
                onClick={() => idi(broj)}
                className={`flex w-full items-center gap-3 border p-2.5 text-left disabled:cursor-default ${trenutni ? "border-navy bg-white shadow-[0_3px_10px_rgba(0,51,102,0.16)]" : "border-sky bg-white"} ${moze ? "cursor-pointer hover:border-navy" : ""}`}
              >
                <span
                  className={`h-display flex h-10 w-10 flex-none items-center justify-center text-[18px] ${trenutni ? "bg-[#3399cc] text-white" : zavrsen ? "bg-navy text-white" : "border border-sky bg-ice text-muted"}`}
                >
                  {zavrsen ? <Kvacica size={18} /> : broj}
                </span>
                <span className="min-w-0">
                  <span className={`h-display block truncate text-[15px] ${trenutni || zavrsen ? "text-navy" : "text-muted"}`}>{t(x.naslov)}</span>
                  <span className="block truncate text-[12px] text-muted">{t(x.opis)}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Natpis polja (isti stil kao u obrascima naloga). */
function Natpis({ htmlFor, children, obavezno }: { htmlFor?: string; children: string; obavezno?: boolean }) {
  const t = useTr();
  return (
    <label htmlFor={htmlFor} className="text-sm font-bold">
      {t(children)}
      {obavezno && <span className="text-[#c0392b]"> *</span>}
    </label>
  );
}

function KorakOsnovno({ n, set, z, stanje }: { n: Nacrt; set: Postavi; z: Zemlja; /** stanje kredita prijavljenog korisnika */ stanje: number | null }) {
  const t = useTr();
  const cat = VRSTE_NEKRETNINE.find((v) => v.naziv === n.vrsta)?.cat ?? "ostalo";
  const vrste = vrsteOglasaZa(cat);
  const tipovi = tipoviZa(cat);
  const znak = ZNAK[MARKET_INFO[z].valuta];
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <Natpis htmlFor="no-naslov" obavezno>
          Naslov oglasa
        </Natpis>
        <input
          id="no-naslov"
          value={n.naslov}
          maxLength={90}
          onChange={(e) => set({ naslov: e.target.value })}
          placeholder={t("npr. Svijetao dvosoban stan s balkonom, Grbavica")}
          className={field}
        />
        <span className="flex justify-between text-[13px] text-muted">
          <span>{t("Kratko i konkretno: vrsta, najvažnija prednost i naselje.")}</span>
          <span>{n.naslov.length}/90</span>
        </span>
      </div>

      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
        <legend className="mb-1 p-0 text-sm font-bold">
          {t("Vrsta nekretnine")}
          <span className="text-[#c0392b]"> *</span>
        </legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
          {VRSTE_NEKRETNINE.map((v) => {
            const on = n.vrsta === v.naziv;
            return (
              <button
                key={v.naziv}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  // nova vrsta: vrsta oglasa mora biti dozvoljena, a tip i detalji kreću iz početka
                  const dozvoljene = vrsteOglasaZa(v.cat);
                  set({ vrsta: v.naziv, tip: "", detalji: {}, pogodnosti: [], vrstaOglasa: dozvoljene.includes(n.vrstaOglasa as never) ? n.vrstaOglasa : dozvoljene[0] });
                }}
                className={`flex min-h-12 items-center gap-2.5 border px-3 py-2 text-left text-[14px] ${on ? "border-navy bg-ice text-navy shadow-[0_3px_10px_rgba(0,51,102,0.16)]" : "border-sky bg-white text-[#333333] hover:border-navy"}`}
              >
                <span className="relative h-8 w-10 flex-none overflow-hidden bg-ice">
                  <Photo k={FOTO_KATEGORIJE[v.naziv]} alt="" />
                </span>
                <span className="leading-tight">{t(v.naziv)}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
          <legend className="mb-1 p-0 text-sm font-bold">{t("Vrsta oglasa")}</legend>
          <div className="flex flex-wrap gap-2">
            {vrste.map((v) => (
              <button key={v} type="button" aria-pressed={n.vrstaOglasa === v} onClick={() => set({ vrstaOglasa: v })} className={chip(n.vrstaOglasa === v)}>
                {t(v)}
              </button>
            ))}
          </div>
        </fieldset>
        {tipovi.length > 0 && (
          <div className="flex flex-col gap-1.5">
            <Natpis htmlFor="no-tip">{tipNaziv(cat)}</Natpis>
            <select id="no-tip" value={n.tip} onChange={(e) => set({ tip: e.target.value })} className={`${field} cursor-pointer`}>
              <option value="">{t("Odaberite")}</option>
              {tipovi.map((x) => (
                <option key={x} value={x}>
                  {t(x)}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Natpis htmlFor="no-cijena" obavezno>
          {n.vrstaOglasa === "Najam po noći" ? "Cijena po noći" : n.vrstaOglasa === "Prodaja" ? "Cijena" : "Mjesečna cijena"}
        </Natpis>
        <div className="flex max-w-[360px] items-stretch">
          <input
            id="no-cijena"
            inputMode="numeric"
            value={hiljade(n.cijena)}
            onChange={(e) => set({ cijena: e.target.value.replace(/\D/g, "").slice(0, 12) })}
            placeholder={n.vrstaOglasa === "Prodaja" ? "245.000" : "750"}
            className={field}
          />
          <span className="flex flex-none items-center border border-l-0 border-field bg-ice px-3 text-[15px] text-navy">
            {znak}
            {n.vrstaOglasa === "Najam po noći" ? "/noć" : n.vrstaOglasa === "Prodaja" ? "" : "/mj."}
          </span>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <label className="flex cursor-pointer items-center gap-2 text-[15px]">
            <input type="checkbox" checked={n.poDogovoru} onChange={(e) => set({ poDogovoru: e.target.checked })} className="h-4 w-4 accent-[#003366]" />
            {t("Cijena na upit")}
            {n.poDogovoru && <span className="flex items-center gap-1 bg-[#fdf9ef] px-2 py-0.5 text-[13px] font-bold text-navy">{t(fmtKrediti(CIJENA_NA_UPIT))}</span>}
          </label>
          {n.vrstaOglasa === "Prodaja" && (
            <label className="flex cursor-pointer items-center gap-2 text-[15px]">
              <input type="checkbox" checked={n.zamjena} onChange={(e) => set({ zamjena: e.target.checked })} className="h-4 w-4 accent-[#003366]" />
              {t("Moguća zamjena")}
            </label>
          )}
        </div>
        <span className="text-[13px] text-muted">
          <TF s="Cijena je u valuti zemlje odabrane na vrhu stranice ({z})." v={{ z: MARKET_INFO[z].country }} />
        </span>
        {n.poDogovoru && (
          <Poruka tip="info" linija={false}>
            <TF
              s="Objava oglasa bez prikazane cijene naplaćuje se {k}. Preporuka je da svi oglasi imaju cijenu: kupci češće otvaraju i kontaktiraju oglase s cijenom."
              v={{ k: fmtKrediti(CIJENA_NA_UPIT) }}
            />
          </Poruka>
        )}
        {n.poDogovoru && stanje !== null && stanje < CIJENA_NA_UPIT && (
          <Poruka linija={false}>
            <TF s="Na stanju imate {s}, a cijena na upit košta {k}." v={{ s: fmtKrediti(stanje), k: fmtKrediti(CIJENA_NA_UPIT) }} />{" "}
            <Link href="/alati?tab=krediti" className="font-bold text-inherit underline">
              {t("Kupi kredite")}
            </Link>
          </Poruka>
        )}
      </div>
    </div>
  );
}

/** Naziv polja tipa iz pretrage ("Tip stana", "Vrsta zemljišta"…). */
function tipNaziv(cat: string) {
  const nazivi: Record<string, string> = {
    stanovi: "Tip stana",
    kuce: "Tip kuće",
    zemljista: "Vrsta zemljišta",
    odmor: "Tip objekta",
    poslovni: "Vrsta prostora",
    turisticki: "Vrsta objekta",
    investicione: "Vrsta investicije",
    luksuzne: "Vrsta nekretnine",
    garaze: "Vrsta",
    sobe: "Vrsta sobe",
    ostalo: "Vrsta",
  };
  return nazivi[cat] ?? "Tip";
}

function KorakFotografije({ fotografije, setFotografije }: { fotografije: Foto[]; setFotografije: (f: Foto[] | ((x: Foto[]) => Foto[])) => void }) {
  const t = useTr();
  const [greska, setGreska] = useState("");
  const [radi, setRadi] = useState(false);
  const [preko, setPreko] = useState(false);
  const [vuce, setVuce] = useState<number | null>(null);
  const input = useRef<HTMLInputElement>(null);

  async function dodaj(files: FileList | File[]) {
    setGreska("");
    const lista = [...files].slice(0, MAX_FOTO - fotografije.length);
    if (!lista.length) return setGreska(t(`Najviše ${MAX_FOTO} fotografija po oglasu.`));
    setRadi(true);
    const nove: Foto[] = [];
    for (const f of lista) {
      try {
        const { src } = await smanjiSliku(f, { maxW: 1600, maxH: 1200, tip: "image/jpeg", kvalitet: 0.82 });
        nove.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, src, naziv: f.name });
      } catch (e) {
        setGreska(`${f.name}: ${t((e as Error).message)}`);
      }
    }
    setFotografije((x) => [...x, ...nove]);
    setRadi(false);
  }

  const pomjeri = (od: number, na: number) =>
    setFotografije((x) => {
      if (na < 0 || na >= x.length) return x;
      const y = [...x];
      const [f] = y.splice(od, 1);
      y.splice(na, 0, f);
      return y;
    });

  return (
    <div className="flex flex-col gap-4">
      <div
        onDragOver={(e) => {
          if (vuce !== null) return;
          e.preventDefault();
          setPreko(true);
        }}
        onDragLeave={() => setPreko(false)}
        onDrop={(e) => {
          if (vuce !== null) return;
          e.preventDefault();
          setPreko(false);
          void dodaj(e.dataTransfer.files);
        }}
        className={`flex flex-col items-center gap-3 border-2 border-dashed px-4 py-8 text-center ${preko ? "border-navy bg-ice" : "border-sky bg-[#f8fbfd]"}`}
      >
        <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true" className="text-[#3399cc]">
          <path d="M4 7h3l2-2.5h6L17 7h3v12H4z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="12" cy="13" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
        <p className="m-0 text-[16px] text-navy">{t("Prevucite fotografije ovdje ili")}</p>
        <button type="button" className="btn-primary h-11 px-6 text-[15px]" onClick={() => input.current?.click()} disabled={radi || fotografije.length >= MAX_FOTO}>
          {radi ? t("Učitavanje…") : t("Odaberite fotografije")}
        </button>
        <p className="m-0 text-[13px] text-muted">
          <TF s="JPG, PNG ili WEBP, do 8 MB po fotografiji, najviše {n}." v={{ n: MAX_FOTO }} />
        </p>
        <input
          ref={input}
          type="file"
          accept={DOZVOLJENE.filter((x) => x !== "image/svg+xml").join(",")}
          multiple
          hidden
          onChange={(e) => {
            if (e.target.files) void dodaj(e.target.files);
            e.target.value = "";
          }}
        />
      </div>
      {greska && <Poruka>{greska}</Poruka>}

      {fotografije.length > 0 ? (
        <>
          <p className="m-0 text-[14px] text-muted">
            <TF s="{n} od {max} fotografija. Prva je naslovna; redoslijed mijenjate povlačenjem ili strelicama." v={{ n: fotografije.length, max: MAX_FOTO }} />
          </p>
          <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 xl:grid-cols-4">
            {fotografije.map((f, i) => (
              <li
                key={f.id}
                draggable
                onDragStart={() => setVuce(i)}
                onDragEnd={() => setVuce(null)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (vuce !== null) pomjeri(vuce, i);
                  setVuce(null);
                }}
                className={`flex flex-col border bg-white ${i === 0 ? "border-2 border-navy" : "border-sky"} ${vuce === i ? "opacity-50" : ""}`}
              >
                <span className="relative block aspect-[4/3] cursor-grab overflow-hidden bg-ice">
                  {/* eslint-disable-next-line @next/next/no-img-element -- lokalni pregled odabrane fotografije (data URL) */}
                  <img src={f.src} alt={f.naziv} className="h-full w-full object-cover" />
                  {i === 0 && <span className="absolute left-0 top-0 bg-navy px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-white">{t("Naslovna")}</span>}
                </span>
                <span className="flex items-center gap-1 p-1.5">
                  <button type="button" aria-label={t("Pomjeri lijevo")} disabled={i === 0} onClick={() => pomjeri(i, i - 1)} className="h-8 w-8 cursor-pointer border border-sky bg-white text-navy hover:bg-ice disabled:opacity-40">
                    ←
                  </button>
                  <button type="button" aria-label={t("Pomjeri desno")} disabled={i === fotografije.length - 1} onClick={() => pomjeri(i, i + 1)} className="h-8 w-8 cursor-pointer border border-sky bg-white text-navy hover:bg-ice disabled:opacity-40">
                    →
                  </button>
                  {i > 0 && (
                    <button type="button" onClick={() => pomjeri(i, 0)} className="h-8 cursor-pointer border border-sky bg-white px-2 text-[12px] text-navy hover:bg-ice">
                      {t("Naslovna")}
                    </button>
                  )}
                  <button
                    type="button"
                    aria-label={t("Ukloni fotografiju")}
                    onClick={() => setFotografije((x) => x.filter((y) => y.id !== f.id))}
                    className="ml-auto h-8 w-8 cursor-pointer border border-sky bg-white text-[18px] leading-none text-[#c0392b] hover:bg-[#fdf0ee]"
                  >
                    ×
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <Poruka tip="info">
          <T>Fotografije možete dodati i kasnije, ali oglas bez fotografija rijetko ko otvori. Naslovna fotografija se prva vidi u rezultatima pretrage.</T>
        </Poruka>
      )}
    </div>
  );
}

function PoljeUnos({ p, vrijednost, promijeni }: { p: PoljeDetalja; vrijednost: string; promijeni: (v: string) => void }) {
  const t = useTr();
  const id = `no-${p.id}`;
  return (
    <div className="flex flex-col gap-1.5">
      <Natpis htmlFor={id} obavezno={p.obavezno}>
        {p.naziv}
      </Natpis>
      {p.vrsta === "broj" ? (
        <div className="flex items-stretch">
          <input
            id={id}
            type="number"
            inputMode="numeric"
            min={p.min}
            max={p.max}
            value={vrijednost}
            onChange={(e) => promijeni(e.target.value)}
            className={field}
          />
          {p.jedinica && <span className="flex flex-none items-center border border-l-0 border-field bg-ice px-3 text-[15px] text-navy">{p.jedinica}</span>}
        </div>
      ) : (
        <select id={id} value={vrijednost} onChange={(e) => promijeni(e.target.value)} className={`${field} cursor-pointer`}>
          <option value="">{t("Odaberite")}</option>
          {p.opcije.map((o) => (
            <option key={o} value={o}>
              {t(o)}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}

function KorakDetalji({ n, set }: { n: Nacrt; set: Postavi }) {
  const t = useTr();
  const cat = VRSTE_NEKRETNINE.find((v) => v.naziv === n.vrsta)?.cat ?? "ostalo";
  const polja = poljaZa(cat);
  const pogodnosti = pogodnostiZa(cat);
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {polja.map((p) => (
          <PoljeUnos key={p.id} p={p} vrijednost={n.detalji[p.id] ?? ""} promijeni={(v) => set((x) => ({ detalji: { ...x.detalji, [p.id]: v } }))} />
        ))}
      </div>

      <fieldset className="m-0 flex flex-col gap-2 border-0 border-t border-sky p-0 pt-5">
        <legend className="mb-1 p-0 text-sm font-bold">{t("Pogodnosti i oprema")}</legend>
        <div className="flex flex-wrap gap-2">
          {pogodnosti.map((x) => {
            const on = n.pogodnosti.includes(x);
            return (
              <button key={x} type="button" aria-pressed={on} onClick={() => set((c) => ({ pogodnosti: c.pogodnosti.includes(x) ? c.pogodnosti.filter((y) => y !== x) : [...c.pogodnosti, x] }))} className={chip(on)}>
                {on && "✓ "}
                {t(x)}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5 border-t border-sky pt-5">
        <Natpis htmlFor="no-opis" obavezno>
          Opis nekretnine
        </Natpis>
        <textarea
          id="no-opis"
          rows={7}
          maxLength={5000}
          value={n.opis}
          onChange={(e) => set({ opis: e.target.value })}
          placeholder={t("Opišite raspored, stanje, okolinu i ono što se ne vidi na fotografijama: komšiluk, blizinu škole, prevoza i trgovina.")}
          className="w-full resize-y border border-field bg-white px-3 py-2.5 text-[15px] leading-relaxed text-navy outline-none focus:border-navy"
        />
        <span className="flex justify-between text-[13px] text-muted">
          <span>
            <TF s="Najmanje {n} znakova." v={{ n: MIN_OPIS }} />
          </span>
          <span>{n.opis.length}/5000</span>
        </span>
      </div>
    </div>
  );
}

function KorakLokacija({ n, set, z }: { n: Nacrt; set: Postavi; z: Zemlja }) {
  const t = useTr();
  const regije = useMemo(() => regijeTrzista(z), [z]);
  const mjesta = regije.find((r) => r.regija === n.regija)?.mjesta ?? [];
  const naselja = NASELJA_DATA[z].filter(([, r, mj]) => r === n.regija && mj === n.mjesto).map(([x]) => x);
  // mapa: veći grad iz lib/gradovi.ts (za četvrti Zagreba i Beograda njihov grad), inače centar zemlje
  const centar = useMemo((): [[number, number], number] => {
    // općine Kantona Sarajevo na mapi su Sarajevo (Zagreb i Beograd su i regija i grad)
    const grad = n.regija === "Kanton Sarajevo" ? "Sarajevo" : n.regija;
    const g = GRADOVI.find((x) => x.naziv === n.mjesto) ?? GRADOVI.find((x) => x.naziv === grad);
    if (g) return [[g.lat, g.lng], 13];
    const [lat, lng, zoom] = CENTAR_ZEMLJE[z];
    return [[lat, lng], n.mjesto ? zoom + 1 : zoom];
  }, [n.mjesto, n.regija, z]);

  return (
    <div className="flex flex-col gap-5">
      <p className="m-0 flex flex-wrap items-center gap-2 text-[15px]">
        <span className="text-muted">{t("Zemlja")}:</span>
        <strong className="h-display">{t(MARKET_INFO[z].country)}</strong>
        <span className="text-[13px] text-muted">({t("mijenja se izborom zemlje na vrhu stranice")})</span>
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Natpis htmlFor="no-regija" obavezno>
            Regija
          </Natpis>
          <select id="no-regija" value={n.regija} onChange={(e) => set({ regija: e.target.value, mjesto: "", naselje: "", tacka: null })} className={`${field} cursor-pointer`}>
            <option value="">{t("Odaberite regiju")}</option>
            {regije.map((r) => (
              <option key={r.regija} value={r.regija}>
                {r.regija}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Natpis htmlFor="no-mjesto" obavezno>
            Mjesto / grad
          </Natpis>
          <select id="no-mjesto" value={n.mjesto} disabled={!n.regija} onChange={(e) => set({ mjesto: e.target.value, naselje: "", tacka: null })} className={`${field} cursor-pointer disabled:bg-ice disabled:text-muted`}>
            <option value="">{n.regija ? t("Odaberite mjesto") : t("Prvo odaberite regiju")}</option>
            {mjesta.map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Natpis htmlFor="no-naselje">Naselje ili kvart</Natpis>
          <input id="no-naselje" list="no-naselja" value={n.naselje} onChange={(e) => set({ naselje: e.target.value })} placeholder={t("npr. Grbavica")} className={field} />
          <datalist id="no-naselja">
            {naselja.map((x) => (
              <option key={x} value={x} />
            ))}
          </datalist>
        </div>
        <div className="flex flex-col gap-1.5">
          <Natpis htmlFor="no-adresa">Ulica i broj</Natpis>
          <input id="no-adresa" value={n.adresa} onChange={(e) => set({ adresa: e.target.value })} placeholder={t("npr. Zagrebačka 12")} className={field} />
        </div>
      </div>

      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
        <legend className="mb-1 p-0 text-sm font-bold">{t("Prikaz lokacije na oglasu")}</legend>
        <label className="flex cursor-pointer items-start gap-2.5 text-[15px]">
          <input type="radio" name="no-prikaz" checked={!n.tacnaLokacija} onChange={() => set({ tacnaLokacija: false })} className="mt-1 h-4 w-4 accent-[#003366]" />
          <span>
            {t("Približna lokacija")} <span className="text-[13px] text-muted">({t("krug oko naselja, bez ulice i broja")})</span>
          </span>
        </label>
        <label className="flex cursor-pointer items-start gap-2.5 text-[15px]">
          <input type="radio" name="no-prikaz" checked={n.tacnaLokacija} onChange={() => set({ tacnaLokacija: true })} className="mt-1 h-4 w-4 accent-[#003366]" />
          <span>
            {t("Tačna adresa i tačka na mapi")} <span className="text-[13px] text-muted">({t("kupci lakše odluče o razgledanju")})</span>
          </span>
        </label>
      </fieldset>

      <MapaLokacije centar={centar[0]} zoom={centar[1]} tacka={n.tacka} postavi={(p) => set({ tacka: p })} />
      {n.tacka && (
        <p className="m-0 flex flex-wrap items-center gap-3 text-[13px] text-muted">
          <span>
            {t("Tačka")}: {n.tacka[0].toFixed(5)}, {n.tacka[1].toFixed(5)}
          </span>
          <button type="button" className="cursor-pointer border-0 bg-transparent p-0 text-[13px] text-navy underline" onClick={() => set({ tacka: null })}>
            {t("Ukloni tačku")}
          </button>
        </p>
      )}
    </div>
  );
}

function KorakIzdvajanje({ n, set, s }: { n: Nacrt; set: Postavi; s: Stanje }) {
  const t = useTr();
  const k = s.korisnik;
  const ko = k ? novcanik(k) : "";
  const stanje = k ? stanjeKredita(s.baza, ko) : 0;
  const uPaketu = k ? limiti(k.sifra, s.firma?.paket).izdvajanja : 0;
  const preostalo = k ? Math.max(0, uPaketu - besplatnihOvogMjeseca(s.baza, ko)) : 0;
  const smijeIzdvojiti = !k || ima(k.sifra, "izdvajanje");
  const trosak = troskoviObjave(n, s);
  const nedovoljno = !!k && trosak.ukupno > trosak.stanje;
  const opcije: { dana: number; naslov: string; cijena: ReactNode; opis: string }[] = [
    { dana: 0, naslov: "Bez izdvajanja", cijena: t("Besplatno"), opis: "Oglas se prikazuje redom objave u rezultatima pretrage." },
    ...IZDVAJANJE.map((x) => ({
      dana: x.dana,
      naslov: `${x.dana} ${t("dana")}`,
      cijena: preostalo > 0 ? t("Besplatno iz paketa") : t(fmtKrediti(x.krediti)),
      opis: x.dana === 30 ? "Najbolja cijena po danu." : x.dana === 14 ? "Najčešći izbor." : "Brzi početak oglasa.",
    })),
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <h3 className="h-display m-0 text-[18px]">{t("Izdvajanje oglasa")}</h3>
        <p className="m-0 text-[15px] text-muted">{t("Izdvojeni oglas se prikazuje na početnoj, u traci Preporučeno, i na vrhu rezultata pretrage, sa zlatnim okvirom.")}</p>
        {k && (
          <p className="m-0 flex flex-wrap gap-x-6 gap-y-1 text-[14px]">
            <span>
              {t("Stanje kredita")}: <strong>{t(fmtKrediti(stanje))}</strong>
            </span>
            <span>
              {t("Besplatna izdvajanja ovog mjeseca")}: <strong>{`${preostalo} od ${uPaketu}`}</strong>
            </span>
          </p>
        )}
        <div role="radiogroup" aria-label={t("Izdvajanje oglasa")} className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {opcije.map((o) => {
            const on = n.izdvajanje === o.dana;
            const zlatno = o.dana > 0;
            return (
              <button
                key={o.dana}
                type="button"
                role="radio"
                aria-checked={on}
                disabled={zlatno && !smijeIzdvojiti}
                onClick={() => set({ izdvajanje: o.dana })}
                className={`flex flex-col items-start gap-1 border p-4 text-left disabled:cursor-not-allowed disabled:opacity-50 ${
                  on ? (zlatno ? "border-2 border-[#c9a659] bg-[#fdf9ef] shadow-[0_2px_12px_rgba(201,166,89,0.25)]" : "border-2 border-navy bg-ice") : "border-sky bg-white hover:border-navy"
                }`}
              >
                <span className="h-display text-[17px] text-navy">{zlatno ? `★ ${o.naslov}` : t(o.naslov)}</span>
                <span className="text-[15px] font-bold text-navy">{o.cijena}</span>
                <span className="text-[13px] text-muted">{t(o.opis)}</span>
              </button>
            );
          })}
        </div>
        {!smijeIzdvojiti && <Poruka tip="info"><T>Vaša uloga u firmi nema pravo izdvajanja oglasa.</T></Poruka>}
        {nedovoljno && (
          <Poruka>
            <TF s="Nemate dovoljno kredita za objavu: potrebno je {k}, a na stanju je {s}." v={{ k: fmtKrediti(trosak.ukupno), s: fmtKrediti(trosak.stanje) }} />{" "}
            <Link href="/alati?tab=krediti" className="font-bold text-inherit underline">
              {t("Kupi kredite")}
            </Link>
          </Poruka>
        )}
        {(trosak.naUpit > 0 || n.izdvajanje > 0) && (
          <dl className="m-0 grid max-w-[420px] grid-cols-[1fr_auto] gap-x-6 gap-y-1.5 border border-[#c9a659] bg-[#fdf9ef] p-4 text-[15px]">
            <dt className="h-display col-span-2 mb-1 text-[16px]">{t("Troškovi objave")}</dt>
            {trosak.naUpit > 0 && (
              <>
                <dt>{t("Cijena na upit")}</dt>
                <dd className="m-0 text-right">{t(fmtKrediti(trosak.naUpit))}</dd>
              </>
            )}
            {n.izdvajanje > 0 && (
              <>
                <dt>
                  <TF s="Izdvajanje {d} dana" v={{ d: n.izdvajanje }} />
                </dt>
                <dd className="m-0 text-right">{trosak.izdvajanje ? t(fmtKrediti(trosak.izdvajanje)) : t("Besplatno iz paketa")}</dd>
              </>
            )}
            <dt className="mt-1 border-t border-[#e8dcc0] pt-1.5 font-bold">{t("Ukupno")}</dt>
            <dd className="m-0 mt-1 border-t border-[#e8dcc0] pt-1.5 text-right font-bold">{t(fmtKrediti(trosak.ukupno))}</dd>
          </dl>
        )}
      </div>

      <fieldset className="m-0 flex flex-col gap-3 border-0 border-t border-sky p-0 pt-5">
        <legend className="h-display mb-1 p-0 text-[18px]">{t("Marketing")}</legend>
        {MARKETING.map((x) => {
          const dostupno = !x.opcija || !k || ima(k.sifra, x.opcija);
          const on = n.marketing.includes(x.id);
          return (
            <label key={x.id} className={`flex items-start gap-3 border p-4 ${on ? "border-navy bg-ice" : "border-sky bg-white"} ${dostupno ? "cursor-pointer" : "cursor-not-allowed opacity-50"}`}>
              <input
                type="checkbox"
                disabled={!dostupno}
                checked={on}
                onChange={() => set((c) => ({ marketing: c.marketing.includes(x.id) ? c.marketing.filter((y) => y !== x.id) : [...c.marketing, x.id] }))}
                className="mt-1 h-4 w-4 flex-none accent-[#003366]"
              />
              <span>
                <span className="h-display block text-[16px]">{t(x.naziv)}</span>
                <span className="block text-[14px] text-muted">{t(x.opis)}</span>
              </span>
            </label>
          );
        })}
      </fieldset>
    </div>
  );
}

/** Pregled kartice oglasa (kao u rezultatima pretrage) i sažetak popunjenog. */
function Pregled({ n, fotografije, z }: { n: Nacrt; fotografije: Foto[]; z: Zemlja }) {
  const t = useTr();
  const povrsina = n.detalji.povrsina;
  const izdvojen = n.izdvajanje > 0;
  const lokacija = [n.mjesto, n.naselje].filter(Boolean).join(", ");
  return (
    <aside aria-label={t("Pregled oglasa")} className="flex flex-col gap-3 lg:sticky lg:top-4">
      <p className="m-0 text-[13px] uppercase tracking-[0.12em] text-muted">{t("Pregled oglasa")}</p>
      <article className={`flex flex-col bg-white text-[#333333] shadow-[0_3px_14px_rgba(0,51,102,0.12)] ${izdvojen ? "border border-[#c9a659]" : ""}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-ice">
          {fotografije[0] ? (
            // eslint-disable-next-line @next/next/no-img-element -- lokalni pregled odabrane fotografije (data URL)
            <img src={fotografije[0].src} alt="" className="h-full w-full object-cover" />
          ) : (
            <>
              <Photo k={FOTO_KATEGORIJE[n.vrsta] ?? "dolina"} alt="" />
              <span className="absolute inset-0 flex items-center justify-center bg-black/35 text-[14px] text-white">{t("Ovdje će biti naslovna fotografija")}</span>
            </>
          )}
          <span className="absolute bottom-3 right-3 bg-neutral-700/60 px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-white">{t(n.vrstaOglasa)}</span>
          {izdvojen && <span className="absolute left-3 top-3 bg-[#c9a659] px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-white">{t("Izdvojeno")}</span>}
          {n.marketing.includes("hitno") && <span className="absolute right-3 top-3 bg-[#c0392b] px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-white">{t("Hitno")}</span>}
          {fotografije.length > 1 && <span className="absolute bottom-3 left-3 bg-black/50 px-2.5 py-1 text-[12px] tracking-wider text-white">1 / {fotografije.length}</span>}
        </div>
        <div className="flex flex-col gap-3 px-4 pb-3.5 pt-3.5">
          <h3 className="m-0 line-clamp-2 min-h-[2.6em] text-[17px] font-normal leading-[1.3]">{n.naslov || <span className="text-muted">{t("Naslov oglasa")}</span>}</h3>
          <span className="flex items-baseline gap-2.5">
            <span className="h-display text-[19px] text-navy">{tekstCijene(n, z) ? t(tekstCijene(n, z)) : <span className="text-muted">{t("Cijena")}</span>}</span>
            {povrsina && <span className="h-display ml-auto flex-none text-[14px]">{povrsina} m²</span>}
          </span>
          <span className="flex items-center gap-1.5 border-t border-neutral-200 pt-3 text-[13px] text-muted">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" className="flex-none">
              <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <circle cx="12" cy="10" r="2.2" fill="currentColor" />
            </svg>
            <span className="truncate text-[#333333]">{lokacija || t("Lokacija")}</span>
          </span>
        </div>
      </article>
      <ul className="m-0 flex list-none flex-col gap-1.5 border border-sky bg-white p-4 text-[14px]">
        <Stavka gotovo={n.naslov.trim().length >= 10}>{t(n.vrsta)}{n.tip ? ` · ${t(n.tip)}` : ""}</Stavka>
        <Stavka gotovo={fotografije.length > 0}>
          <TF s="{n} fotografija" v={{ n: fotografije.length }} />
        </Stavka>
        <Stavka gotovo={n.opis.trim().length >= MIN_OPIS}>
          <TF s="{n} pogodnosti, opis {o} znakova" v={{ n: n.pogodnosti.length, o: n.opis.trim().length }} />
        </Stavka>
        <Stavka gotovo={!!n.mjesto}>{lokacija || n.regija || t("Lokacija nije odabrana")}</Stavka>
        <Stavka gotovo={izdvojen}>{izdvojen ? <TF s="Izdvojeno {d} dana" v={{ d: n.izdvajanje }} /> : t("Bez izdvajanja")}</Stavka>
      </ul>
    </aside>
  );
}

function Stavka({ gotovo, children }: { gotovo: boolean; children: ReactNode }) {
  return (
    <li className="flex items-center gap-2">
      <span className={`flex h-5 w-5 flex-none items-center justify-center ${gotovo ? "bg-[#2e8b57] text-white" : "border border-sky bg-ice"}`}>{gotovo && <Kvacica size={13} />}</span>
      <span className="min-w-0 truncate">{children}</span>
    </li>
  );
}

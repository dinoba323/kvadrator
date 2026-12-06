"use client";

import Link from "next/link";
import { useState } from "react";
import { Photo } from "@/components/Photo";
import { T, TF, TX } from "@/components/T";
import { dodajJedinice, obrisiJedinicu, postaviJedinicu, type DemoProjekat } from "@/lib/auth/demo";
import { MARKET_INFO, zemlja } from "@/lib/i18n";
import {
  fmtCijena,
  izProjekta,
  m2,
  naslovJedinice,
  pogodnostiJedinice,
  poljaJedinice,
  samoIzmjene,
  sazetak,
  sPodacimaProjekta,
  sljedecaOznaka,
  spratJedinice,
  STATUSI,
  statusiZa,
  statusZaVrstu,
  sufiksCijene,
  tipoviJedinice,
  uOglasniku,
  vrsteJedinicaZa,
  vrsteOglasaJedinice,
  ZADANI_TIP,
  type Jedinica,
  type StatusJedinice,
  type VrstaJedinice,
} from "@/lib/jedinice";
import type { PoljeDetalja, VrstaOglasa } from "@/lib/objavaOglasa";
import { prostorijeModela } from "@/lib/tipoviKuca";
import { useTr, useTrziste } from "@/lib/useTrziste";
import { TlocrtiModela } from "./TlocrtiModela";
import { Dijalog, Poruka, btnMalo, btnSek, selectCls } from "./ui";

const ZNAK: Record<string, string> = { KM: "KM", EUR: "€", RSD: "RSD" };
const polje = "h-11 w-full border border-field bg-white px-3 text-[15px] text-navy outline-none focus:border-navy";
const chip = (on: boolean) => `cursor-pointer border px-3 py-2 text-[14px] ${on ? "border-navy bg-navy text-white" : "border-sky bg-white text-[#333333] hover:border-navy"}`;
const VRSTE_OGLASA: VrstaOglasa[] = ["Prodaja", "Najam", "Najam po noći", "Zakup"];

/** Tekstovi koji imenuju projekat: kod montažnih kuća je to tip kuće. */
const RIJECI = {
  novogradnja: {
    iz: "iz projekta",
    vrati: "Vrati na projekat",
    vrijednost: "Vrijednost u projektu:",
    napomena: "Podaci označeni „iz projekta“ preuzimaju se iz specifikacija projekta i mijenjaju se zajedno s njima. Izmjena ovdje vrijedi samo za ovu jedinicu.",
    izPogodnosti: "Iz projekta:",
    vratiPogodnosti: "Vrati pogodnosti projekta",
    svi: "Svi projekti",
    prazno: "Projekat još nema jedinica. Dodajte stanove, apartmane, poslovne prostore, parking i garažna mjesta.",
    naslovPrazan: "Prazno: naslov se sastavlja iz tipa, površine i naziva projekta.",
    opisPrazan: "Prazno: na oglasu stoji opis projekta.",
    obrisi: "Jedinica {o} ({v}) se briše iz projekta. Brisanje se ne može poništiti.",
    oznaka: "npr. S3-04",
    sprat: "Sprat",
    sazetak: "Stanova i apartmana: {n}, prodano {p}%",
    oznakaGreska: "Upišite oznaku jedinice (npr. S3-04 ili G-12).",
  },
  montazne: {
    iz: "iz tipa kuće",
    vrati: "Vrati na tip kuće",
    vrijednost: "Vrijednost u tipu kuće:",
    napomena: "Podaci označeni „iz tipa kuće“ preuzimaju se iz specifikacija tipa kuće i mijenjaju se zajedno s njima. Izmjena ovdje vrijedi samo za ovu jedinicu.",
    izPogodnosti: "Iz tipa kuće:",
    vratiPogodnosti: "Vrati pogodnosti tipa kuće",
    svi: "Svi tipovi kuća",
    prazno: "Tip kuće još nema jedinica. Dodajte modele kuće (npr. Alpina 90, Alpina 120), a po potrebi i druge vrste jedinica.",
    naslovPrazan: "Prazno: naslov se sastavlja iz tipa, površine i naziva tipa kuće.",
    opisPrazan: "Prazno: na oglasu stoji opis tipa kuće.",
    obrisi: "Jedinica {o} ({v}) se briše iz tipa kuće. Brisanje se ne može poništiti.",
    oznaka: "npr. Alpina 120",
    sprat: "Etaže",
    sazetak: "Modela kuća: {n}",
    oznakaGreska: "Upišite oznaku jedinice (npr. Alpina 120).",
  },
} as const;
const rijeci = (p: Pick<DemoProjekat, "vrsta">) => RIJECI[p.vrsta === "montazne" ? "montazne" : "novogradnja"];

/** Boja statusa: slobodno zeleno, rezervisano žuto, prodano/izdano sivo-plavo. */
const BOJA: Record<StatusJedinice, string> = {
  Slobodno: "border-[#2e8b57] bg-[#eef8f2] text-[#1e5e3a]",
  Rezervisano: "border-[#d4a017] bg-[#fff6dc] text-[#7a5a00]",
  Prodano: "border-sky bg-ice text-muted",
  Izdano: "border-sky bg-ice text-muted",
};

const samoBroj = (s: string) => s.replace(/[^\d]/g, "");
const hiljade = (s: string) => (samoBroj(s) ? Number(samoBroj(s)).toLocaleString("de-DE") : "");
const MAKS = 200;

type Obrazac = Omit<Jedinica, "id" | "cijena" | "valuta"> & { cijena: string; naslov: string; opis: string; koliko: string };

/** Oznaka zadnje od n jedinica u nizu: "S3-04", 3 -> "S3-06". */
const zadnjaOznaka = (o: string, n: number) => Array.from({ length: n - 1 }).reduce<string>((x) => sljedecaOznaka(x), o);

/** Polje detaljnih podataka, isto kao u obrascu za objavu oglasa (broj s jedinicom ili izbor). */
function PoljeUnos({ p, vrijednost, promijeni, izProjekta, R }: { p: PoljeDetalja; vrijednost: string; promijeni: (v: string) => void; izProjekta?: string; R: (typeof RIJECI)[keyof typeof RIJECI] }) {
  const t = useTr();
  const id = `jd-${p.id}`;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-2">
        <label htmlFor={id} className="text-sm font-bold">
          <T>{p.naziv}</T>
          {p.obavezno && <span className="text-[#c0392b]"> *</span>}
        </label>
        {izProjekta !== undefined &&
          (vrijednost === izProjekta ? (
            <span className="text-[12px] text-muted">
              <T>{R.iz}</T>
            </span>
          ) : (
            <button type="button" className="text-[12px] text-navy underline" title={`${t(R.vrijednost)} ${t(izProjekta)}`} onClick={() => promijeni(izProjekta)}>
              <T>{R.vrati}</T>
            </button>
          ))}
      </div>
      {p.vrsta === "broj" ? (
        <div className="flex items-stretch">
          <input id={id} inputMode="decimal" className={polje} value={vrijednost} onChange={(e) => promijeni(e.target.value)} />
          {p.jedinica && <span className="flex flex-none items-center border border-l-0 border-field bg-ice px-3 text-[15px] text-navy">{p.jedinica}</span>}
        </div>
      ) : (
        <select id={id} value={vrijednost} onChange={(e) => promijeni(e.target.value)} className={selectCls}>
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

/**
 * Obrazac jedinice: isti podaci kao oglas njene kategorije u obrascu za objavu (vrsta oglasa, tip, detalji,
 * pogodnosti, opis), plus oznaka i status u projektu. Nova jedinica se može dodati i u nizu (oznake redom).
 */
function JedinicaDijalog({ pocetak, nova, projekat, zatvori, sacuvaj }: { pocetak: Obrazac; nova: boolean; projekat: DemoProjekat; zatvori: () => void; sacuvaj: (j: Omit<Jedinica, "id">[]) => void }) {
  const t = useTr();
  const m = useTrziste();
  const valuta = ZNAK[MARKET_INFO[zemlja(m)].valuta];
  const [o, setO] = useState(pocetak);
  const [greska, setGreska] = useState("");
  const set = (izmjena: Partial<Obrazac>) => {
    setO((x) => ({ ...x, ...izmjena }));
    setGreska("");
  };
  const polja = poljaJedinice(o.vrsta);
  const vrsteOglasa = vrsteOglasaJedinice(o.vrsta);
  const pogodnosti = pogodnostiJedinice(o.vrsta);
  const koliko = nova ? Math.min(MAKS, Math.max(1, Number(o.koliko) || 1)) : 1;
  // podaci koje ova vrsta jedinice dobija iz specifikacija projekta
  const naslijedjeno = izProjekta(projekat, o.vrsta);
  const R = rijeci(projekat);
  const bezProjekta = naslijedjeno.pogodnosti.filter((x) => !o.pogodnosti.includes(x));
  // model montažne kuće ima tlocrt (izračunat ili onaj koji je proizvođač uredio)
  const kuca = projekat.vrsta === "montazne" && o.vrsta === "Kuća";
  const sDetaljima = { detalji: { ...naslijedjeno.detalji, ...o.detalji } };

  /** Druga vrsta jedinice: tip, vrsta oglasa i pogodnosti prelaze na ono što ta kategorija ima; površina ostaje. */
  const promijeniVrstu = (v: VrstaJedinice) => {
    const vo = vrsteOglasaJedinice(v);
    const vrstaOglasa = vo.includes(o.vrstaOglasa) ? o.vrstaOglasa : vo.find((x) => x !== "Prodaja" && o.vrstaOglasa !== "Prodaja") ?? vo[0];
    const ids = new Set(poljaJedinice(v).map((p) => p.id));
    const ponudjene = pogodnostiJedinice(v);
    // nova vrsta odmah dobija ono što joj projekat daje; upisano u jedinici ostaje gdje to polje postoji
    const n = izProjekta(projekat, v);
    set({
      vrsta: v,
      tip: ZADANI_TIP[v],
      vrstaOglasa,
      status: statusZaVrstu(o.status, vrstaOglasa),
      detalji: { ...n.detalji, ...Object.fromEntries(Object.entries(o.detalji).filter(([k, x]) => ids.has(k) && x.trim())) },
      pogodnosti: [...new Set([...n.pogodnosti, ...o.pogodnosti.filter((x) => ponudjene.includes(x))])],
    });
  };

  const posalji = (e: React.FormEvent) => {
    e.preventDefault();
    if (!o.oznaka.trim()) return setGreska(R.oznakaGreska);
    const fali = polja.filter((p) => p.obavezno && !o.detalji[p.id]?.trim());
    if (fali.length) return setGreska(`${t("Popunite obavezna polja:")} ${fali.map((p) => t(p.naziv)).join(", ")}.`);
    if (!Number(o.cijena)) return setGreska(o.vrstaOglasa === "Prodaja" ? "Upišite cijenu jedinice." : "Upišite najamninu.");
    const ids = new Set(polja.map((p) => p.id));
    // u jedinici se čuvaju samo podaci koji se razlikuju od projekta; ostalo se nasljeđuje
    const vlastito = samoIzmjene({ vrsta: o.vrsta, detalji: Object.fromEntries(Object.entries(o.detalji).filter(([k]) => ids.has(k))), pogodnosti: o.pogodnosti }, projekat);
    const lista: Omit<Jedinica, "id">[] = [];
    let oznaka = o.oznaka.trim();
    for (let i = 0; i < koliko; i++) {
      lista.push({
        oznaka,
        vrsta: o.vrsta,
        vrstaOglasa: o.vrstaOglasa,
        tip: o.tip,
        detalji: vlastito.detalji,
        pogodnosti: vlastito.pogodnosti,
        bezPogodnosti: vlastito.bezPogodnosti,
        naslov: o.naslov.trim() || undefined,
        opis: o.opis.trim() || undefined,
        cijena: Number(o.cijena),
        valuta,
        status: o.status,
        tlocrti: kuca && o.tlocrti?.length ? o.tlocrti : undefined,
        prostorije: kuca ? o.prostorije : undefined,
      });
      oznaka = sljedecaOznaka(oznaka);
    }
    try {
      sacuvaj(lista);
    } catch {
      setGreska("Nema dovoljno mjesta za spremanje (demo čuva podatke u pregledniku). Uklonite neki tlocrt ili učitajte manju sliku.");
    }
  };

  const natpis = (htmlFor: string, tekst: string, obavezno = false) => (
    <label htmlFor={htmlFor} className="text-sm font-bold">
      <T>{tekst}</T>
      {obavezno && <span className="text-[#c0392b]"> *</span>}
    </label>
  );

  return (
    <Dijalog siroki naslov={nova ? "Dodaj jedinicu" : "Uredi jedinicu"} opis="Jedinica je oglas u svojoj kategoriji, s istim podacima kao i ostali oglasi; slobodne jedinice se vide u oglasniku." zatvori={zatvori}>
      <form onSubmit={posalji} className="flex flex-col gap-5" noValidate>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            {natpis("jd-oznaka", "Oznaka", true)}
            <input id="jd-oznaka" className={polje} placeholder={t(R.oznaka)} value={o.oznaka} onChange={(e) => set({ oznaka: e.target.value })} />
          </div>
          <div className="flex flex-col gap-1.5">
            {natpis("jd-vrsta", "Vrsta jedinice", true)}
            <select id="jd-vrsta" className={selectCls} value={o.vrsta} onChange={(e) => promijeniVrstu(e.target.value as VrstaJedinice)}>
              {vrsteJedinicaZa(projekat.vrsta).map((x) => (
                <option key={x} value={x}>
                  {t(x)}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            {natpis("jd-tip", "Tip", true)}
            <select id="jd-tip" className={selectCls} value={o.tip} onChange={(e) => set({ tip: e.target.value })}>
              {tipoviJedinice(o.vrsta).map((x) => (
                <option key={x} value={x}>
                  {t(x)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <fieldset className="m-0 flex flex-col gap-1.5 border-0 p-0">
          <legend className="mb-1.5 p-0 text-sm font-bold">
            <T>Vrsta oglasa</T>
          </legend>
          <div className="flex flex-wrap gap-2">
            {vrsteOglasa.map((n) => (
              <label key={n} className={`flex min-h-11 min-w-[120px] flex-1 cursor-pointer items-center justify-center border px-3 text-[15px] ${o.vrstaOglasa === n ? "border-navy bg-navy text-white" : "border-field bg-white text-navy"}`}>
                <input type="radio" name="jd-vrsta-oglasa" className="sr-only" checked={o.vrstaOglasa === n} onChange={() => set({ vrstaOglasa: n, status: statusZaVrstu(o.status, n) })} />
                <T>{n}</T>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            {natpis("jd-cijena", o.vrstaOglasa === "Prodaja" ? "Cijena" : o.vrstaOglasa === "Najam po noći" ? "Cijena po noći" : "Najamnina mjesečno", true)}
            <div className="flex">
              <input id="jd-cijena" inputMode="numeric" className={polje} value={hiljade(o.cijena)} onChange={(e) => set({ cijena: samoBroj(e.target.value) })} />
              <span className="flex h-11 items-center whitespace-nowrap border border-l-0 border-field bg-ice px-3 text-[15px]">
                {valuta}
                {sufiksCijene(o.vrstaOglasa)}
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            {natpis("jd-status", "Status")}
            <select id="jd-status" className={selectCls} value={o.status} onChange={(e) => set({ status: e.target.value as StatusJedinice })}>
              {statusiZa(o.vrstaOglasa).map((x) => (
                <option key={x} value={x}>
                  {t(x)}
                </option>
              ))}
            </select>
          </div>
          {nova && (
            <div className="flex flex-col gap-1.5">
              {natpis("jd-koliko", "Koliko ovakvih jedinica dodati")}
              <input id="jd-koliko" inputMode="numeric" className={polje} value={o.koliko} onChange={(e) => set({ koliko: samoBroj(e.target.value) })} />
            </div>
          )}
        </div>

        <fieldset className="m-0 flex flex-col gap-3 border-0 border-t border-sky p-0 pt-5">
          <legend className="float-left mb-3 w-full p-0 text-[16px] font-bold">
            <T>Detaljni podaci</T>
          </legend>
          {(Object.keys(naslijedjeno.detalji).length > 0 || naslijedjeno.pogodnosti.length > 0) && (
            <p className="m-0 text-[13px] text-muted">
              <T>{R.napomena}</T>
            </p>
          )}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {polja.map((p) => (
              <PoljeUnos key={p.id} p={p} vrijednost={o.detalji[p.id] ?? ""} izProjekta={naslijedjeno.detalji[p.id]} R={R} promijeni={(v) => set({ detalji: { ...o.detalji, [p.id]: v } })} />
            ))}
          </div>
        </fieldset>

        <fieldset className="m-0 flex flex-col gap-2 border-0 border-t border-sky p-0 pt-5">
          <legend className="float-left mb-2 w-full p-0 text-[16px] font-bold">
            <T>Pogodnosti i oprema</T>
          </legend>
          <div className="flex flex-wrap gap-2">
            {pogodnosti.map((x) => {
              const on = o.pogodnosti.includes(x);
              return (
                <button key={x} type="button" aria-pressed={on} onClick={() => set({ pogodnosti: on ? o.pogodnosti.filter((y) => y !== x) : [...o.pogodnosti, x] })} className={chip(on)}>
                  {on && "✓ "}
                  {t(x)}
                </button>
              );
            })}
          </div>
          {naslijedjeno.pogodnosti.length > 0 && (
            <p className="m-0 text-[13px] text-muted">
              <T>{R.izPogodnosti}</T> {naslijedjeno.pogodnosti.map((x) => t(x)).join(", ")}.
              {bezProjekta.length > 0 && (
                <>
                  {" "}
                  <button type="button" className="text-navy underline" onClick={() => set({ pogodnosti: [...o.pogodnosti, ...bezProjekta] })}>
                    <T>{R.vratiPogodnosti}</T>
                  </button>
                </>
              )}
            </p>
          )}
        </fieldset>

        {kuca && (
          <TlocrtiModela
            tlocrti={o.tlocrti ?? []}
            promijeni={(tlocrti) => set({ tlocrti })}
            prostorije={o.prostorije ?? prostorijeModela({ ...sDetaljima, pogodnosti: o.pogodnosti }, projekat.spratova)}
            promijeniProstorije={(prostorije) => set({ prostorije })}
          />
        )}

        <div className="flex flex-col gap-4 border-t border-sky pt-5">
          <div className="flex flex-col gap-1.5">
            {natpis("jd-naslov", "Naslov oglasa")}
            <input id="jd-naslov" className={polje} placeholder={`${t(naslovJedinice({ ...o, naslov: "" }))} – ${projekat.naziv}`} value={o.naslov} onChange={(e) => set({ naslov: e.target.value })} />
            <span className="text-[13px] text-muted">
              <T>{R.naslovPrazan}</T>
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            {natpis("jd-opis", "Opis nekretnine")}
            <textarea
              id="jd-opis"
              rows={4}
              maxLength={5000}
              className="w-full resize-y border border-field bg-white px-3 py-2.5 text-[15px] leading-relaxed text-navy outline-none focus:border-navy"
              placeholder={t(R.opisPrazan)}
              value={o.opis}
              onChange={(e) => set({ opis: e.target.value })}
            />
          </div>
        </div>

        {koliko > 1 && o.oznaka.trim() && (
          <Poruka tip="info" linija={false}>
            <TF s="Dodaje se {n} jedinica, s oznakama od {a} do {b}." v={{ n: koliko, a: o.oznaka.trim(), b: zadnjaOznaka(o.oznaka.trim(), koliko) }} />
          </Poruka>
        )}
        {greska && <Poruka linija={false}>{greska}</Poruka>}
        <div className="flex flex-wrap justify-end gap-3">
          <button type="button" className={btnSek} onClick={zatvori}>
            <T>Odustani</T>
          </button>
          <button type="submit" className="btn-primary h-11 px-6 text-[15px]">
            <T>{nova ? "Dodaj" : "Sačuvaj izmjene"}</T>
          </button>
        </div>
      </form>
    </Dijalog>
  );
}

const PRAZNA: Obrazac = {
  oznaka: "",
  vrsta: "Stan",
  vrstaOglasa: "Prodaja",
  tip: ZADANI_TIP.Stan,
  detalji: {},
  pogodnosti: [],
  naslov: "",
  opis: "",
  cijena: "",
  status: "Slobodno",
  koliko: "1",
};
/** Prazna jedinica s podacima projekta; kod tipa montažne kuće je zadana vrsta kuća. */
function praznaZa(p: DemoProjekat): Obrazac {
  const vrsta = vrsteJedinicaZa(p.vrsta)[0];
  return { ...PRAZNA, vrsta, tip: ZADANI_TIP[vrsta], ...izProjekta(p, vrsta) };
}
const izJedinice = (j: Jedinica): Obrazac => ({
  oznaka: j.oznaka,
  vrsta: j.vrsta,
  vrstaOglasa: j.vrstaOglasa,
  tip: j.tip,
  detalji: { ...j.detalji },
  pogodnosti: [...j.pogodnosti],
  naslov: j.naslov ?? "",
  opis: j.opis ?? "",
  cijena: String(j.cijena),
  status: j.status,
  koliko: "1",
  tlocrti: j.tlocrti && [...j.tlocrti],
  prostorije: j.prostorije && [...j.prostorije],
});

/** Pločica s brojem jedinica u jednom statusu; klik filtrira listu. */
function Plocica({ naslov, broj, aktivna, boja, onClick }: { naslov: string; broj: number; aktivna: boolean; boja?: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={aktivna} className={`flex flex-col items-start gap-0.5 border px-4 py-3 text-left ${aktivna ? "border-navy bg-white text-navy shadow-[inset_0_-3px_0_#003366]" : (boja ?? "border-sky bg-ice text-navy")}`}>
      <span className="h-display text-[24px] leading-none">{broj}</span>
      <span className="text-[13px]">
        <T>{naslov}</T>
      </span>
    </button>
  );
}

/**
 * Jedinice jednog projekta (Alati → Projekti → Jedinice): brojke po statusu, filteri, lista jedinica
 * s brzom promjenom statusa, dodavanje (jedne ili niza), izmjena, kopiranje i brisanje.
 * Slobodna jedinica je javni oglas (oznaka vodi na njega).
 */
export function JediniceProjekta({ p, uredjuje, nazad }: { p: DemoProjekat; uredjuje: boolean; nazad: () => void }) {
  const t = useTr();
  const jedinice = p.jedinice ?? [];
  const s = sazetak(jedinice);
  const [vrsta, setVrsta] = useState<VrstaJedinice | "">("");
  const [status, setStatus] = useState<StatusJedinice | "">("");
  const [vrstaOglasa, setVrstaOglasa] = useState<VrstaOglasa | "">("");
  const [dijalog, setDijalog] = useState<{ tip: "nova"; pocetak: Obrazac } | { tip: "uredi" | "obrisi"; j: Jedinica } | null>(null);
  const [poruka, setPoruka] = useState("");
  const zatvori = () => setDijalog(null);

  const lista = jedinice.filter((j) => (!vrsta || j.vrsta === vrsta) && (!status || j.status === status) && (!vrstaOglasa || j.vrstaOglasa === vrstaOglasa));
  const R = rijeci(p);
  const vrsteUProjektu = vrsteJedinicaZa(p.vrsta).filter((v) => jedinice.some((j) => j.vrsta === v));
  const vrsteOglasaUProjektu = VRSTE_OGLASA.filter((v) => jedinice.some((j) => j.vrstaOglasa === v));
  const filtrirano = !!(vrsta || status || vrstaOglasa);
  const kolona = "md:grid md:grid-cols-[110px_minmax(150px,1.4fr)_100px_80px_90px_minmax(120px,1fr)_140px_minmax(220px,auto)] md:items-center md:gap-3";

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        <button type="button" className={btnMalo} onClick={nazad}>
          ← <T>{R.svi}</T>
        </button>
        <span className="relative h-14 w-[74px] flex-none overflow-hidden">
          <Photo k={p.photo} alt="" />
        </span>
        <div className="flex min-w-0 flex-col">
          <h2 className="h-display m-0 text-[22px] leading-tight md:text-[26px]">
            <TX>{p.naziv}</TX>
          </h2>
          <span className="text-[14px] text-muted">
            <TX>{p.lokacija}</TX> · <TX>{p.status}</TX> · <TX>{p.rok}</TX>
          </span>
        </div>
      </div>

      {/* brojke po statusu: klik filtrira listu */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        <Plocica naslov="Sve jedinice" broj={s.ukupno} aktivna={!status} onClick={() => setStatus("")} />
        {STATUSI.map((st) => (
          <Plocica key={st} naslov={st} broj={s.po[st]} aktivna={status === st} boja={BOJA[st]} onClick={() => setStatus(status === st ? "" : st)} />
        ))}
      </div>
      <p className="m-0 text-[14px] text-muted">
        <TF s={R.sazetak} v={{ n: s.stambenih, p: s.prodano }} />
        {s.cijenaOd && (
          <>
            {" · "}
            <TF s="najniža slobodna cijena {c}" v={{ c: s.cijenaOd }} />
          </>
        )}
        {" · "}
        <TF s="u oglasniku: {n} slobodnih jedinica" v={{ n: s.po.Slobodno }} />
      </p>

      <div className="flex flex-wrap items-end gap-3">
        {uredjuje && (
          <button type="button" className="btn-primary h-11 px-6 text-[15px]" onClick={() => setDijalog({ tip: "nova", pocetak: praznaZa(p) })}>
            <T>+ Dodaj jedinicu</T>
          </button>
        )}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="jf-vrsta" className="text-sm font-bold">
            <T>Vrsta</T>
          </label>
          <select id="jf-vrsta" className={`${selectCls} min-w-[180px]`} value={vrsta} onChange={(e) => setVrsta(e.target.value as VrstaJedinice | "")}>
            <option value="">{t("Sve vrste")}</option>
            {vrsteUProjektu.map((v) => (
              <option key={v} value={v}>
                {t(v)}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="jf-vrsta-oglasa" className="text-sm font-bold">
            <T>Vrsta oglasa</T>
          </label>
          <select id="jf-vrsta-oglasa" className={`${selectCls} min-w-[160px]`} value={vrstaOglasa} onChange={(e) => setVrstaOglasa(e.target.value as VrstaOglasa | "")}>
            <option value="">{t("Sve")}</option>
            {vrsteOglasaUProjektu.map((n) => (
              <option key={n} value={n}>
                {t(n)}
              </option>
            ))}
          </select>
        </div>
        <span className="flex min-h-11 items-center gap-3 text-[14px] text-muted md:ml-auto">
          <TF s="{a} od {b} jedinica" v={{ a: lista.length, b: jedinice.length }} />
          {filtrirano && (
            <button
              type="button"
              className={btnMalo}
              onClick={() => {
                setVrsta("");
                setStatus("");
                setVrstaOglasa("");
              }}
            >
              <T>Poništi filtere</T>
            </button>
          )}
        </span>
      </div>
      {poruka && <Poruka tip="uspjeh">{poruka}</Poruka>}

      <section className="border border-sky bg-white">
        {/* zaglavlje kolona (na računaru) */}
        <div className={`hidden border-b border-sky bg-ice px-4 py-2.5 text-[13px] font-bold text-muted ${kolona}`}>
          <span><T>Oznaka</T></span>
          <span><T>Vrsta</T></span>
          <span><T>{R.sprat}</T></span>
          <span>m²</span>
          <span><T>Oglas</T></span>
          <span><T>Cijena</T></span>
          <span><T>Status</T></span>
          <span className="text-right">{uredjuje && <T>Radnje</T>}</span>
        </div>
        {jedinice.length === 0 ? (
          <p className="m-0 p-5 text-muted">
            <T>{R.prazno}</T>
          </p>
        ) : lista.length === 0 ? (
          <p className="m-0 p-5 text-muted">
            <T>Nijedna jedinica ne odgovara izabranim filterima.</T>
          </p>
        ) : (
          <ul className="m-0 list-none p-0">
            {lista.map((j) => {
              // sprat ili broj etaža može doći i iz projekta (tipa kuće)
              const sprat = spratJedinice(sPodacimaProjekta(j, p));
              return (
                <li key={j.id} className={`flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line-soft px-4 py-3 last:border-b-0 ${kolona}`}>
                  {uOglasniku(j) ? (
                    <Link href={`/oglas/${j.id}`} title={t("Otvori oglas jedinice")} className="text-[15px] font-bold text-navy underline-offset-2 hover:underline">
                      {j.oznaka}
                    </Link>
                  ) : (
                    <b className="text-[15px]">{j.oznaka}</b>
                  )}
                  <span className="text-[14px]">
                    <TX>{j.vrsta}</TX>
                    <span className="text-muted">
                      {" · "}
                      <TX>{j.tip}</TX>
                    </span>
                  </span>
                  <span className="text-[14px] text-muted">
                    {/^-?\d+$/.test(sprat) && <span className="md:hidden">{t(j.detalji.nivo !== undefined ? "Nivo" : R.sprat)} </span>}
                    <TX>{sprat}</TX>
                  </span>
                  <span className="text-[14px] text-muted">{m2(j).toLocaleString("de-DE")} m²</span>
                  <span className="text-[14px]">
                    <TX>{j.vrstaOglasa}</TX>
                  </span>
                  <span className="text-[15px] font-bold">{fmtCijena(j)}</span>
                  {uredjuje ? (
                    <select
                      aria-label={`${t("Status")} ${j.oznaka}`}
                      className={`h-10 cursor-pointer border px-2 text-[14px] font-bold ${BOJA[j.status]}`}
                      value={j.status}
                      onChange={(e) => {
                        postaviJedinicu(p.id, j.id, { status: e.target.value as StatusJedinice });
                        setPoruka("");
                      }}
                    >
                      {statusiZa(j.vrstaOglasa).map((st) => (
                        <option key={st} value={st}>
                          {t(st)}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span className={`inline-block justify-self-start border px-2 py-1 text-[13px] font-bold ${BOJA[j.status]}`}>
                      <TX>{j.status}</TX>
                    </span>
                  )}
                  {uredjuje && (
                    <span className="flex w-full flex-wrap gap-2 md:w-auto md:justify-end">
                      <button type="button" className={btnMalo} onClick={() => setDijalog({ tip: "uredi", j })}>
                        <T>Uredi</T>
                      </button>
                      <button type="button" className={btnMalo} title={t("Nova jedinica s istim podacima i sljedećom oznakom")} onClick={() => setDijalog({ tip: "nova", pocetak: { ...izJedinice(sPodacimaProjekta(j, p)), oznaka: sljedecaOznaka(j.oznaka), status: "Slobodno" } })}>
                        <T>Kopiraj</T>
                      </button>
                      <button type="button" className={btnMalo} onClick={() => setDijalog({ tip: "obrisi", j })}>
                        <T>Obriši</T>
                      </button>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {dijalog?.tip === "nova" && (
        <JedinicaDijalog
          nova
          projekat={p}
          pocetak={dijalog.pocetak}
          zatvori={zatvori}
          sacuvaj={(l) => {
            dodajJedinice(p.id, l);
            setPoruka(l.length > 1 ? t("Dodano je {n} jedinica.").replace("{n}", String(l.length)) : t("Jedinica je dodana."));
            zatvori();
          }}
        />
      )}
      {dijalog?.tip === "uredi" && (
        <JedinicaDijalog
          nova={false}
          projekat={p}
          pocetak={izJedinice(sPodacimaProjekta(dijalog.j, p))}
          zatvori={zatvori}
          sacuvaj={([j]) => {
            postaviJedinicu(p.id, dijalog.j.id, { ...j, naslov: j.naslov, opis: j.opis });
            setPoruka(t("Izmjene jedinice su sačuvane."));
            zatvori();
          }}
        />
      )}
      {dijalog?.tip === "obrisi" && (
        <Dijalog naslov="Obriši jedinicu" zatvori={zatvori}>
          <p className="m-0 text-[15px]">
            <TF s={R.obrisi} v={{ o: dijalog.j.oznaka, v: t(dijalog.j.vrsta) }} />
          </p>
          <div className="flex flex-wrap justify-end gap-3">
            <button type="button" className={btnSek} onClick={zatvori}>
              <T>Odustani</T>
            </button>
            <button
              type="button"
              className="inline-flex min-h-11 items-center bg-[#c0392b] px-5 text-[15px] font-bold text-white"
              onClick={() => {
                obrisiJedinicu(p.id, dijalog.j.id);
                setPoruka(t("Jedinica je obrisana."));
                zatvori();
              }}
            >
              <T>Obriši jedinicu</T>
            </button>
          </div>
        </Dijalog>
      )}
    </div>
  );
}

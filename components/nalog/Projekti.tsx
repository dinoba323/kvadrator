"use client";

import { useState } from "react";
import { Photo } from "@/components/Photo";
import { T, TF, TX } from "@/components/T";
import { dodajProjekat, obrisiProjekat, postaviProjekat, projektiFirme, type DemoProjekat, type PodaciProjekta } from "@/lib/auth/demo";
import type { Stanje } from "@/lib/auth/useNalog";
import { MARKET_INFO, zemlja } from "@/lib/i18n";
import { INVESTITORI, type StatusProjekta, type VrstaProjekata } from "@/lib/investitori";
import { putanjaTipa } from "@/lib/tipoviKuca";
import Link from "next/link";
import { rastavi } from "@/lib/korisnici";
import type { PhotoKey } from "@/lib/photos";
import { useTr, useTrziste } from "@/lib/useTrziste";
import { opremaZa, specifikacijeZa, type MarketingProjekta } from "@/lib/specifikacijeProjekta";
import { JediniceProjekta } from "./JediniceProjekta";
import { Dijalog, Kartica, Poruka, btnMalo, btnSek, selectCls } from "./ui";

type Korisnik = NonNullable<Stanje["korisnik"]>;

/** Faze projekta novogradnje; tip montažne kuće ima status u ponudi. */
const FAZE: Record<VrstaProjekata, StatusProjekta[]> = {
  novogradnja: ["Dozvole", "Grubi radovi", "Završni radovi", "Useljivo", "Završen"],
  montazne: ["Uskoro u ponudi", "U ponudi", "Povučen iz ponude"],
};
/** Završeni projekti i tipovi kuća povučeni iz ponude idu u donju listu. */
const zavrsnaFaza = (s: StatusProjekta) => s === "Završen" || s === "Povučen iz ponude";
/** Glavne slike za izbor (demo: fotografije i 3D prikazi sa sajta; prave slike stižu s pravom bazom). */
const SLIKE: Record<VrstaProjekata, PhotoKey[]> = {
  novogradnja: ["baner-zgrada", "novogradnja", "kartica-novogradnja", "stan-balkon", "stan-dnevni", "stan-trpezarija"],
  montazne: ["ulaz-kuca", "bijele-kuce", "dvoriste", "brezuljci2", "dolina", "polje"],
};
/** Slike za galeriju: glavne slike i enterijeri. */
const ENTERIJERI: PhotoKey[] = ["stan-boravak", "stan-blagovaonica", "stan-police", "kupaonica2", "kuhinja", "spavaca"];

/**
 * Tekstovi Alata za projekte novogradnje i za tipove montažnih kuća (iste stranice, druga vrsta projekata).
 * Svi tekstovi se prevode (lib/jezikStraniInvestitor.ts).
 */
const RIJECI = {
  novogradnja: {
    novi: "+ Objavi novi projekat",
    aktuelni: "Aktuelni projekti",
    nema: "Još nema aktuelnih projekata.",
    zavrseni: "Završeni projekti ({n})",
    brojac: "Aktuelni projekti: {a} · Završeni: {z}",
    naslovNovi: "Objavi novi projekat",
    naslovUredi: "Uredi projekat",
    opis: "Podaci koje kupci vide o projektu, složeni po temama.",
    podaci: "Podaci o projektu",
    naziv: "Naziv projekta",
    nazivPrimjer: "npr. Rezidencija Horizont",
    lokacija: "Lokacija",
    lokacijaPrimjer: "npr. Grbavica, Novo Sarajevo",
    faza: "Faza projekta",
    rok: "Rok useljenja",
    rokPrimjer: "npr. Useljenje XII/2027.",
    rokPrazan: "Rok useljenja nije upisan",
    broj: "Broj stanova",
    spratova: "Broj spratova",
    povrsine: "Površine stanova",
    povrsinePrimjer: "npr. 38–140 m²",
    racunato: "Broj stanova, udio prodanih i cijena od računaju se iz {n} jedinica projekta.",
    greskaNaziv: "Upišite naziv i lokaciju projekta.",
    greskaBroj: "Upišite broj stanova u projektu.",
    greskaCijena: "Upišite najnižu cijenu stana u ponudi.",
    galerija: "Galerija projekta ({n})",
    galerijaOpis: "Fotografije, 3D prikazi i tlocrti koji se prikazuju uz projekat, redom kojim su označeni.",
    specOpis: "Specifikacije vrijede za sve jedinice projekta (grijanje, energetski razred, lift, garaža, oprema zgrade). Pojedinačna jedinica ih može promijeniti u svom obrascu.",
    oprema: "Oprema i zajednički sadržaji zgrade",
    izdvoji: "Izdvoji projekat",
    izdvojiOpis: "Prikazuje se preko većeg dijela stranice investitora, s glavnom fotografijom. Izdvojen može biti samo jedan projekat; ostali gube oznaku.",
    slogan: "Slogan projekta",
    sloganPrimjer: "npr. Živite iznad grada",
    ured: "Prodajni ured",
    web: "Web stranica projekta",
    objavi: "Objavi projekat",
    jedinica: "{n} stanova",
    objavljen: "Projekat je objavljen.",
    sacuvan: "Izmjene projekta su sačuvane.",
    obrisan: "Projekat je obrisan.",
    obrisiNaslov: "Obriši projekat",
    obrisiTekst: "Projekat „{n}” se briše iz projekata firme. Brisanje se ne može poništiti.",
    samoUredjuju: "Projekte objavljuju i uređuju vlasnik, administrator i administracija sadržaja firme.",
  },
  montazne: {
    novi: "+ Objavi novi tip kuće",
    aktuelni: "Tipovi kuća u ponudi",
    nema: "Još nema tipova kuća u ponudi.",
    zavrseni: "Povučeni iz ponude ({n})",
    brojac: "U ponudi: {a} · Povučeni: {z}",
    naslovNovi: "Objavi novi tip kuće",
    naslovUredi: "Uredi tip kuće",
    opis: "Podaci koje kupci vide o tipu kuće, složeni po temama.",
    podaci: "Podaci o tipu kuće",
    naziv: "Naziv tipa kuće",
    nazivPrimjer: "npr. Alpina",
    lokacija: "Izložbena kuća ili proizvodnja",
    lokacijaPrimjer: "npr. Industrijska 3, Banja Luka",
    faza: "Status u ponudi",
    rok: "Rok isporuke i montaže",
    rokPrimjer: "npr. Montaža za 90 dana",
    rokPrazan: "Rok montaže po dogovoru",
    broj: "Broj modela",
    spratova: "Broj etaža",
    povrsine: "Površine modela",
    povrsinePrimjer: "npr. 90–150 m²",
    racunato: "Broj modela i cijena od računaju se iz {n} jedinica tipa kuće.",
    greskaNaziv: "Upišite naziv tipa kuće i lokaciju.",
    greskaBroj: "Upišite broj modela.",
    greskaCijena: "Upišite najnižu cijenu modela.",
    galerija: "Galerija tipa kuće ({n})",
    galerijaOpis: "Fotografije, 3D prikazi i tlocrti koji se prikazuju uz tip kuće, redom kojim su označeni.",
    specOpis: "Specifikacije vrijede za sve jedinice tipa kuće (konstrukcija, grijanje, energetski razred, oprema). Pojedinačna jedinica ih može promijeniti u svom obrascu.",
    oprema: "Oprema uz tip kuće",
    izdvoji: "Izdvoji tip kuće",
    izdvojiOpis: "Prikazuje se preko većeg dijela stranice proizvođača, s glavnom fotografijom. Izdvojen može biti samo jedan tip kuće; ostali gube oznaku.",
    slogan: "Slogan tipa kuće",
    sloganPrimjer: "npr. Vaša kuća za 90 dana",
    ured: "Izložbeni i prodajni prostor",
    web: "Web stranica tipa kuće",
    objavi: "Objavi tip kuće",
    jedinica: "{n} modela",
    objavljen: "Tip kuće je objavljen.",
    sacuvan: "Izmjene tipa kuće su sačuvane.",
    obrisan: "Tip kuće je obrisan.",
    obrisiNaslov: "Obriši tip kuće",
    obrisiTekst: "Tip kuće „{n}” se briše iz ponude firme. Brisanje se ne može poništiti.",
    samoUredjuju: "Tipove kuća objavljuju i uređuju vlasnik, administrator i administracija sadržaja firme.",
  },
} as const;
const ZNAK: Record<string, string> = { KM: "KM", EUR: "€", RSD: "RSD" };
const polje = "h-11 w-full border border-field bg-white px-3 text-[15px] text-navy outline-none focus:border-navy";

/** Ko smije objavljivati i mijenjati projekte: vlasnik, administrator i administracija sadržaja. */
export const smijeUredjivatiProjekte = (k: Korisnik) => [1, 2, 4].includes(rastavi(k.sifra)?.uloga ?? 0);

/** Oznaka (status, izdvojen, 3D prikaz). */
function Oznaka({ children, boja = "ice" }: { children: React.ReactNode; boja?: "ice" | "zlatna" | "zelena" }) {
  const stil = { ice: "bg-ice text-navy", zlatna: "bg-[#c9a659] text-white", zelena: "bg-[#eef8f2] text-[#1e5e3a]" }[boja];
  return <span className={`inline-block px-2 py-1 text-[12px] font-bold ${stil}`}>{children}</span>;
}

function Prodano({ posto }: { posto: number }) {
  return (
    <span className="flex w-[150px] flex-col gap-1 text-[12px] text-muted">
      <span className="flex justify-between">
        <T>Prodano</T>
        <b className="text-navy">{posto}%</b>
      </span>
      <span className="h-1.5 w-full bg-sky">
        <span className="block h-full bg-blue" style={{ width: `${posto}%` }} />
      </span>
    </span>
  );
}

type Obrazac = {
  naziv: string;
  lokacija: string;
  status: StatusProjekta;
  rok: string;
  stanova: string;
  povrsine: string;
  spratova: string;
  cijena: string;
  prodano: string;
  opis: string;
  photo: PhotoKey;
  render: boolean;
  izdvojen: boolean;
  galerija: PhotoKey[];
  video: string;
  specifikacije: Record<string, string>;
  oprema: string[];
  marketing: Required<MarketingProjekta>;
  /** tip kuće: varijacije (doplata samo cifre) i izvedeni objekti (godina kao tekst polja) */
  varijacije: { naziv: string; opis: string; photo: PhotoKey; doplata: string }[];
  izvedeni: { naziv: string; lokacija: string; godina: string; photo: PhotoKey }[];
};

const BEZ_MARKETINGA: Required<MarketingProjekta> = { slogan: "", akcija: "", ured: "", telefon: "", email: "", web: "" };
const prazan = (v: VrstaProjekata): Obrazac => ({ ...PRAZAN, status: FAZE[v][0], photo: SLIKE[v][0] });
const PRAZAN: Obrazac = {
  naziv: "",
  lokacija: "",
  status: "Dozvole",
  rok: "",
  stanova: "",
  povrsine: "",
  spratova: "",
  cijena: "",
  prodano: "0",
  opis: "",
  photo: "baner-zgrada",
  render: false,
  izdvojen: false,
  galerija: [],
  video: "",
  specifikacije: {},
  oprema: [],
  marketing: BEZ_MARKETINGA,
  varijacije: [],
  izvedeni: [],
};

const samoBroj = (s: string) => s.replace(/[^\d]/g, "");
const hiljade = (s: string) => (samoBroj(s) ? Number(samoBroj(s)).toLocaleString("de-DE") : "");

function izProjekta(p: DemoProjekat): Obrazac {
  return {
    naziv: p.naziv,
    lokacija: p.lokacija,
    status: p.status,
    rok: p.rok,
    stanova: String(p.stanova),
    povrsine: p.povrsine,
    spratova: String(p.spratova),
    cijena: samoBroj(p.cijenaOd),
    prodano: String(p.prodano),
    opis: p.opis,
    photo: p.photo,
    render: !!p.render,
    izdvojen: !!p.izdvojen,
    galerija: p.galerija ?? [],
    video: p.video ?? "",
    specifikacije: { ...p.specifikacije },
    oprema: p.oprema ?? [],
    marketing: { ...BEZ_MARKETINGA, ...p.marketing },
    varijacije: (p.varijacije ?? []).map((v) => ({ ...v, doplata: samoBroj(v.doplata ?? "") })),
    izvedeni: (p.izvedeni ?? []).map((x) => ({ ...x, godina: String(x.godina) })),
  };
}

const TABOVI = [
  ["opste", "Opšti podaci"],
  ["vizualizacija", "Vizualizacija"],
  ["specifikacije", "Specifikacije"],
  ["marketing", "Marketing"],
] as const;
/** Tip kuće ima i varijacije i izvedene objekte (prikazuju se na stranici tipa kuće). */
const TABOVI_KUCE = [TABOVI[0], TABOVI[1], TABOVI[2], ["varijacije", "Varijacije"], ["izvedeni", "Izvedeni objekti"], TABOVI[3]] as const;
type TabProjekta = (typeof TABOVI_KUCE)[number][0];

/** Natpis polja obrasca projekta. */
function Natpis({ htmlFor, children }: { htmlFor: string; children: string }) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-bold">
      <T>{children}</T>
    </label>
  );
}

/** Tekstualno polje obrasca s natpisom. */
function PoljeUnosa({ id, label, value, onChange, placeholder }: { id: string; label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  const t = useTr();
  return (
    <div className="flex flex-col gap-1.5">
      <Natpis htmlFor={id}>{label}</Natpis>
      <input id={id} className={polje} placeholder={placeholder ? t(placeholder) : undefined} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

/** Izbor jedne slike sa sajta (demo: vlastite slike dolaze s pravom bazom). */
function IzborSlike({ ime, slike, value, onChange }: { ime: string; slike: PhotoKey[]; value: PhotoKey; onChange: (k: PhotoKey) => void }) {
  const t = useTr();
  return (
    <fieldset className="m-0 flex flex-col gap-1.5 border-0 p-0">
      <legend className="mb-1.5 p-0 text-sm font-bold"><T>Fotografija</T></legend>
      <div className="grid grid-cols-6 gap-1.5">
        {slike.map((k, i) => (
          <label key={k} className={`relative aspect-[4/3] cursor-pointer overflow-hidden border-2 ${value === k ? "border-navy" : "border-transparent"}`}>
            <input type="radio" name={ime} className="sr-only" aria-label={`${t("Slika")} ${i + 1}`} checked={value === k} onChange={() => onChange(k)} />
            <Photo k={k} alt="" />
            {value === k && <span className="absolute right-0.5 top-0.5 bg-navy px-1 text-[11px] font-bold text-white">✓</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Lista stavki koje se dodaju, mijenjaju, pomjeraju i uklanjaju (varijacije, izvedeni objekti). */
function ListaUnosa<S>({ opis, dodaj, stavke, promijeni, nova, naslov, polja }: { opis: string; dodaj: string; stavke: S[]; promijeni: (l: S[]) => void; nova: S; naslov: (s: S) => string; polja: (s: S, izmijeni: (x: Partial<S>) => void, i: number) => React.ReactNode }) {
  const t = useTr();
  const pomjeri = (i: number, d: number) => {
    const l = [...stavke];
    [l[i], l[i + d]] = [l[i + d], l[i]];
    promijeni(l);
  };
  return (
    <>
      <p className="m-0 text-[13px] text-muted"><T>{opis}</T></p>
      {stavke.length === 0 && <p className="m-0 bg-ice p-3 text-[14px]"><T>Još nema unosa.</T></p>}
      <ol className="m-0 flex list-none flex-col gap-3 p-0">
        {stavke.map((s, i) => (
          <li key={i} className="flex flex-col gap-3 border border-sky p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[15px] font-bold">{i + 1}. {naslov(s) ? <TX>{naslov(s)}</TX> : <T>Novi unos</T>}</span>
              <span className="flex gap-1.5">
                <button type="button" className={`${btnMalo} w-9 px-0`} aria-label={t("Pomjeri gore")} title={t("Pomjeri gore")} disabled={i === 0} onClick={() => pomjeri(i, -1)}>↑</button>
                <button type="button" className={`${btnMalo} w-9 px-0`} aria-label={t("Pomjeri dole")} title={t("Pomjeri dole")} disabled={i === stavke.length - 1} onClick={() => pomjeri(i, 1)}>↓</button>
                <button type="button" className={btnMalo} onClick={() => promijeni(stavke.filter((_, k) => k !== i))}><T>Ukloni</T></button>
              </span>
            </div>
            {polja(s, (x) => promijeni(stavke.map((y, k) => (k === i ? { ...y, ...x } : y))), i)}
          </li>
        ))}
      </ol>
      <button type="button" className={`${btnMalo} self-start`} onClick={() => promijeni([...stavke, structuredClone(nova)])}>
        + <T>{dodaj}</T>
      </button>
    </>
  );
}

/**
 * Obrazac za novi projekat i za izmjenu postojećeg (u prozoru iznad stranice), u četiri taba:
 * opšti podaci, vizualizacija (glavna slika, galerija, video), specifikacije zgrade i marketing.
 */
function ProjekatDijalog({ pocetak, novi, vrsta, zatvori, sacuvaj, jedinica = 0 }: { pocetak: Obrazac; novi: boolean; vrsta: VrstaProjekata; zatvori: () => void; sacuvaj: (p: PodaciProjekta) => void; jedinica?: number }) {
  const R = RIJECI[vrsta];
  const montazne = vrsta === "montazne";
  const t = useTr();
  const m = useTrziste();
  const znak = ZNAK[MARKET_INFO[zemlja(m)].valuta];
  const [o, setO] = useState(pocetak);
  const [tab, setTab] = useState<TabProjekta>("opste");
  const [greska, setGreska] = useState("");
  const set = <K extends keyof Obrazac>(k: K, v: Obrazac[K]) => {
    setO((x) => ({ ...x, [k]: v }));
    setGreska("");
  };
  const setMarketing = (k: keyof MarketingProjekta, v: string) => set("marketing", { ...o.marketing, [k]: v });

  /** Greška u opštim podacima vraća na prvi tab, da se vidi polje koje fali. */
  const greskaOpste = (g: string) => {
    setTab("opste");
    setGreska(g);
  };

  const posalji = (e: React.FormEvent) => {
    e.preventDefault();
    if (!o.naziv.trim() || !o.lokacija.trim()) return greskaOpste(R.greskaNaziv);
    // kad projekat ima jedinice, broj stanova, prodano i "cijena od" računaju se iz njih (postaviProjekat)
    const racunato = jedinica > 0;
    if (!racunato && !Number(o.stanova)) return greskaOpste(R.greskaBroj);
    const zavrsen = zavrsnaFaza(o.status);
    const prodano = Math.min(100, Math.max(0, Number(o.prodano) || 0));
    if (!racunato && !o.cijena && prodano < 100) return greskaOpste(R.greskaCijena);
    const marketing = Object.fromEntries(Object.entries(o.marketing).map(([k, v]) => [k, v.trim()]).filter(([, v]) => v));
    sacuvaj({
      ...(montazne ? { vrsta } : {}),
      naziv: o.naziv.trim(),
      lokacija: o.lokacija.trim(),
      status: o.status,
      rok: o.rok.trim() || (zavrsen && !montazne ? "Završen" : R.rokPrazan),
      stanova: Number(o.stanova),
      povrsine: o.povrsine.trim(),
      spratova: Number(o.spratova) || 0,
      prodano,
      cijenaOd: o.cijena && prodano < 100 ? `${hiljade(o.cijena)} ${znak}` : "",
      opis: o.opis.trim(),
      photo: o.photo,
      render: o.render,
      izdvojen: o.izdvojen && !zavrsen,
      zavrsen,
      galerija: o.galerija,
      video: o.video.trim(),
      specifikacije: Object.fromEntries(Object.entries(o.specifikacije).filter(([, v]) => v.trim())),
      oprema: o.oprema,
      marketing,
      ...(montazne
        ? {
            varijacije: o.varijacije
              .filter((v) => v.naziv.trim())
              .map((v) => ({ naziv: v.naziv.trim(), opis: v.opis.trim(), photo: v.photo, ...(v.doplata ? { doplata: `${hiljade(v.doplata)} ${znak}` } : {}) })),
            izvedeni: o.izvedeni
              .filter((x) => x.naziv.trim() && x.lokacija.trim())
              .map((x) => ({ naziv: x.naziv.trim(), lokacija: x.lokacija.trim(), godina: Number(x.godina) || new Date().getFullYear(), photo: x.photo })),
          }
        : {}),
    });
  };

  const tekst = (id: "naziv" | "lokacija" | "rok" | "stanova" | "spratova" | "povrsine", label: string, placeholder = "", type = "text") => (
    <div className="flex flex-col gap-1.5">
      <Natpis htmlFor={`pr-${id}`}>{label}</Natpis>
      <input
        id={`pr-${id}`}
        type={type}
        inputMode={type === "number" ? "numeric" : undefined}
        className={polje}
        placeholder={placeholder ? t(placeholder) : undefined}
        value={o[id]}
        onChange={(e) => set(id, e.target.value)}
      />
    </div>
  );
  const marketingPolje = (id: keyof MarketingProjekta, label: string, placeholder = "", type = "text") => (
    <div className="flex flex-col gap-1.5">
      <Natpis htmlFor={`pr-m-${id}`}>{label}</Natpis>
      <input id={`pr-m-${id}`} type={type} className={polje} placeholder={placeholder ? t(placeholder) : undefined} value={o.marketing[id]} onChange={(e) => setMarketing(id, e.target.value)} />
    </div>
  );

  return (
    <Dijalog naslov={novi ? R.naslovNovi : R.naslovUredi} opis={R.opis} zatvori={zatvori}>
      <form onSubmit={posalji} className="flex flex-col gap-4" noValidate>
        <div role="tablist" aria-label={t(R.podaci)} className="-mt-1 flex gap-1 overflow-x-auto border-b border-sky [scrollbar-width:none]">
          {(montazne ? TABOVI_KUCE : TABOVI).map(([id, naziv]) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`pr-tab-${id}`}
              aria-selected={tab === id}
              aria-controls={`pr-panel-${id}`}
              onClick={() => setTab(id)}
              className={`-mb-px min-h-11 shrink-0 border-0 border-b-[3px] bg-transparent px-3 text-[15px] ${tab === id ? "border-navy font-bold text-navy" : "border-transparent text-muted hover:text-navy"}`}
            >
              <T>{naziv}</T>
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`pr-panel-${tab}`} aria-labelledby={`pr-tab-${tab}`} className="flex flex-col gap-4">
          {tab === "opste" && (
            <>
              {tekst("naziv", R.naziv, R.nazivPrimjer)}
              {tekst("lokacija", R.lokacija, R.lokacijaPrimjer)}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Natpis htmlFor="pr-status">{R.faza}</Natpis>
                  <select id="pr-status" className={selectCls} value={o.status} onChange={(e) => set("status", e.target.value as StatusProjekta)}>
                    {FAZE[vrsta].map((f) => (
                      <option key={f} value={f}>
                        {t(f)}
                      </option>
                    ))}
                  </select>
                </div>
                {tekst("rok", R.rok, R.rokPrimjer)}
                {!jedinica && tekst("stanova", R.broj, "", "number")}
                {tekst("spratova", R.spratova, "", "number")}
                {tekst("povrsine", R.povrsine, R.povrsinePrimjer)}
                {!jedinica && (
                  <>
                    <div className="flex flex-col gap-1.5">
                      <Natpis htmlFor="pr-cijena">Cijena od</Natpis>
                      <div className="flex">
                        <input id="pr-cijena" inputMode="numeric" className={polje} value={hiljade(o.cijena)} onChange={(e) => set("cijena", samoBroj(e.target.value))} />
                        <span className="flex h-11 items-center border border-l-0 border-field bg-ice px-3 text-[15px]">{znak}</span>
                      </div>
                    </div>
                    {!montazne && <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <label htmlFor="pr-prodano" className="text-sm font-bold">
                        <TF s="Prodano: {n}% stanova" v={{ n: Number(o.prodano) || 0 }} />
                      </label>
                      <input id="pr-prodano" type="range" min={0} max={100} step={1} className="accent-navy" value={o.prodano} onChange={(e) => set("prodano", e.target.value)} />
                    </div>}
                  </>
                )}
              </div>
              {jedinica > 0 && (
                <Poruka tip="info" linija={false}>
                  <TF s={R.racunato} v={{ n: jedinica }} />
                </Poruka>
              )}
              <div className="flex flex-col gap-1.5">
                <Natpis htmlFor="pr-opis">Kratak opis</Natpis>
                <textarea id="pr-opis" rows={4} className="w-full border border-field bg-white p-3 text-[15px] text-navy outline-none focus:border-navy" value={o.opis} onChange={(e) => set("opis", e.target.value)} />
              </div>
            </>
          )}

          {tab === "vizualizacija" && (
            <>
              <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
                <legend className="mb-1.5 p-0 text-sm font-bold">
                  <T>Glavna fotografija ili 3D prikaz</T>
                </legend>
                <div className="grid grid-cols-3 gap-2">
                  {SLIKE[vrsta].map((k, i) => (
                    <label key={k} className={`relative aspect-[4/3] cursor-pointer overflow-hidden border-2 ${o.photo === k ? "border-navy" : "border-transparent"}`}>
                      <input type="radio" name="pr-foto" className="sr-only" aria-label={`${t("Slika")} ${i + 1}`} checked={o.photo === k} onChange={() => set("photo", k)} />
                      <Photo k={k} alt="" />
                      {o.photo === k && <span className="absolute right-1 top-1 bg-navy px-1.5 text-[12px] font-bold text-white">✓</span>}
                    </label>
                  ))}
                </div>
                <label className="flex items-center gap-2 text-[15px]">
                  <input type="checkbox" className="h-5 w-5 accent-navy" checked={o.render} onChange={(e) => set("render", e.target.checked)} />
                  <T>Glavna slika je 3D prikaz (vizualizacija)</T>
                </label>
              </fieldset>
              <fieldset className="m-0 flex flex-col gap-2 border-0 border-t border-sky p-0 pt-4">
                <legend className="float-left mb-1.5 w-full p-0 text-sm font-bold">
                  <TF s={R.galerija} v={{ n: o.galerija.length }} />
                </legend>
                <span className="text-[13px] text-muted">
                  <T>{R.galerijaOpis}</T>
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {[...SLIKE[vrsta], ...ENTERIJERI].map((k, i) => {
                    const r = o.galerija.indexOf(k);
                    return (
                      <label key={k} className={`relative aspect-[4/3] cursor-pointer overflow-hidden border-2 ${r >= 0 ? "border-navy" : "border-transparent"}`}>
                        <input
                          type="checkbox"
                          className="sr-only"
                          aria-label={`${t("Slika galerije")} ${i + 1}`}
                          checked={r >= 0}
                          onChange={() => set("galerija", r >= 0 ? o.galerija.filter((x) => x !== k) : [...o.galerija, k])}
                        />
                        <Photo k={k} alt="" />
                        {r >= 0 && <span className="absolute right-1 top-1 bg-navy px-1.5 text-[12px] font-bold text-white">{r + 1}</span>}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              <div className="flex flex-col gap-1.5 border-t border-sky pt-4">
                <Natpis htmlFor="pr-video">Video ili virtuelna šetnja (link)</Natpis>
                <input id="pr-video" type="url" className={polje} placeholder="https://" value={o.video} onChange={(e) => set("video", e.target.value)} />
              </div>
              <span className="text-[13px] text-muted">
                <T>Demo: bira se jedna od slika sa sajta; učitavanje vlastitih slika dolazi s pravom bazom.</T>
              </span>
            </>
          )}

          {tab === "specifikacije" && (
            <>
              <p className="m-0 text-[13px] text-muted">
                <T>{R.specOpis}</T>
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {specifikacijeZa(vrsta).map((s) => (
                  <div key={s.id} className="flex flex-col gap-1.5">
                    <Natpis htmlFor={`pr-s-${s.id}`}>{s.naziv}</Natpis>
                    {s.opcije ? (
                      <select id={`pr-s-${s.id}`} className={selectCls} value={o.specifikacije[s.id] ?? ""} onChange={(e) => set("specifikacije", { ...o.specifikacije, [s.id]: e.target.value })}>
                        <option value="">{t("Odaberite")}</option>
                        {s.opcije.map((x) => (
                          <option key={x} value={x}>
                            {t(x)}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input id={`pr-s-${s.id}`} inputMode="numeric" className={polje} value={o.specifikacije[s.id] ?? ""} onChange={(e) => set("specifikacije", { ...o.specifikacije, [s.id]: samoBroj(e.target.value) })} />
                    )}
                  </div>
                ))}
              </div>
              <fieldset className="m-0 flex flex-col gap-2 border-0 border-t border-sky p-0 pt-4">
                <legend className="float-left mb-1.5 w-full p-0 text-sm font-bold">
                  <T>{R.oprema}</T>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {opremaZa(vrsta).map((x) => {
                    const on = o.oprema.includes(x);
                    return (
                      <button key={x} type="button" aria-pressed={on} onClick={() => set("oprema", on ? o.oprema.filter((y) => y !== x) : [...o.oprema, x])} className={`cursor-pointer border px-3 py-2 text-[14px] ${on ? "border-navy bg-navy text-white" : "border-sky bg-white text-[#333333] hover:border-navy"}`}>
                        {on && "✓ "}
                        {t(x)}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </>
          )}

          {tab === "varijacije" && (
            <ListaUnosa
              opis="Izvedbe koje kupac bira uz model (druga fasada, krov, dogradnja), uz doplatu ili bez nje. Prikazuju se na stranici tipa kuće i u narudžbi."
              dodaj="Dodaj varijaciju"
              stavke={o.varijacije}
              promijeni={(l) => set("varijacije", l)}
              nova={{ naziv: "", opis: "", photo: SLIKE.montazne[0], doplata: "" }}
              naslov={(v) => v.naziv}
              polja={(v, izmijeni, i) => (
                <>
                  <div className="grid gap-3 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                    <PoljeUnosa id={`pr-v-${i}-naziv`} label="Naziv varijacije" placeholder="npr. Drvena fasada" value={v.naziv} onChange={(x) => izmijeni({ naziv: x })} />
                    <div className="flex flex-col gap-1.5">
                      <Natpis htmlFor={`pr-v-${i}-doplata`}>Doplata</Natpis>
                      <div className="flex">
                        <input id={`pr-v-${i}-doplata`} inputMode="numeric" className={polje} placeholder={t("bez doplate")} value={hiljade(v.doplata)} onChange={(e) => izmijeni({ doplata: samoBroj(e.target.value) })} />
                        <span className="flex h-11 items-center border border-l-0 border-field bg-ice px-3 text-[15px]">{znak}</span>
                      </div>
                    </div>
                  </div>
                  <PoljeUnosa id={`pr-v-${i}-opis`} label="Opis" placeholder="npr. Fasada obložena drvom ariša, ALU stolarija u antracit boji." value={v.opis} onChange={(x) => izmijeni({ opis: x })} />
                  <IzborSlike ime={`pr-v-${i}-foto`} slike={[...SLIKE.montazne, "brezuljci", ...ENTERIJERI]} value={v.photo} onChange={(k) => izmijeni({ photo: k })} />
                </>
              )}
            />
          )}

          {tab === "izvedeni" && (
            <ListaUnosa
              opis="Kuće ovog tipa koje ste već izgradili: kupci ih vide na stranici tipa kuće."
              dodaj="Dodaj izvedeni objekat"
              stavke={o.izvedeni}
              promijeni={(l) => set("izvedeni", l)}
              nova={{ naziv: "Porodična kuća", lokacija: "", godina: String(new Date().getFullYear()), photo: SLIKE.montazne[0] }}
              naslov={(x) => [x.naziv, x.lokacija].filter(Boolean).join(", ")}
              polja={(x, izmijeni, i) => (
                <>
                  <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_120px]">
                    <PoljeUnosa id={`pr-i-${i}-naziv`} label="Naziv" placeholder="npr. Porodična kuća" value={x.naziv} onChange={(v) => izmijeni({ naziv: v })} />
                    <PoljeUnosa id={`pr-i-${i}-lokacija`} label="Lokacija" placeholder="npr. Lauš, Banja Luka" value={x.lokacija} onChange={(v) => izmijeni({ lokacija: v })} />
                    <PoljeUnosa id={`pr-i-${i}-godina`} label="Godina" value={x.godina} onChange={(v) => izmijeni({ godina: samoBroj(v).slice(0, 4) })} />
                  </div>
                  <IzborSlike ime={`pr-i-${i}-foto`} slike={[...SLIKE.montazne, "brezuljci", ...ENTERIJERI]} value={x.photo} onChange={(k) => izmijeni({ photo: k })} />
                </>
              )}
            />
          )}

          {tab === "marketing" && (
            <>
              <label className={`flex items-start gap-2.5 border p-3 text-[15px] ${o.izdvojen ? "border-[#c9a659] bg-[#fdf9ef]" : "border-sky"}`}>
                <input type="checkbox" className="mt-0.5 h-5 w-5 accent-navy" checked={o.izdvojen} disabled={zavrsnaFaza(o.status)} onChange={(e) => set("izdvojen", e.target.checked)} />
                <span>
                  <b>
                    <T>{R.izdvoji}</T>
                  </b>
                  <span className="block text-[13px] text-muted">
                    <T>{R.izdvojiOpis}</T>
                  </span>
                </span>
              </label>
              {marketingPolje("slogan", R.slogan, R.sloganPrimjer)}
              {marketingPolje("akcija", "Posebna ponuda", "npr. Popust 5% za uplatu do kraja mjeseca")}
              <div className="grid gap-4 sm:grid-cols-2">
                {marketingPolje("ured", R.ured, montazne ? "npr. Industrijska 3, Banja Luka" : "npr. Zmaja od Bosne 12, Sarajevo")}
                {marketingPolje("telefon", "Telefon prodaje", "", "tel")}
                {marketingPolje("email", "E-mail prodaje", "", "email")}
                {marketingPolje("web", R.web, "https://", "url")}
              </div>
            </>
          )}
        </div>

        {greska && <Poruka linija={false}>{greska}</Poruka>}
        <div className="flex flex-wrap justify-end gap-3 border-t border-sky pt-4">
          <button type="button" className={btnSek} onClick={zatvori}>
            <T>Odustani</T>
          </button>
          <button type="submit" className="btn-primary h-11 px-6 text-[15px]">
            <T>{novi ? R.objavi : "Sačuvaj izmjene"}</T>
          </button>
        </div>
      </form>
    </Dijalog>
  );
}

/** Red u listi projekata: slika, naziv, podaci, faza, prodano i radnje. */
function RedProjekta({ p, uredjuje, uredi, obrisi, otvori }: { p: DemoProjekat; uredjuje: boolean; uredi: () => void; obrisi: () => void; otvori: () => void }) {
  const montazne = p.vrsta === "montazne";
  // javna stranica tipa kuće (proizvođač s javnom stranicom)
  const proizvodjac = montazne ? INVESTITORI.find((i) => i.vrsta === "montazne" && i.firmaId === p.firmaId) : undefined;
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-line-soft py-3.5">
      <span className="relative h-[72px] w-[96px] flex-none overflow-hidden">
        <Photo k={p.photo} alt={p.naziv} />
      </span>
      <span className="flex min-w-[220px] flex-1 flex-col gap-1">
        <span className="flex flex-wrap items-center gap-2">
          <button type="button" className="text-left text-[15px] font-bold text-navy underline-offset-2 hover:underline" onClick={otvori}>
            <TX>{p.naziv}</TX>
          </button>
          {p.izdvojen && <Oznaka boja="zlatna"><T>Izdvojen</T></Oznaka>}
          {p.render && <Oznaka><T>3D prikaz</T></Oznaka>}
        </span>
        <span className="text-[13px] text-muted">
          <TX>{p.lokacija}</TX> · <TF s={RIJECI[montazne ? "montazne" : "novogradnja"].jedinica} v={{ n: p.stanova }} />
          {p.cijenaOd && (
            <>
              {" · "}
              <T>od</T> {p.cijenaOd}
            </>
          )}
        </span>
        <span className="text-[13px] text-muted">
          <TX>{p.rok}</TX>
          {proizvodjac && (
            <>
              {" · "}
              <Link href={putanjaTipa(proizvodjac.slug, p)} className="text-navy">
                <T>Javna stranica</T> ›
              </Link>
            </>
          )}
        </span>
      </span>
      {/* stalne širine na računaru, da faza, prodano i radnje budu poravnati u svim redovima */}
      <span className="md:w-[120px] md:text-right">
        <Oznaka boja={p.zavrsen ? "zelena" : "ice"}><TX>{p.status}</TX></Oznaka>
      </span>
      {/* montažna kuća se proizvodi po narudžbi, pa udio prodanih nema smisla */}
      {montazne ? <span className="hidden w-[150px] md:block" /> : p.zavrsen && p.prodano === 100 ? <span className="w-[150px] text-[13px] font-bold text-[#1e5e3a]"><T>Rasprodano</T></span> : <Prodano posto={p.prodano} />}
      <span className="flex flex-wrap gap-2 md:w-[400px] md:justify-end">
        <button type="button" className={btnMalo} onClick={otvori}>
          <TF s="Jedinice ({n})" v={{ n: p.jedinice?.length ?? 0 }} />
        </button>
        {uredjuje && (
          <>
          {!p.zavrsen && (
            <button type="button" className={btnMalo} onClick={() => postaviProjekat(p.id, { izdvojen: !p.izdvojen })}>
              <T>{p.izdvojen ? "Ukloni izdvajanje" : "Izdvoji"}</T>
            </button>
          )}
          <button type="button" className={btnMalo} onClick={uredi}>
            <T>Uredi</T>
          </button>
          <button type="button" className={btnMalo} onClick={obrisi}>
            <T>Obriši</T>
          </button>
          </>
        )}
      </span>
    </li>
  );
}

/**
 * Alati → Projekti (firme iz novogradnje) i Alati → Tipovi kuća (proizvođači montažnih kuća): objava novog projekta
 * ili tipa kuće i lista aktuelnih (izdvajanje, izmjena, brisanje); završeni projekti i tipovi povučeni iz ponude su
 * u zasebnoj listi ispod. Ulaz u projekat ili tip kuće vodi na njegove jedinice.
 */
export function ProjektiTab({ s, k, vrsta = "novogradnja" }: { s: Stanje; k: Korisnik; vrsta?: VrstaProjekata }) {
  const t = useTr();
  const R = RIJECI[vrsta];
  const [dijalog, setDijalog] = useState<{ tip: "novi" } | { tip: "uredi" | "obrisi"; p: DemoProjekat } | null>(null);
  const [poruka, setPoruka] = useState("");
  const [otvoren, setOtvoren] = useState<string | null>(null);
  if (!k.firmaId) return null;
  const firmaId = k.firmaId;
  const uredjuje = smijeUredjivatiProjekte(k);
  const svi = projektiFirme(s.baza, firmaId).filter((p) => (p.vrsta ?? "novogradnja") === vrsta);
  const aktuelni = svi.filter((p) => !p.zavrsen);
  const zavrseni = svi.filter((p) => p.zavrsen);
  const izdvojeni = aktuelni.find((p) => p.izdvojen);
  const zatvori = () => setDijalog(null);
  // ulazak u projekat: pregled i uređivanje njegovih jedinica
  const projekat = otvoren ? svi.find((p) => p.id === otvoren) : undefined;
  if (projekat) return <JediniceProjekta p={projekat} uredjuje={uredjuje} nazad={() => setOtvoren(null)} />;
  const red = (p: DemoProjekat) => (
    <RedProjekta
      key={p.id}
      p={p}
      uredjuje={uredjuje}
      uredi={() => setDijalog({ tip: "uredi", p })}
      obrisi={() => setDijalog({ tip: "obrisi", p })}
      otvori={() => {
        setOtvoren(p.id);
        setPoruka("");
      }}
    />
  );

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        {uredjuje ? (
          <button type="button" className="btn-primary h-[52px] px-8 text-base" onClick={() => setDijalog({ tip: "novi" })}>
            <T>{R.novi}</T>
          </button>
        ) : (
          <Poruka tip="info" linija={false}>{R.samoUredjuju}</Poruka>
        )}
        <span className="text-[14px] text-muted">
          <TF s={R.brojac} v={{ a: aktuelni.length, z: zavrseni.length }} />
          {izdvojeni && (
            <>
              {" · "}
              <TF s="Izdvojen: {n}" v={{ n: izdvojeni.naziv }} />
            </>
          )}
        </span>
      </div>
      {poruka && <Poruka tip="uspjeh">{poruka}</Poruka>}

      <Kartica naslov={R.aktuelni}>
        {aktuelni.length === 0 ? (
          <p className="m-0 text-muted"><T>{R.nema}</T></p>
        ) : (
          <ul className="m-0 list-none p-0">
            {aktuelni.map(red)}
          </ul>
        )}
      </Kartica>

      {zavrseni.length > 0 && (
        <details className="group border border-sky bg-white">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-5 text-[17px] font-bold text-navy md:px-7 [&::-webkit-details-marker]:hidden">
            <TF s={R.zavrseni} v={{ n: zavrseni.length }} />
            <span aria-hidden="true" className="transition-transform group-open:rotate-180">⌄</span>
          </summary>
          <ul className="m-0 list-none px-5 pb-3 md:px-7">
            {zavrseni.map(red)}
          </ul>
        </details>
      )}

      {dijalog?.tip === "novi" && (
        <ProjekatDijalog
          pocetak={prazan(vrsta)}
          novi
          vrsta={vrsta}
          zatvori={zatvori}
          sacuvaj={(p) => {
            dodajProjekat(firmaId, k.id, p);
            setPoruka(t(R.objavljen));
            zatvori();
          }}
        />
      )}
      {dijalog?.tip === "uredi" && (
        <ProjekatDijalog
          pocetak={izProjekta(dijalog.p)}
          novi={false}
          vrsta={vrsta}
          jedinica={dijalog.p.jedinice?.length ?? 0}
          zatvori={zatvori}
          sacuvaj={(p) => {
            postaviProjekat(dijalog.p.id, p);
            setPoruka(t(R.sacuvan));
            zatvori();
          }}
        />
      )}
      {dijalog?.tip === "obrisi" && (
        <Dijalog naslov={R.obrisiNaslov} zatvori={zatvori}>
          <p className="m-0 text-[15px]">
            <TF s={R.obrisiTekst} v={{ n: dijalog.p.naziv }} />
          </p>
          <div className="flex flex-wrap justify-end gap-3">
            <button type="button" className={btnSek} onClick={zatvori}>
              <T>Odustani</T>
            </button>
            <button
              type="button"
              className="inline-flex min-h-11 items-center bg-[#c0392b] px-5 text-[15px] font-bold text-white"
              onClick={() => {
                obrisiProjekat(dijalog.p.id);
                setPoruka(t(R.obrisan));
                zatvori();
              }}
            >
              <T>{R.obrisiNaslov}</T>
            </button>
          </div>
        </Dijalog>
      )}
    </div>
  );
}

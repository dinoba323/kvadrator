"use client";

import { useState } from "react";
import { Photo } from "@/components/Photo";
import { T, TF, TX } from "@/components/T";
import { dodajProjekat, obrisiProjekat, postaviProjekat, projektiFirme, type DemoProjekat, type PodaciProjekta } from "@/lib/auth/demo";
import type { Stanje } from "@/lib/auth/useNalog";
import { MARKET_INFO, zemlja } from "@/lib/i18n";
import type { StatusProjekta } from "@/lib/investitori";
import { rastavi } from "@/lib/korisnici";
import type { PhotoKey } from "@/lib/photos";
import { useTr, useTrziste } from "@/lib/useTrziste";
import { OPREMA_ZGRADE, SPECIFIKACIJE, type MarketingProjekta } from "@/lib/specifikacijeProjekta";
import { JediniceProjekta } from "./JediniceProjekta";
import { Dijalog, Kartica, Poruka, btnMalo, btnSek, selectCls } from "./ui";

type Korisnik = NonNullable<Stanje["korisnik"]>;

const FAZE: StatusProjekta[] = ["Dozvole", "Grubi radovi", "Završni radovi", "Useljivo", "Završen"];
/** Glavne slike za izbor (demo: fotografije i 3D prikazi sa sajta; prave slike stižu s pravom bazom). */
const SLIKE: PhotoKey[] = ["baner-zgrada", "novogradnja", "kartica-novogradnja", "stan-balkon", "stan-dnevni", "stan-trpezarija"];
/** Slike za galeriju projekta: glavne slike i enterijeri. */
const GALERIJA: PhotoKey[] = [...SLIKE, "stan-boravak", "stan-blagovaonica", "stan-police", "kupaonica2", "kuhinja", "spavaca"];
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
};

const BEZ_MARKETINGA: Required<MarketingProjekta> = { slogan: "", akcija: "", ured: "", telefon: "", email: "", web: "" };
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
  };
}

const TABOVI = [
  ["opste", "Opšti podaci"],
  ["vizualizacija", "Vizualizacija"],
  ["specifikacije", "Specifikacije"],
  ["marketing", "Marketing"],
] as const;
type TabProjekta = (typeof TABOVI)[number][0];

/** Natpis polja obrasca projekta. */
function Natpis({ htmlFor, children }: { htmlFor: string; children: string }) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-bold">
      <T>{children}</T>
    </label>
  );
}

/**
 * Obrazac za novi projekat i za izmjenu postojećeg (u prozoru iznad stranice), u četiri taba:
 * opšti podaci, vizualizacija (glavna slika, galerija, video), specifikacije zgrade i marketing.
 */
function ProjekatDijalog({ pocetak, zatvori, sacuvaj, jedinica = 0 }: { pocetak: Obrazac; zatvori: () => void; sacuvaj: (p: PodaciProjekta) => void; jedinica?: number }) {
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
  const novi = pocetak === PRAZAN;

  /** Greška u opštim podacima vraća na prvi tab, da se vidi polje koje fali. */
  const greskaOpste = (g: string) => {
    setTab("opste");
    setGreska(g);
  };

  const posalji = (e: React.FormEvent) => {
    e.preventDefault();
    if (!o.naziv.trim() || !o.lokacija.trim()) return greskaOpste("Upišite naziv i lokaciju projekta.");
    // kad projekat ima jedinice, broj stanova, prodano i "cijena od" računaju se iz njih (postaviProjekat)
    const racunato = jedinica > 0;
    if (!racunato && !Number(o.stanova)) return greskaOpste("Upišite broj stanova u projektu.");
    const zavrsen = o.status === "Završen";
    const prodano = Math.min(100, Math.max(0, Number(o.prodano) || 0));
    if (!racunato && !o.cijena && prodano < 100) return greskaOpste("Upišite najnižu cijenu stana u ponudi.");
    const marketing = Object.fromEntries(Object.entries(o.marketing).map(([k, v]) => [k, v.trim()]).filter(([, v]) => v));
    sacuvaj({
      naziv: o.naziv.trim(),
      lokacija: o.lokacija.trim(),
      status: o.status,
      rok: o.rok.trim() || (zavrsen ? "Završen" : "Rok useljenja nije upisan"),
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
    <Dijalog naslov={novi ? "Objavi novi projekat" : "Uredi projekat"} opis="Podaci koje kupci vide o projektu, složeni po temama." zatvori={zatvori}>
      <form onSubmit={posalji} className="flex flex-col gap-4" noValidate>
        <div role="tablist" aria-label={t("Podaci o projektu")} className="-mt-1 flex gap-1 overflow-x-auto border-b border-sky [scrollbar-width:none]">
          {TABOVI.map(([id, naziv]) => (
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
              {tekst("naziv", "Naziv projekta", "npr. Rezidencija Horizont")}
              {tekst("lokacija", "Lokacija", "npr. Grbavica, Novo Sarajevo")}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Natpis htmlFor="pr-status">Faza projekta</Natpis>
                  <select id="pr-status" className={selectCls} value={o.status} onChange={(e) => set("status", e.target.value as StatusProjekta)}>
                    {FAZE.map((f) => (
                      <option key={f} value={f}>
                        {t(f)}
                      </option>
                    ))}
                  </select>
                </div>
                {tekst("rok", "Rok useljenja", "npr. Useljenje XII/2027.")}
                {!jedinica && tekst("stanova", "Broj stanova", "", "number")}
                {tekst("spratova", "Broj spratova", "", "number")}
                {tekst("povrsine", "Površine stanova", "npr. 38–140 m²")}
                {!jedinica && (
                  <>
                    <div className="flex flex-col gap-1.5">
                      <Natpis htmlFor="pr-cijena">Cijena od</Natpis>
                      <div className="flex">
                        <input id="pr-cijena" inputMode="numeric" className={polje} value={hiljade(o.cijena)} onChange={(e) => set("cijena", samoBroj(e.target.value))} />
                        <span className="flex h-11 items-center border border-l-0 border-field bg-ice px-3 text-[15px]">{znak}</span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <label htmlFor="pr-prodano" className="text-sm font-bold">
                        <TF s="Prodano: {n}% stanova" v={{ n: Number(o.prodano) || 0 }} />
                      </label>
                      <input id="pr-prodano" type="range" min={0} max={100} step={1} className="accent-navy" value={o.prodano} onChange={(e) => set("prodano", e.target.value)} />
                    </div>
                  </>
                )}
              </div>
              {jedinica > 0 && (
                <Poruka tip="info" linija={false}>
                  <TF s="Broj stanova, udio prodanih i cijena od računaju se iz {n} jedinica projekta." v={{ n: jedinica }} />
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
                  {SLIKE.map((k, i) => (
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
                  <TF s="Galerija projekta ({n})" v={{ n: o.galerija.length }} />
                </legend>
                <span className="text-[13px] text-muted">
                  <T>Fotografije, 3D prikazi i tlocrti koji se prikazuju uz projekat, redom kojim su označeni.</T>
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {GALERIJA.map((k, i) => {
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
                <T>Specifikacije vrijede za sve jedinice projekta (grijanje, energetski razred, lift, garaža, oprema zgrade). Pojedinačna jedinica ih može promijeniti u svom obrascu.</T>
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {SPECIFIKACIJE.map((s) => (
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
                  <T>Oprema i zajednički sadržaji zgrade</T>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {OPREMA_ZGRADE.map((x) => {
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

          {tab === "marketing" && (
            <>
              <label className={`flex items-start gap-2.5 border p-3 text-[15px] ${o.izdvojen ? "border-[#c9a659] bg-[#fdf9ef]" : "border-sky"}`}>
                <input type="checkbox" className="mt-0.5 h-5 w-5 accent-navy" checked={o.izdvojen} disabled={o.status === "Završen"} onChange={(e) => set("izdvojen", e.target.checked)} />
                <span>
                  <b>
                    <T>Izdvoji projekat</T>
                  </b>
                  <span className="block text-[13px] text-muted">
                    <T>Prikazuje se preko većeg dijela stranice investitora, s glavnom fotografijom. Izdvojen može biti samo jedan projekat; ostali gube oznaku.</T>
                  </span>
                </span>
              </label>
              {marketingPolje("slogan", "Slogan projekta", "npr. Živite iznad grada")}
              {marketingPolje("akcija", "Posebna ponuda", "npr. Popust 5% za uplatu do kraja mjeseca")}
              <div className="grid gap-4 sm:grid-cols-2">
                {marketingPolje("ured", "Prodajni ured", "npr. Zmaja od Bosne 12, Sarajevo")}
                {marketingPolje("telefon", "Telefon prodaje", "", "tel")}
                {marketingPolje("email", "E-mail prodaje", "", "email")}
                {marketingPolje("web", "Web stranica projekta", "https://", "url")}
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
            <T>{novi ? "Objavi projekat" : "Sačuvaj izmjene"}</T>
          </button>
        </div>
      </form>
    </Dijalog>
  );
}

/** Red u listi projekata: slika, naziv, podaci, faza, prodano i radnje. */
function RedProjekta({ p, uredjuje, uredi, obrisi, otvori }: { p: DemoProjekat; uredjuje: boolean; uredi: () => void; obrisi: () => void; otvori: () => void }) {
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
          <TX>{p.lokacija}</TX> · <TF s="{n} stanova" v={{ n: p.stanova }} />
          {p.cijenaOd && (
            <>
              {" · "}
              <T>od</T> {p.cijenaOd}
            </>
          )}
        </span>
        <span className="text-[13px] text-muted"><TX>{p.rok}</TX></span>
      </span>
      {/* stalne širine na računaru, da faza, prodano i radnje budu poravnati u svim redovima */}
      <span className="md:w-[120px] md:text-right">
        <Oznaka boja={p.zavrsen ? "zelena" : "ice"}><TX>{p.status}</TX></Oznaka>
      </span>
      {p.zavrsen && p.prodano === 100 ? <span className="w-[150px] text-[13px] font-bold text-[#1e5e3a]"><T>Rasprodano</T></span> : <Prodano posto={p.prodano} />}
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
 * Alati → Projekti (firme iz novogradnje): objava novog projekta i lista aktuelnih projekata
 * (izdvajanje, izmjena, brisanje); završeni projekti su u zasebnoj listi ispod.
 */
export function ProjektiTab({ s, k }: { s: Stanje; k: Korisnik }) {
  const t = useTr();
  const [dijalog, setDijalog] = useState<{ tip: "novi" } | { tip: "uredi" | "obrisi"; p: DemoProjekat } | null>(null);
  const [poruka, setPoruka] = useState("");
  const [otvoren, setOtvoren] = useState<string | null>(null);
  if (!k.firmaId) return null;
  const firmaId = k.firmaId;
  const uredjuje = smijeUredjivatiProjekte(k);
  const svi = projektiFirme(s.baza, firmaId);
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
            <T>+ Objavi novi projekat</T>
          </button>
        ) : (
          <Poruka tip="info" linija={false}>Projekte objavljuju i uređuju vlasnik, administrator i administracija sadržaja firme.</Poruka>
        )}
        <span className="text-[14px] text-muted">
          <TF s="Aktuelni projekti: {a} · Završeni: {z}" v={{ a: aktuelni.length, z: zavrseni.length }} />
          {izdvojeni && (
            <>
              {" · "}
              <TF s="Izdvojen: {n}" v={{ n: izdvojeni.naziv }} />
            </>
          )}
        </span>
      </div>
      {poruka && <Poruka tip="uspjeh">{poruka}</Poruka>}

      <Kartica naslov="Aktuelni projekti">
        {aktuelni.length === 0 ? (
          <p className="m-0 text-muted"><T>Još nema aktuelnih projekata.</T></p>
        ) : (
          <ul className="m-0 list-none p-0">
            {aktuelni.map(red)}
          </ul>
        )}
      </Kartica>

      {zavrseni.length > 0 && (
        <details className="group border border-sky bg-white">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-5 text-[17px] font-bold text-navy md:px-7 [&::-webkit-details-marker]:hidden">
            <TF s="Završeni projekti ({n})" v={{ n: zavrseni.length }} />
            <span aria-hidden="true" className="transition-transform group-open:rotate-180">⌄</span>
          </summary>
          <ul className="m-0 list-none px-5 pb-3 md:px-7">
            {zavrseni.map(red)}
          </ul>
        </details>
      )}

      {dijalog?.tip === "novi" && (
        <ProjekatDijalog
          pocetak={PRAZAN}
          zatvori={zatvori}
          sacuvaj={(p) => {
            dodajProjekat(firmaId, k.id, p);
            setPoruka(t("Projekat je objavljen."));
            zatvori();
          }}
        />
      )}
      {dijalog?.tip === "uredi" && (
        <ProjekatDijalog
          pocetak={izProjekta(dijalog.p)}
          jedinica={dijalog.p.jedinice?.length ?? 0}
          zatvori={zatvori}
          sacuvaj={(p) => {
            postaviProjekat(dijalog.p.id, p);
            setPoruka(t("Izmjene projekta su sačuvane."));
            zatvori();
          }}
        />
      )}
      {dijalog?.tip === "obrisi" && (
        <Dijalog naslov="Obriši projekat" zatvori={zatvori}>
          <p className="m-0 text-[15px]">
            <TF s="Projekat „{n}” se briše iz projekata firme. Brisanje se ne može poništiti." v={{ n: dijalog.p.naziv }} />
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
                setPoruka(t("Projekat je obrisan."));
                zatvori();
              }}
            >
              <T>Obriši projekat</T>
            </button>
          </div>
        </Dijalog>
      )}
    </div>
  );
}

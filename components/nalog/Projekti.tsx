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
import { JediniceProjekta } from "./JediniceProjekta";
import { Dijalog, Kartica, Poruka, btnMalo, btnSek, selectCls } from "./ui";

type Korisnik = NonNullable<Stanje["korisnik"]>;

const FAZE: StatusProjekta[] = ["Dozvole", "Grubi radovi", "Završni radovi", "Useljivo", "Završen"];
/** Glavne slike za izbor (demo: fotografije i 3D prikazi sa sajta; prave slike stižu s pravom bazom). */
const SLIKE: PhotoKey[] = ["baner-zgrada", "novogradnja", "kartica-novogradnja", "stan-balkon", "stan-dnevni", "stan-trpezarija"];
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
};

const PRAZAN: Obrazac = { naziv: "", lokacija: "", status: "Dozvole", rok: "", stanova: "", povrsine: "", spratova: "", cijena: "", prodano: "0", opis: "", photo: "baner-zgrada", render: false, izdvojen: false };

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
  };
}

/** Obrazac za novi projekat i za izmjenu postojećeg (u prozoru iznad stranice). */
function ProjekatDijalog({ pocetak, zatvori, sacuvaj, jedinica = 0 }: { pocetak: Obrazac; zatvori: () => void; sacuvaj: (p: PodaciProjekta) => void; jedinica?: number }) {
  const t = useTr();
  const m = useTrziste();
  const znak = ZNAK[MARKET_INFO[zemlja(m)].valuta];
  const [o, setO] = useState(pocetak);
  const [greska, setGreska] = useState("");
  const set = <K extends keyof Obrazac>(k: K, v: Obrazac[K]) => {
    setO((x) => ({ ...x, [k]: v }));
    setGreska("");
  };
  const novi = pocetak === PRAZAN;

  const posalji = (e: React.FormEvent) => {
    e.preventDefault();
    if (!o.naziv.trim() || !o.lokacija.trim()) return setGreska("Upišite naziv i lokaciju projekta.");
    // kad projekat ima jedinice, broj stanova, prodano i "cijena od" računaju se iz njih (postaviProjekat)
    const racunato = jedinica > 0;
    if (!racunato && !Number(o.stanova)) return setGreska("Upišite broj stanova u projektu.");
    const zavrsen = o.status === "Završen";
    const prodano = Math.min(100, Math.max(0, Number(o.prodano) || 0));
    if (!racunato && !o.cijena && prodano < 100) return setGreska("Upišite najnižu cijenu stana u ponudi.");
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
    });
  };

  const tekst = (id: keyof Obrazac, label: string, placeholder = "", type = "text") => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={`pr-${id}`} className="text-sm font-bold">
        <T>{label}</T>
      </label>
      <input
        id={`pr-${id}`}
        type={type}
        inputMode={type === "number" ? "numeric" : undefined}
        className={polje}
        placeholder={placeholder ? t(placeholder) : undefined}
        value={o[id] as string}
        onChange={(e) => set(id, e.target.value as never)}
      />
    </div>
  );

  return (
    <Dijalog naslov={novi ? "Objavi novi projekat" : "Uredi projekat"} opis="Podaci koje kupci vide o projektu: faza, rok, stanovi, cijena i glavna slika." zatvori={zatvori}>
      <form onSubmit={posalji} className="flex flex-col gap-4" noValidate>
        {tekst("naziv", "Naziv projekta", "npr. Rezidencija Horizont")}
        {tekst("lokacija", "Lokacija", "npr. Grbavica, Novo Sarajevo")}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="pr-status" className="text-sm font-bold">
              <T>Faza projekta</T>
            </label>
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
            <label htmlFor="pr-cijena" className="text-sm font-bold">
              <T>Cijena od</T>
            </label>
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
          <label htmlFor="pr-opis" className="text-sm font-bold">
            <T>Kratak opis</T>
          </label>
          <textarea id="pr-opis" rows={3} className="w-full border border-field bg-white p-3 text-[15px] text-navy outline-none focus:border-navy" value={o.opis} onChange={(e) => set("opis", e.target.value)} />
        </div>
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
          <span className="text-[13px] text-muted"><T>Demo: bira se jedna od slika sa sajta; učitavanje vlastitih slika dolazi s pravom bazom.</T></span>
        </fieldset>
        <label className={`flex items-start gap-2.5 border p-3 text-[15px] ${o.izdvojen ? "border-[#c9a659] bg-[#fdf9ef]" : "border-sky"}`}>
          <input type="checkbox" className="mt-0.5 h-5 w-5 accent-navy" checked={o.izdvojen} disabled={o.status === "Završen"} onChange={(e) => set("izdvojen", e.target.checked)} />
          <span>
            <b><T>Izdvoji projekat</T></b>
            <span className="block text-[13px] text-muted">
              <T>Prikazuje se preko većeg dijela stranice investitora, s glavnom fotografijom. Izdvojen može biti samo jedan projekat; ostali gube oznaku.</T>
            </span>
          </span>
        </label>
        {greska && <Poruka linija={false}>{greska}</Poruka>}
        <div className="flex flex-wrap justify-end gap-3">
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

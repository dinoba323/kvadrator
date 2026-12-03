"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import {
  dodajPrimjerHistorije,
  promijeniCijenu,
  vratiOglas,
  zavrsiOglas,
  type DemoOglas,
  type Korisnik,
  type PromjenaCijene,
  type VrstaZavrsetka,
} from "@/lib/auth/demo";
import type { Stanje } from "@/lib/auth/useNalog";
import { rastavi, vidiHistoriju } from "@/lib/korisnici";
import { lokacijaOglasa } from "@/lib/lokacija";
import { Brava, DemoNapomena, Dijalog, Kartica, Poruka, btnMalo, btnSek, selectCls } from "./ui";

import { T, TX } from "@/components/T";
import { useTr } from "@/lib/useTrziste";
// ---------------------------------------------------------------------------------------------------------------
// Cijene i datumi

/** "298.000 KM" → 298000 KM; "750 KM/mj." → 750 KM, najam. */
export function rastaviCijenu(c: string) {
  const m = c.match(/^\s*([\d.\s]+(?:,\d+)?)\s*([^/\d]*)(\/.*)?$/);
  const iznos = m ? Number(m[1].replace(/[.\s]/g, "").replace(",", ".")) : NaN;
  return { iznos: Number.isFinite(iznos) ? iznos : 0, valuta: (m?.[2] ?? "").trim() || "KM", sufiks: m?.[3]?.trim() ?? "", najam: /\/(mj|noć)/.test(c) };
}
const fmtBroj = (n: number) => Math.round(n).toLocaleString("de-DE");
export const fmtCijena = (n: number, valuta: string, sufiks = "") => `${fmtBroj(n)} ${valuta}${sufiks}`;
export const fmtPct = (x: number) => `${x > 0 ? "+" : ""}${(x * 100).toFixed(1).replace(".", ",")} %`;
export const fmtDatum = (iso: string) => {
  const d = new Date(iso);
  return `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}.`;
};
const DAN = 86_400_000;

function hashBroj(s: string) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

/** Datum objave; stariji demo oglasi ga nemaju, pa se izvodi iz šifre oglasa (20 do 140 dana unazad). */
export function datumObjave(o: DemoOglas) {
  return o.objavljen ?? new Date(Date.now() - (20 + (hashBroj(o.id) % 120)) * DAN).toISOString();
}

/** Historija cijena: zapisana, ili (za starije demo oglase) samo cijena objave. */
export function historijaCijena(o: DemoOglas): PromjenaCijene[] {
  return o.historijaCijena?.length ? o.historijaCijena : [{ datum: datumObjave(o), cijena: o.cijena }];
}

export const jeNajam = (o: DemoOglas) => rastaviCijenu(o.cijena).najam;
export const nazivProdaje = (o: DemoOglas) => (jeNajam(o) ? "Iznajmljeno" : "Prodano");

// ---------------------------------------------------------------------------------------------------------------
// Šifrarnici (u pravoj verziji iz baze, da ih Kvadrator može dopunjavati)

const KUPCI = ["Fizičko lice (domaće)", "Fizičko lice (dijaspora)", "Strani državljanin", "Pravno lice (firma)", "Investitor"];
const ZAKUPCI = ["Fizičko lice (domaće)", "Fizičko lice (dijaspora)", "Strani državljanin", "Pravno lice (firma)", "Student", "Turista / kratki boravak"];
const PLACANJA = ["Gotovina / vlastita sredstva", "Kredit", "Kombinovano (vlastita sredstva i kredit)", "Zamjena nekretnina", "Ostalo"];
const TRAJANJA_NAJMA = ["Do 3 mjeseca", "3 do 12 mjeseci", "Godinu dana i više", "Kratkoročno (dani)"];
const IZVORI = ["Kvadrator", "Društvene mreže", "Preporuka", "Baza klijenata agencije", "Tabla na nekretnini", "Drugi portal", "Ostalo"];

export const RAZLOZI: Record<Exclude<VrstaZavrsetka, "prodano">, string[]> = {
  nije_aktuelan: [
    "Prodavac odustao od prodaje",
    "Prodano putem druge agencije",
    "Vlasnik prodao sam",
    "Iznajmljeno drugim putem",
    "Istekao ugovor o posredovanju",
    "Privremeno povučeno s tržišta",
    "Cijena nerealna, vlasnik ne prihvata korekciju",
    "Ostalo",
  ],
  obrisan: ["Pogrešan unos", "Duplikat oglasa", "Testni oglas", "Netačni podaci o nekretnini", "Zahtjev vlasnika nekretnine", "Kršenje pravila oglašavanja", "Ostalo"],
};

export const VRSTE: Record<VrstaZavrsetka, string> = { prodano: "Prodano / iznajmljeno", nije_aktuelan: "Nije aktuelan", obrisan: "Obrisan" };

const labelCls = "text-sm font-bold";
const fieldCls = "field px-3";

function Izbor({ id, label, name, opcije, defaultValue, required }: { id: string; label: string; name: string; opcije: string[]; defaultValue?: string; required?: boolean }) {
  const tj = useTr();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={labelCls}>
        <TX>{label}</TX>
      </label>
      <select id={id} name={name} className={`${selectCls} h-[52px]`} defaultValue={defaultValue ?? ""} required={required}>
        {!required && <option value="">{tj("Nije navedeno")}</option>}
        {required && (
          <option value="" disabled>
            <T>Odaberite…</T>
          </option>
        )}
        {opcije.map((o) => (
          <option key={o} value={o}>
            {tj(String(o))}
          </option>
        ))}
      </select>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Popup: Prodano / Iznajmljeno

export function ProdanoDijalog({ o, s, k, zatvori }: { o: DemoOglas; s: Stanje; k: Korisnik; zatvori: () => void }) {
  const tj = useTr();
  const c = rastaviCijenu(o.cijena);
  const objavljena = rastaviCijenu(historijaCijena(o)[0].cijena).iznos;
  const [iznos, setIznos] = useState(String(c.iznos || ""));
  const [javno, setJavno] = useState(false);
  const [greska, setGreska] = useState("");
  const najam = c.najam;
  const clanovi = k.firmaId ? s.baza.korisnici.filter((x) => x.firmaId === k.firmaId) : [];
  const realizovana = Number(iznos.replace(/[.\s]/g, "").replace(",", "."));
  const razlika = objavljena && realizovana ? (realizovana - objavljena) / objavljena : 0;
  const danas = new Date().toISOString().slice(0, 10);

  function sacuvaj(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (!(realizovana > 0)) return setGreska("Upišite realizovanu cijenu.");
    const datum = String(f.get("datum"));
    if (datum > danas) return setGreska("Datum ne može biti u budućnosti.");
    const prov = Number(String(f.get("provizija") || "").replace(/[.\s]/g, "").replace(",", "."));
    zavrsiOglas(o.id, {
      vrsta: "prodano",
      datum: new Date(`${datum}T12:00:00`).toISOString(),
      korisnikId: k.id,
      realizovanaCijena: realizovana,
      valuta: c.valuta,
      kupac: String(f.get("kupac") || "") || undefined,
      placanje: String(f.get("placanje") || "") || undefined,
      izvorKupca: String(f.get("izvor") || "") || undefined,
      agentId: String(f.get("agent") || "") || null,
      provizija: prov > 0 ? prov : null,
      napomena: String(f.get("napomena") || "").trim() || undefined,
      javno,
    });
    zatvori();
  }

  return (
    <Dijalog naslov={najam ? "Oglas je iznajmljen" : "Oglas je prodan"} opis={`${o.naslov} · ${o.mjesto}`} zatvori={zatvori}>
      <form className="flex flex-col gap-4" onSubmit={sacuvaj}>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="pr-cijena" className={labelCls}>
              <TX>{najam ? "Ugovorena cijena najma" : "Realizovana cijena"} ({c.valuta}</TX>
              {c.sufiks})
            </label>
            <input id="pr-cijena" inputMode="decimal" className={fieldCls} value={iznos} onChange={(e) => setIznos(e.target.value)} required />
            <span className="text-[13px] text-muted">
              <T>Objavljeno:</T> {fmtCijena(objavljena, c.valuta, c.sufiks)}
              {realizovana > 0 && objavljena > 0 && (
                <>
                  {" "}
                  · razlika <strong className={razlika < 0 ? "text-[#8e2a1f]" : "text-[#1e5e3a]"}>{fmtPct(razlika)}</strong>
                </>
              )}
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="pr-datum" className={labelCls}>
              <TX>{najam ? "Datum ugovora" : "Datum prodaje"}</TX>
            </label>
            <input id="pr-datum" name="datum" type="date" className={fieldCls} defaultValue={danas} max={danas} required />
          </div>
          <Izbor id="pr-kupac" name="kupac" label={najam ? "Zakupac" : "Tip kupca"} opcije={najam ? ZAKUPCI : KUPCI} required defaultValue="" />
          {najam ? (
            <Izbor id="pr-placanje" name="placanje" label="Trajanje najma" opcije={TRAJANJA_NAJMA} />
          ) : (
            <Izbor id="pr-placanje" name="placanje" label="Način plaćanja" opcije={PLACANJA} />
          )}
          <Izbor id="pr-izvor" name="izvor" label={najam ? "Kako je zakupac pronašao oglas" : "Kako je kupac pronašao oglas"} opcije={IZVORI} />
          {clanovi.length > 1 ? (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="pr-agent" className={labelCls}>
                <T>Posao zaključio</T>
              </label>
              <select id="pr-agent" name="agent" className={`${selectCls} h-[52px]`} defaultValue={o.korisnikId}>
                {clanovi.map((x) => (
                  <option key={x.id} value={x.id}>
                    {tj(String(x.ime))}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <input type="hidden" name="agent" value={o.korisnikId} />
          )}
          {rastavi(k.sifra) && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="pr-provizija" className={labelCls}>
                Provizija agencije ({c.valuta}, nije obavezno)
              </label>
              <input id="pr-provizija" name="provizija" inputMode="decimal" className={fieldCls} />
            </div>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="pr-napomena" className={labelCls}>
            <T>Napomena (nije obavezno)</T>
          </label>
          <textarea id="pr-napomena" name="napomena" rows={3} className="field h-auto resize-y px-3 py-2.5 text-[15px]" maxLength={500} />
        </div>
        <fieldset className="m-0 flex flex-col gap-2 border border-sky p-3 md:p-4">
          <legend className={`${labelCls} px-1`}><T>Šta s oglasom na sajtu?</T></legend>
          {(
            [
              [true, `Ostavi javno dostupan s oznakom „${najam ? "Iznajmljeno" : "Prodano"}”`, "Oznaka stoji u naslovu i preko svih fotografija; fotografije ostaju nepromijenjene. Dobro za ugled agencije i nove upite."],
              [false, "Sakrij oglas sa sajta", "Javni link prestaje raditi; oglas vidite samo vi, u Historijskim podacima."],
            ] as const
          ).map(([v, naslov, opis]) => (
            <label key={String(v)} className={`flex cursor-pointer items-start gap-3 border px-3 py-2.5 ${javno === v ? "border-navy bg-ice" : "border-line-soft bg-white"}`}>
              <input type="radio" name="javno" className="mt-1 h-4 w-4 accent-[#003366]" checked={javno === v} onChange={() => setJavno(v)} />
              <span>
                <span className="block text-[15px] font-bold text-navy"><TX>{naslov}</TX></span>
                <span className="block text-[13px] text-muted"><TX>{opis}</TX></span>
              </span>
            </label>
          ))}
        </fieldset>
        {greska && <Poruka><TX>{greska}</TX></Poruka>}
        <p className="m-0 text-[13px] text-muted"><T>Oglas prelazi u Historijske podatke, a podaci o cijeni ulaze u historijsku statistiku firme.</T></p>
        <div className="flex flex-wrap gap-2">
          <button type="submit" className="btn-primary h-[52px] px-8 text-base">
            <T>Sačuvaj</T>
          </button>
          <button type="button" className={btnSek} onClick={zatvori}>
            <T>Odustani</T>
          </button>
        </div>
      </form>
    </Dijalog>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Popup: Obriši (Nije aktuelan ili Obrisati)

export function ObrisiDijalog({ o, k, zatvori }: { o: DemoOglas; k: Korisnik; zatvori: () => void }) {
  const [vrsta, setVrsta] = useState<"nije_aktuelan" | "obrisan">("nije_aktuelan");
  const [razlog, setRazlog] = useState("");
  const [greska, setGreska] = useState("");
  const razlozi = RAZLOZI[vrsta];

  return (
    <Dijalog naslov="Ukloni oglas" opis={`${o.naslov} · ${o.mjesto}`} zatvori={zatvori}>
      <form
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          const napomena = String(new FormData(e.currentTarget).get("napomena") || "").trim();
          if (!razlog) return setGreska("Odaberite razlog.");
          if (razlog === "Ostalo" && !napomena) return setGreska("Za razlog „Ostalo” upišite kratko objašnjenje.");
          zavrsiOglas(o.id, { vrsta, korisnikId: k.id, razlog, napomena: napomena || undefined });
          zatvori();
        }}
      >
        <fieldset className="m-0 grid gap-2.5 border-0 p-0 sm:grid-cols-2">
          <legend className="mb-2.5 p-0 text-sm font-bold"><T>Šta se desilo s oglasom?</T></legend>
          {(
            [
              ["nije_aktuelan", "Nije aktuelan", "Nekretnina više nije u ponudi. Oglas ostaje u Historijskim podacima i može se vratiti."],
              ["obrisan", "Obrisati", "Oglas je greška ili ne treba postojati. Uklanja se iz liste, a ostaje samo zapis za statistiku."],
            ] as const
          ).map(([v, n, opis]) => (
            <label key={v} className={`flex cursor-pointer gap-3 border p-3.5 ${vrsta === v ? "border-navy bg-ice" : "border-sky bg-white"}`}>
              <input
                type="radio"
                name="vrsta"
                value={v}
                checked={vrsta === v}
                onChange={() => {
                  setVrsta(v);
                  setRazlog("");
                  setGreska("");
                }}
                className="mt-1 h-4 w-4 shrink-0 accent-navy"
              />
              <span>
                <span className="block text-[15px] font-bold text-navy"><TX>{n}</TX></span>
                <span className="block text-[13px] text-muted"><TX>{opis}</TX></span>
              </span>
            </label>
          ))}
        </fieldset>
        <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
          <legend className="mb-2 p-0 text-sm font-bold"><T>Razlog</T></legend>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {razlozi.map((r) => (
              <label key={r} className="flex cursor-pointer items-center gap-2.5 py-1 text-[15px]">
                <input type="radio" name="razlog" value={r} checked={razlog === r} onChange={() => setRazlog(r)} className="h-4 w-4 shrink-0 accent-navy" />
                <TX>{r}</TX>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="ob-napomena" className={labelCls}>
            <T>Napomena</T> {razlog === "Ostalo" ? "" : "(nije obavezno)"}
          </label>
          <textarea id="ob-napomena" name="napomena" rows={3} className="field h-auto resize-y px-3 py-2.5 text-[15px]" maxLength={500} />
        </div>
        {greska && <Poruka><TX>{greska}</TX></Poruka>}
        <div className="flex flex-wrap gap-2">
          <button type="submit" className="btn-primary h-[52px] px-8 text-base">
            <TX>{vrsta === "obrisan" ? "Obriši oglas" : "Označi kao neaktuelan"}</TX>
          </button>
          <button type="button" className={btnSek} onClick={zatvori}>
            <T>Odustani</T>
          </button>
        </div>
      </form>
    </Dijalog>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Popup: promjena cijene (zapisuje se u historiju cijena)

export function CijenaDijalog({ o, k, zatvori }: { o: DemoOglas; k: Korisnik; zatvori: () => void }) {
  const c = rastaviCijenu(o.cijena);
  const [iznos, setIznos] = useState(String(c.iznos || ""));
  const [greska, setGreska] = useState("");
  const h = historijaCijena(o);
  const novi = Number(iznos.replace(/[.\s]/g, "").replace(",", "."));
  const razlika = c.iznos && novi ? (novi - c.iznos) / c.iznos : 0;
  return (
    <Dijalog naslov="Promjena cijene" opis={`${o.naslov} · ${o.mjesto}`} zatvori={zatvori}>
      <form
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (!(novi > 0)) return setGreska("Upišite novu cijenu.");
          // velika promjena je najčešće greška u kucanju (npr. nula viška)
          if (Math.abs(razlika) > 0.5 && !confirm(`Cijena se mijenja za ${fmtPct(razlika)}. Da li je to tačno?`)) return;
          promijeniCijenu(o.id, fmtCijena(novi, c.valuta, c.sufiks), k.id);
          zatvori();
        }}
      >
        <div className="flex flex-col gap-1.5">
          <label htmlFor="pc-cijena" className={labelCls}>
            Nova cijena ({c.valuta}
            {c.sufiks})
          </label>
          <input id="pc-cijena" inputMode="decimal" className={fieldCls} value={iznos} onChange={(e) => setIznos(e.target.value)} required autoFocus />
          <span className="text-[13px] text-muted">
            <T>Trenutno:</T> {o.cijena}
            {novi > 0 && novi !== c.iznos && (
              <>
                {" "}
                · promjena <strong><TX>{fmtPct(razlika)}</TX></strong>
              </>
            )}
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className={labelCls}><T>Dosadašnje cijene</T></span>
          <ol className="m-0 flex list-none flex-col gap-1 p-0 text-[14px]">
            {h.map((x, i) => (
              <li key={i} className="flex justify-between gap-3 border-b border-line-soft pb-1">
                <span><TX>{x.cijena}</TX></span>
                <span className="text-muted">
                  {i === 0 ? "objava" : "promjena"} · {fmtDatum(x.datum)}
                </span>
              </li>
            ))}
          </ol>
        </div>
        {greska && <Poruka><TX>{greska}</TX></Poruka>}
        <div className="flex flex-wrap gap-2">
          <button type="submit" className="btn-primary h-[52px] px-8 text-base">
            <T>Sačuvaj cijenu</T>
          </button>
          <button type="button" className={btnSek} onClick={zatvori}>
            <T>Odustani</T>
          </button>
        </div>
      </form>
    </Dijalog>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Meni Historijski podaci: spisak i historijska statistika

type Red = {
  o: DemoOglas;
  objavljena: number;
  zadnja: number;
  realizovana: number | null;
  valuta: string;
  sufiks: string;
  promjena: number;
  dana: number;
  najam: boolean;
};

function red(o: DemoOglas): Red {
  const h = historijaCijena(o);
  const p = rastaviCijenu(h[0].cijena);
  const z = rastaviCijenu(o.cijena);
  return {
    o,
    objavljena: p.iznos,
    zadnja: z.iznos,
    realizovana: o.zavrsen?.realizovanaCijena ?? null,
    valuta: z.valuta,
    sufiks: z.sufiks,
    promjena: h.length - 1,
    dana: Math.max(0, Math.round((new Date(o.zavrsen!.datum).getTime() - new Date(datumObjave(o)).getTime()) / DAN)),
    najam: z.najam,
  };
}

const prosjek = (a: number[]) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);

function prebroj(vrijednosti: (string | undefined)[]) {
  const m = new Map<string, number>();
  for (const v of vrijednosti) m.set(v || "Nije navedeno", (m.get(v || "Nije navedeno") ?? 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}

// ---- grafici (CSS, bez biblioteka) -----------------------------------------------------------------------------

/** Vodoravne trake; po defaultu broj i udio, ili vlastiti prikaz vrijednosti. */
function Trake({ stavke, prazno = "Još nema podataka.", fmt }: { stavke: [string, number][]; prazno?: string; fmt?: (v: number) => string }) {
  const uk = stavke.reduce((a, [, v]) => a + v, 0);
  const max = Math.max(1, ...stavke.map(([, v]) => v));
  if (!uk) return <p className="m-0 text-[14px] text-muted"><TX>{prazno}</TX></p>;
  return (
    <ul className="m-0 flex list-none flex-col gap-3 p-0">
      {stavke.map(([n, v]) => (
        <li key={n} className="flex flex-col gap-1">
          <span className="flex justify-between gap-3 text-[14px]">
            <span><TX>{n}</TX></span>
            <span className="whitespace-nowrap tabular-nums text-muted">{fmt ? fmt(v) : `${v} · ${Math.round((v / uk) * 100)} %`}</span>
          </span>
          <span className="block h-2 bg-ice">
            <span className="block h-full bg-blue" style={{ width: `${(v / max) * 100}%` }} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Odstupanja oko nule (npr. razlika cijene): lijevo crveno za manje, desno zeleno za više. */
function Odstupanja({ stavke, prazno = "Još nema podataka." }: { stavke: [string, number][]; prazno?: string }) {
  if (!stavke.length) return <p className="m-0 text-[14px] text-muted"><TX>{prazno}</TX></p>;
  const max = Math.max(0.01, ...stavke.map(([, v]) => Math.abs(v)));
  return (
    <ul className="m-0 flex list-none flex-col gap-2 p-0">
      {stavke.map(([n, v], i) => (
        <li key={`${n}-${i}`} className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)_64px] items-center gap-3 text-[14px]">
          <span className="truncate" title={n}>
            <TX>{n}</TX>
          </span>
          <span className="relative flex h-3 bg-ice" aria-hidden="true">
            <span className="absolute inset-y-[-3px] left-1/2 w-px bg-field" />
            {v < 0 ? (
              <span className="absolute inset-y-0 bg-[#c0392b]" style={{ right: "50%", width: `${(Math.abs(v) / max) * 50}%` }} />
            ) : (
              <span className="absolute inset-y-0 bg-[#2e8b57]" style={{ left: "50%", width: `${(v / max) * 50}%` }} />
            )}
          </span>
          <span className={`text-right tabular-nums ${v < 0 ? "text-[#8e2a1f]" : "text-[#1e5e3a]"}`}>{fmtPct(v)}</span>
        </li>
      ))}
    </ul>
  );
}

const BOJE = ["bg-navy", "bg-blue", "bg-[#c9a659]", "bg-[#c0392b]"];

/** Uspravni stupci po mjesecima, složeni po seriji (npr. prodano / nije aktuelan / obrisan). */
function Stupci({ mjeseci, serije, opis }: { mjeseci: { kljuc: string; oznaka: string; v: number[] }[]; serije: string[]; opis: string }) {
  const max = Math.max(1, ...mjeseci.map((m) => m.v.reduce((a, b) => a + b, 0)));
  return (
    <div className="flex flex-col gap-3">
      <div className="flex h-[190px] items-end gap-1.5 md:gap-2" role="img" aria-label={opis}>
        {mjeseci.map((m) => {
          const uk = m.v.reduce((a, b) => a + b, 0);
          return (
            <div key={m.kljuc} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1" title={`${m.oznaka}: ${serije.map((s, i) => `${s} ${m.v[i]}`).join(", ")}`}>
              <span className="text-[11px] tabular-nums text-muted">{uk || ""}</span>
              <span className="flex w-full max-w-[40px] flex-col-reverse" style={{ height: `${(uk / max) * 150}px` }}>
                {m.v.map((v, i) => (
                  <span key={i} className={`block w-full ${BOJE[i]}`} style={{ height: uk ? `${(v / uk) * 100}%` : 0 }} />
                ))}
              </span>
              <span className="text-[11px] text-muted"><TX>{m.oznaka}</TX></span>
            </div>
          );
        })}
      </div>
      {serije.length > 1 && (
        <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-[13px] text-muted">
          {serije.map((s, i) => (
            <li key={s} className="flex items-center gap-1.5">
              <span className={`block h-3 w-3 ${BOJE[i]}`} aria-hidden="true" />
              <TX>{s}</TX>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Uspravni stupci oko nule po mjesecima (npr. prosječna razlika cijene); mjesec bez podataka ostaje prazan. */
function StupciOdstupanja({ mjeseci, opis }: { mjeseci: { kljuc: string; oznaka: string; v: number | null }[]; opis: string }) {
  const max = Math.max(0.01, ...mjeseci.map((m) => Math.abs(m.v ?? 0)));
  return (
    <div className="flex h-[200px] items-stretch gap-1.5 md:gap-2" role="img" aria-label={opis}>
      {mjeseci.map((m) => (
        <div key={m.kljuc} className="flex min-w-0 flex-1 flex-col items-center gap-1" title={`${m.oznaka}: ${m.v === null ? "nema prodaja" : fmtPct(m.v)}`}>
          <div className="relative w-full max-w-[40px] flex-1">
            <span className="absolute inset-x-[-4px] top-1/2 h-px bg-field" />
            {m.v !== null &&
              (m.v < 0 ? (
                <span className="absolute inset-x-0 top-1/2 bg-[#c0392b]" style={{ height: `${(Math.abs(m.v) / max) * 50}%` }} />
              ) : (
                <span className="absolute inset-x-0 bottom-1/2 bg-[#2e8b57]" style={{ height: `${(m.v / max) * 50}%` }} />
              ))}
          </div>
          <span className="text-[10px] tabular-nums text-muted">{m.v === null ? "–" : fmtPct(m.v).replace(" %", "")}</span>
          <span className="text-[11px] text-muted"><TX>{m.oznaka}</TX></span>
        </div>
      ))}
    </div>
  );
}

const MJ = ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "avg", "sep", "okt", "nov", "dec"];

/**
 * Mjeseci za grafik: tekuća godina od januara, zadnjih 12 mjeseci, ili (sve vrijeme) od prvog završenog
 * oglasa, najmanje 12 i najviše 24 mjeseca. Godina se piše uz prvi mjesec i uz januar.
 */
function mjeseciPerioda(p: Period, lista: DemoOglas[]) {
  const d = new Date();
  let n = p === "godina" ? d.getMonth() + 1 : 12;
  if (p === "sve" && lista.length) {
    const prvi = new Date(lista.reduce((a, o) => (o.zavrsen!.datum < a ? o.zavrsen!.datum : a), lista[0].zavrsen!.datum));
    n = Math.min(24, Math.max(12, (d.getFullYear() - prvi.getFullYear()) * 12 + d.getMonth() - prvi.getMonth() + 1));
  }
  return Array.from({ length: n }, (_, i) => {
    const m = new Date(d.getFullYear(), d.getMonth() - (n - 1 - i), 1);
    const god = i === 0 || m.getMonth() === 0 ? ` ${String(m.getFullYear()).slice(2)}` : "";
    return { kljuc: `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, "0")}`, oznaka: MJ[m.getMonth()] + god };
  });
}

function Stat({ naslov, vrijednost, mali }: { naslov: string; vrijednost: string; mali?: string }) {
  return (
    <div className="flex flex-col gap-0.5 border border-sky bg-ice px-4 py-3.5">
      <span className="text-[13px] text-muted"><TX>{naslov}</TX></span>
      <span className="h-display text-[18px] leading-tight"><TX>{vrijednost}</TX></span>
      {mali && <span className="text-[12px] text-muted"><TX>{mali}</TX></span>}
    </div>
  );
}

const thS = "border-b border-sky px-3 py-2.5 text-[13px] font-bold uppercase tracking-wide text-muted";
const tdS = "border-b border-line-soft px-3 py-2.5 align-top text-[14px]";

export function Znacka({ v, najam }: { v: VrstaZavrsetka; najam: boolean }) {
  const cls = v === "prodano" ? "bg-[#eef8f2] text-[#1e5e3a]" : v === "obrisan" ? "bg-[#fdf0ee] text-[#8e2a1f]" : "bg-line-soft text-muted";
  return <span className={`inline-block whitespace-nowrap px-2 py-0.5 text-[12px] font-bold ${cls}`}><TX>{v === "prodano" ? (najam ? "Iznajmljeno" : "Prodano") : VRSTE[v]}</TX></span>;
}

/** Oglas je "moj" ako sam ga objavio, zatvorio ili zaključio posao. */
const mojZavrseni = (o: DemoOglas, k: Korisnik) => o.korisnikId === k.id || o.zavrsen?.korisnikId === k.id || o.zavrsen?.agentId === k.id;

/**
 * Završeni oglasi: cijele firme (firme s timom) ili korisnika. `samoMoji`: samo oglasi koje je član tima
 * objavio, zatvorio ili zaključio (član bez dozvole vlasnika vidi samo njih).
 */
export function zavrseniOglasi(s: Stanje, k: Korisnik, samoMoji = false) {
  const svi = k.firmaId && rastavi(k.sifra) ? s.baza.oglasi.filter((o) => o.firmaId === k.firmaId) : s.baza.oglasi.filter((o) => o.korisnikId === k.id);
  return svi.filter((o) => o.zavrsen && (!samoMoji || mojZavrseni(o, k))).sort((a, b) => b.zavrsen!.datum.localeCompare(a.zavrsen!.datum));
}

type Filter = "svi" | VrstaZavrsetka;
type Period = "sve" | "12" | "godina";
type Pod = "cijene" | "oglasi" | "tim" | "lokacije";

/** Početak perioda kao ISO datum (prazno = sve vrijeme). */
function pocetakPerioda(p: Period) {
  if (p === "12") return new Date(Date.now() - 365 * DAN).toISOString();
  if (p === "godina") return `${new Date().getFullYear()}-01-01`;
  return "";
}

const razlikaReda = (r: Red) => (r.realizovana && r.objavljena ? (r.realizovana - r.objavljena) / r.objavljena : null);
export const grad = (o: DemoOglas) => o.mjesto.split(",")[0].trim();
/** Regija (kanton / regija / županija) iz tabele lokacija; država se prepoznaje po tome gdje se mjesto nalazi. */
export const regijaOglasa = (o: DemoOglas) => {
  for (const m of ["ba", "hr", "rs", "me"] as const) {
    const r = lokacijaOglasa(m, o.mjesto).regija;
    if (r) return r;
  }
  return "";
};
const fmtDana = (n: number) => `${Math.round(n)} dana`;

function vrijednostiPoValuti(redovi: Red[]) {
  const m = new Map<string, number>();
  for (const r of redovi) if (r.realizovana && !r.najam) m.set(r.valuta, (m.get(r.valuta) ?? 0) + r.realizovana);
  return m.size ? [...m].map(([v, n]) => fmtCijena(n, v)).join(" + ") : "—";
}

// ---------------------------------------------------------------------------------------------------------------

/** Meni Historijski podaci: podmeni Cijene, Oglasi, Tim i Lokacije; odabrani period važi za sve. */
export function HistorijskiPodaci({ s, k, uredjuje }: { s: Stanje; k: Korisnik; uredjuje: boolean }) {
  const tj = useTr();
  // historija cijele firme: vlasnik i članovi kojima je vlasnik to dozvolio; svoje završene oglase vidi svaki član
  const firmaDozvoljena = vidiHistoriju(k);
  const clanTima = !!rastavi(k.sifra);
  const [obim, setObim] = useState<"firma" | "moji">("firma");
  const samoMoji = clanTima && (!firmaDozvoljena || obim === "moji");
  const tim = clanTima && !samoMoji;
  const podmeni = (
    [
      ["cijene", "Cijene"],
      ["oglasi", "Oglasi"],
      ["tim", "Tim"],
      ["lokacije", "Lokacije"],
    ] as [Pod, string][]
  ).filter(([p]) => p !== "tim" || tim);
  const [izabran, setPod] = useState<Pod | null>(null);
  const pod = izabran === "tim" && !tim ? "cijene" : (izabran ?? "cijene");
  const [period, setPeriod] = useState<Period>("sve");
  const [lokacija, setLokacija] = useState("");
  const sviZavrseni = zavrseniOglasi(s, k, samoMoji);
  const od = pocetakPerioda(period);
  const regije = [...new Set(sviZavrseni.map((o) => regijaOglasa(o)).filter(Boolean))].sort((a, b) => a.localeCompare(b, "bs"));
  const gradovi = [...new Set(sviZavrseni.map(grad))].sort((a, b) => a.localeCompare(b, "bs"));
  const naLokaciji = (o: DemoOglas) => !lokacija || (lokacija.startsWith("r:") ? regijaOglasa(o) === lokacija.slice(2) : grad(o) === lokacija.slice(2));
  const lista = sviZavrseni.filter((o) => o.zavrsen!.datum >= od && naLokaciji(o));
  const filteri = (
    <div className="flex flex-wrap items-end gap-3 border border-sky bg-white px-4 py-3 md:px-5">
      {clanTima && firmaDozvoljena && (
        <div className="flex min-w-[180px] flex-col gap-1.5">
          <label htmlFor="hp-obim" className="text-sm font-bold">
            <T>Prikaz</T>
          </label>
          <select id="hp-obim" className={selectCls} value={obim} onChange={(e) => setObim(e.target.value as "firma" | "moji")}>
            <option value="firma">{tj("Cijela firma")}</option>
            <option value="moji">{tj("Samo moji oglasi")}</option>
          </select>
        </div>
      )}
      <div className="flex min-w-[220px] flex-1 flex-col gap-1.5 sm:max-w-[360px]">
        <label htmlFor="hp-lokacija" className="text-sm font-bold">
          <T>Lokacija</T>
        </label>
        <select id="hp-lokacija" className={selectCls} value={lokacija} onChange={(e) => setLokacija(e.target.value)}>
          <option value="">{tj("Sve lokacije")}</option>
          {regije.length > 0 && (
            <optgroup label="Regije">
              {regije.map((r) => (
                <option key={r} value={`r:${r}`}>
                  {tj(String(r))}
                </option>
              ))}
            </optgroup>
          )}
          <optgroup label="Gradovi i općine">
            {gradovi.map((g) => (
              <option key={g} value={`g:${g}`}>
                {tj(String(g))}
              </option>
            ))}
          </optgroup>
        </select>
      </div>
      <div className="flex min-w-[180px] flex-col gap-1.5">
        <label htmlFor="hp-period" className="text-sm font-bold">
          <T>Period</T>
        </label>
        <select id="hp-period" className={selectCls} value={period} onChange={(e) => setPeriod(e.target.value as Period)}>
          <option value="sve">{tj("Sve vrijeme")}</option>
          <option value="12">{tj("Zadnjih 12 mjeseci")}</option>
          <option value="godina">{tj("Ova godina")}</option>
        </select>
      </div>
      {(lokacija || period !== "sve") && (
        <button
          type="button"
          className={btnMalo}
          onClick={() => {
            setLokacija("");
            setPeriod("sve");
          }}
        >
          <T>Poništi filtere</T>
        </button>
      )}
      <span className="ml-auto self-center text-[13px] text-muted">
        {lista.length} od {sviZavrseni.length} {samoMoji ? "mojih " : ""}završenih oglasa
      </span>
    </div>
  );
  const imaPrimjer = s.baza.oglasi.some((o) => o.id.startsWith("o-h") && (o.firmaId ? o.firmaId === k.firmaId : o.korisnikId === k.id));
  const primjer = () => dodajPrimjerHistorije(primjerHistorije(s, k));
  const m = { s, k, lista, period, filteri };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav aria-label={tj("Historijski podaci")} className="flex flex-wrap gap-1 border border-sky bg-ice p-1">
          {podmeni.map(([p, n]) => (
            <button
              key={p}
              type="button"
              aria-current={pod === p ? "page" : undefined}
              onClick={() => setPod(p)}
              className={`flex min-h-10 cursor-pointer items-center gap-1.5 border px-4 text-[15px] ${pod === p ? "border-navy bg-navy font-bold text-white" : "border-transparent bg-transparent text-navy hover:border-sky hover:bg-white"}`}
            >
              <TX>{n}</TX>
            </button>
          ))}
        </nav>
      </div>

      {clanTima && !firmaDozvoljena && (
        <p className="m-0 flex items-center gap-2 border border-[#e8dcc0] bg-[#fdf9ef] px-4 py-3 text-[14px] text-ink">
          <Brava /> Vidite historiju oglasa koje ste vi objavili, zatvorili ili prodali. Historiju cijele firme i rezultate tima vidite kad vam vlasnik to dozvoli (Alati → Tim).
        </p>
      )}

      {sviZavrseni.length === 0 ? (
        <Kartica naslov="Još nema historijskih podataka">
          <p className="m-0 text-[15px] text-muted"><T>Podaci se pune kad oglase označite kao prodane, neaktuelne ili obrisane (dugmad Prodano i Obriši u dijelu Oglasi).</T></p>
          {firmaDozvoljena && !samoMoji && (
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" className={btnSek} onClick={primjer}>
                <T>Učitaj primjer historije</T>
              </button>
              <span className="text-[13px] text-muted"><T>Demo: dodaje 16 završenih oglasa iz proteklih mjeseci.</T></span>
            </div>
          )}
        </Kartica>
      ) : pod === "cijene" ? (
        <PodCijene {...m} />
      ) : pod === "tim" ? (
        <PodTim {...m} />
      ) : pod === "lokacije" ? (
        <PodLokacije {...m} />
      ) : (
        <PodOglasi {...m} uredjuje={uredjuje} historija />
      )}

      {firmaDozvoljena && sviZavrseni.length > 0 && (
        <DemoNapomena>
          <T>Demo: historija se čuva u ovom pregledniku. U pravoj verziji je u bazi i ostaje i kad oglas ili član tima više ne postoje.</T>
          {!imaPrimjer && (
            <>
              {" "}
              <button type="button" className="cursor-pointer border-0 bg-transparent p-0 font-bold text-navy underline" onClick={primjer}>
                <T>Učitaj primjer historije</T>
              </button>{" "}
              (16 završenih oglasa iz proteklih mjeseci).
            </>
          )}
        </DemoNapomena>
      )}
    </div>
  );
}

type PodProps = { s: Stanje; k: Korisnik; lista: DemoOglas[]; period: Period; filteri: ReactNode };

// ---- Cijene ----------------------------------------------------------------------------------------------------

function PodCijene({ s, k, lista, period, filteri }: PodProps) {
  const imena = new Map(s.baza.korisnici.map((x) => [x.id, x.ime]));
  const tim = !!rastavi(k.sifra);
  const prodani = lista.filter((o) => o.zavrsen!.vrsta === "prodano").map(red);
  const sCijenom = prodani.filter((r) => razlikaReda(r) !== null);
  const razlike = sCijenom.map((r) => razlikaReda(r)!);
  const snizeni = prodani.filter((r) => r.zadnja < r.objavljena);
  const pregovor = sCijenom.filter((r) => r.zadnja).map((r) => (r.realizovana! - r.zadnja) / r.zadnja);
  const punaCijena = razlike.filter((x) => x >= 0).length;

  const mjeseci = mjeseciPerioda(period, lista).map(({ kljuc, oznaka }) => {
    const u = sCijenom.filter((r) => r.o.zavrsen!.datum.startsWith(kljuc)).map((r) => razlikaReda(r)!);
    return { kljuc, oznaka, v: u.length ? prosjek(u) : null };
  });
  const raspon: [string, number][] = [
    ["Po objavljenoj cijeni ili više", razlike.filter((x) => x >= 0).length],
    ["Do 3 % ispod", razlike.filter((x) => x < 0 && x >= -0.03).length],
    ["3 do 6 % ispod", razlike.filter((x) => x < -0.03 && x >= -0.06).length],
    ["6 do 10 % ispod", razlike.filter((x) => x < -0.06 && x >= -0.1).length],
    ["Više od 10 % ispod", razlike.filter((x) => x < -0.1).length],
  ];
  const poKategoriji = [...new Set(sCijenom.map((r) => r.o.kategorija ?? "Ostalo"))]
    .map((kat) => [kat, prosjek(sCijenom.filter((r) => (r.o.kategorija ?? "Ostalo") === kat).map((r) => razlikaReda(r)!))] as [string, number])
    .sort((a, b) => a[1] - b[1]);

  if (!prodani.length)
    return (
      <>
        <TX>{filteri}</TX>
        <Kartica naslov="Cijene">
          <p className="m-0 text-muted"><T>Za odabranu lokaciju i period nema prodanih ni iznajmljenih oglasa.</T></p>
        </Kartica>
      </>
    );

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat naslov="Realizovano u odnosu na objavljeno" vrijednost={sCijenom.length ? fmtPct(prosjek(razlike)) : "—"} mali="Prosječna razlika" />
        <Stat naslov="Po punoj cijeni ili više" vrijednost={`${punaCijena} od ${sCijenom.length}`} mali={`${Math.round((punaCijena / Math.max(1, sCijenom.length)) * 100)} % prodaja`} />
        <Stat naslov="Sniženo prije prodaje" vrijednost={`${snizeni.length} od ${prodani.length}`} mali={snizeni.length ? `Prosječno ${fmtPct(prosjek(snizeni.map((r) => (r.zadnja - r.objavljena) / r.objavljena)))}` : "Bez sniženja"} />
        <Stat naslov="Popust u pregovorima" vrijednost={pregovor.length ? fmtPct(prosjek(pregovor)) : "—"} mali="Zadnja cijena oglasa → realizovana" />
      </div>
      {filteri}

      <Kartica naslov="Razlika objavljene i realizovane cijene po mjesecima">
        <StupciOdstupanja mjeseci={mjeseci} opis="Prosječna razlika između objavljene i realizovane cijene po mjesecima" />
        <p className="m-0 text-[13px] text-muted"><T>Prosjek za oglase prodane ili iznajmljene u tom mjesecu. Crveno: ispod objavljene cijene, zeleno: iznad.</T></p>
      </Kartica>

      <div className="grid items-start gap-5 md:grid-cols-2">
        <Kartica naslov="Razlika po oglasu">
          <Odstupanja stavke={[...sCijenom].sort((a, b) => razlikaReda(a)! - razlikaReda(b)!).map((r) => [r.o.naslov, razlikaReda(r)!])} />
        </Kartica>
        <div className="flex flex-col gap-5">
          <Kartica naslov="Raspon razlike">
            <Trake stavke={raspon} />
          </Kartica>
          <Kartica naslov="Razlika po kategoriji">
            <Odstupanja stavke={poKategoriji} />
          </Kartica>
        </div>
      </div>

      <Kartica naslov="Cijene prodanih i iznajmljenih oglasa">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse">
            <thead>
              <tr>
                <th className={`${thS} text-left`}><T>Oglas</T></th>
                <th className={`${thS} text-right`}><T>Objavljeno</T></th>
                <th className={`${thS} text-right`}><T>Realizovano</T></th>
                <th className={`${thS} text-right`}><T>Razlika</T></th>
                <th className={`${thS} text-right`}><T>Promjene cijene</T></th>
                <th className={`${thS} text-right`}><T>Dana do prodaje</T></th>
                <th className={`${thS} text-left`}><T>Kupac</T></th>
                {tim && <th className={`${thS} text-left`}><T>Zaključio</T></th>}
              </tr>
            </thead>
            <tbody>
              {prodani.map((r) => {
                const z = r.o.zavrsen!;
                const raz = razlikaReda(r);
                const h = historijaCijena(r.o);
                return (
                  <tr key={r.o.id}>
                    <td className={tdS}>
                      <Link href={`/alati/oglas/${r.o.id}`} className="block font-bold text-navy"><TX>{r.o.naslov}</TX></Link>
                      <span className="block text-[13px] text-muted">
                        {r.o.mjesto} · {fmtDatum(z.datum)}
                      </span>
                      {h.length > 1 && <span className="block text-[12px] text-muted">Cijene: {h.map((x) => fmtBroj(rastaviCijenu(x.cijena).iznos)).join(" → ")}</span>}
                    </td>
                    <td className={`${tdS} whitespace-nowrap text-right tabular-nums`}><TX>{fmtCijena(r.objavljena, r.valuta, r.sufiks)}</TX></td>
                    <td className={`${tdS} whitespace-nowrap text-right font-bold tabular-nums text-navy`}>{r.realizovana ? fmtCijena(r.realizovana, r.valuta, r.sufiks) : "—"}</td>
                    <td className={`${tdS} whitespace-nowrap text-right tabular-nums ${raz !== null && raz < 0 ? "text-[#8e2a1f]" : "text-[#1e5e3a]"}`}>{raz === null ? "—" : fmtPct(raz)}</td>
                    <td className={`${tdS} text-right tabular-nums`}><TX>{r.promjena}</TX></td>
                    <td className={`${tdS} text-right tabular-nums`}><TX>{r.dana}</TX></td>
                    <td className={tdS}>
                      <span className="block">{z.kupac ?? "—"}</span>
                      {z.placanje && <span className="block text-[13px] text-muted"><TX>{z.placanje}</TX></span>}
                    </td>
                    {tim && <td className={tdS}>{imena.get(z.agentId ?? r.o.korisnikId) ?? "?"}</td>}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Kartica>
    </>
  );
}

// ---- Oglasi ----------------------------------------------------------------------------------------------------

function PodOglasi({ s, k, lista, period, filteri, uredjuje, historija }: PodProps & { uredjuje: boolean; historija: boolean }) {
  const tj = useTr();
  const [filter, setFilter] = useState<Filter>("svi");
  const imena = new Map(s.baza.korisnici.map((x) => [x.id, x.ime]));
  const tim = !!rastavi(k.sifra);
  const prikaz = lista.filter((o) => filter === "svi" || o.zavrsen!.vrsta === filter);
  const broj = (v: VrstaZavrsetka) => lista.filter((o) => o.zavrsen!.vrsta === v).length;
  const prodani = lista.filter((o) => o.zavrsen!.vrsta === "prodano").map(red);
  const prodaja = prodani.filter((r) => !r.najam);
  const dani = prodani.map((r) => r.dana);
  const mjeseci = mjeseciPerioda(period, lista).map(({ kljuc, oznaka }) => {
    const u = lista.filter((o) => o.zavrsen!.datum.startsWith(kljuc));
    return { kljuc, oznaka, v: (["prodano", "nije_aktuelan", "obrisan"] as VrstaZavrsetka[]).map((v) => u.filter((o) => o.zavrsen!.vrsta === v).length) };
  });
  const brzina: [string, number][] = [
    ["Do 30 dana", dani.filter((d) => d <= 30).length],
    ["31 do 60 dana", dani.filter((d) => d > 30 && d <= 60).length],
    ["61 do 90 dana", dani.filter((d) => d > 60 && d <= 90).length],
    ["91 do 180 dana", dani.filter((d) => d > 90 && d <= 180).length],
    ["Više od 180 dana", dani.filter((d) => d > 180).length],
  ];

  return (
    <>
      {!historija && filteri}
      {historija && (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Stat naslov="Završeni oglasi" vrijednost={String(lista.length)} mali={`Prodano i iznajmljeno ${prodani.length}`} />
            <Stat naslov="Uspješnost" vrijednost={`${Math.round((prodani.length / Math.max(1, lista.length)) * 100)} %`} mali="Udio prodanih i iznajmljenih" />
            <Stat naslov="Prosječno vrijeme do prodaje" vrijednost={dani.length ? fmtDana(prosjek(dani)) : "—"} mali="Od objave do zaključenja" />
            <Stat naslov="Vrijednost prodaja" vrijednost={vrijednostiPoValuti(prodani)} mali={`Nisu aktuelni ${broj("nije_aktuelan")} · obrisani ${broj("obrisan")}`} />
          </div>
          <TX>{filteri}</TX>
          <Kartica naslov="Završeni oglasi po mjesecima">
            <Stupci mjeseci={mjeseci} serije={["Prodano / iznajmljeno", "Nije aktuelan", "Obrisan"]} opis="Broj završenih oglasa po mjesecima i vrsti završetka" />
          </Kartica>
        </>
      )}

      <Kartica naslov="Završeni oglasi">
        <div className="flex flex-wrap gap-2" role="group" aria-label={tj("Vrsta završetka")}>
          {(
            [
              ["svi", `Svi (${lista.length})`],
              ["prodano", `Prodani i iznajmljeni (${broj("prodano")})`],
              ["nije_aktuelan", `Nisu aktuelni (${broj("nije_aktuelan")})`],
              ["obrisan", `Obrisani (${broj("obrisan")})`],
            ] as [Filter, string][]
          ).map(([v, n]) => (
            <button key={v} type="button" aria-pressed={filter === v} onClick={() => setFilter(v)} className={`${btnMalo} ${filter === v ? "!border-navy !bg-navy !text-white" : ""}`}>
              <TX>{n}</TX>
            </button>
          ))}
        </div>
        {prikaz.length === 0 ? (
          <p className="m-0 text-muted"><T>Nema završenih oglasa za odabrani filter.</T></p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse">
              <thead>
                <tr>
                  <th className={`${thS} text-left`}><T>Oglas</T></th>
                  <th className={`${thS} text-left`}><T>Status</T></th>
                  <th className={`${thS} text-left`}><T>Datum</T></th>
                  <th className={`${thS} text-left`}><TX>{historija ? "Cijena / razlog" : "Razlog"}</TX></th>
                  <th className={`${thS} text-left`}><T>Zatvorio</T></th>
                  {uredjuje && (
                    <th className={thS}>
                      <span className="sr-only"><T>Akcije</T></span>
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {prikaz.map((o) => {
                  const z = o.zavrsen!;
                  const r = red(o);
                  return (
                    <tr key={o.id}>
                      <td className={tdS}>
                        <Link href={`/alati/oglas/${o.id}`} className="block font-bold text-navy"><TX>{o.naslov}</TX></Link>
                        <span className="block text-[13px] text-muted">
                          {o.mjesto}
                          {tim && ` · ${imena.get(o.korisnikId) ?? "?"}`}
                        </span>
                      </td>
                      <td className={tdS}>
                        <Znacka v={z.vrsta} najam={r.najam} />
                        {z.vrsta === "prodano" && z.javno && <span className="mt-1 block text-[12px] text-muted"><T>Javno, s oznakom</T></span>}
                      </td>
                      <td className={`${tdS} whitespace-nowrap`}><TX>{fmtDatum(z.datum)}</TX></td>
                      <td className={tdS}>
                        {z.vrsta === "prodano" ? (
                          historija && r.realizovana ? (
                            <>
                              <span className="block font-bold text-navy"><TX>{fmtCijena(r.realizovana, r.valuta, r.sufiks)}</TX></span>
                              <span className="block text-[13px] text-muted">
                                objavljeno {fmtCijena(r.objavljena, r.valuta, r.sufiks)} · {fmtPct((r.realizovana - r.objavljena) / r.objavljena)}
                              </span>
                            </>
                          ) : (
                            <span className="text-muted">{z.kupac ?? "—"}</span>
                          )
                        ) : (
                          <>
                            <span className="block"><TX>{z.razlog}</TX></span>
                            {z.napomena && <span className="block text-[13px] text-muted">„{z.napomena}”</span>}
                          </>
                        )}
                      </td>
                      <td className={tdS}>{imena.get(z.korisnikId) ?? "?"}</td>
                      {uredjuje && (
                        <td className={`${tdS} text-right`}>
                          {z.vrsta !== "obrisan" && (
                            <button type="button" className={btnMalo} onClick={() => confirm(`Vratiti oglas „${o.naslov}” među aktivne?`) && vratiOglas(o.id)}>
                              <T>Vrati u aktivne</T>
                            </button>
                          )}
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Kartica>

      {historija && (
        <div className="grid items-start gap-5 md:grid-cols-2">
          <Kartica naslov="Vrijeme do prodaje">
            <Trake stavke={brzina} />
          </Kartica>
          <Kartica naslov="Prodano po kategoriji">
            <Trake stavke={prebroj(prodani.map((r) => r.o.kategorija))} />
          </Kartica>
          <Kartica naslov="Ko kupuje">
            <Trake stavke={prebroj(prodani.map((r) => r.o.zavrsen!.kupac))} />
          </Kartica>
          <Kartica naslov="Kako je kupac pronašao oglas">
            <Trake stavke={prebroj(prodani.map((r) => r.o.zavrsen!.izvorKupca))} />
          </Kartica>
          <Kartica naslov="Način plaćanja (prodaje)">
            <Trake stavke={prebroj(prodaja.map((r) => r.o.zavrsen!.placanje))} />
          </Kartica>
          <Kartica naslov="Zašto oglasi nisu aktuelni">
            <Trake stavke={prebroj(lista.filter((o) => o.zavrsen!.vrsta === "nije_aktuelan").map((o) => o.zavrsen!.razlog))} prazno="Nema neaktuelnih oglasa." />
          </Kartica>
          <Kartica naslov="Zašto su oglasi obrisani">
            <Trake stavke={prebroj(lista.filter((o) => o.zavrsen!.vrsta === "obrisan").map((o) => o.zavrsen!.razlog))} prazno="Nema obrisanih oglasa." />
          </Kartica>
        </div>
      )}
    </>
  );
}

// ---- Tim -------------------------------------------------------------------------------------------------------

function PodTim({ s, k, lista, filteri }: PodProps) {
  const clanovi = s.baza.korisnici.filter((x) => x.firmaId === k.firmaId);
  const imena = new Map(s.baza.korisnici.map((x) => [x.id, x.ime]));
  const prodani = lista.filter((o) => o.zavrsen!.vrsta === "prodano").map(red);
  const zakljucio = (r: Red) => r.o.zavrsen!.agentId ?? r.o.korisnikId;
  const ids = [...new Set([...clanovi.map((x) => x.id), ...lista.map((o) => o.korisnikId), ...prodani.map(zakljucio)])];
  const redovi = ids
    .map((id) => {
      const njegovi = prodani.filter((r) => zakljucio(r) === id);
      const sc = njegovi.filter((r) => razlikaReda(r) !== null);
      const vrijednost = njegovi.filter((r) => !r.najam).reduce((a, r) => a + (r.realizovana ?? 0), 0);
      return {
        id,
        ime: imena.get(id) ?? "Bivši član tima",
        broj: njegovi.length,
        vrijednost,
        razlika: sc.length ? prosjek(sc.map((r) => razlikaReda(r)!)) : null,
        dana: njegovi.length ? prosjek(njegovi.map((r) => r.dana)) : null,
        provizija: njegovi.reduce((a, r) => a + (r.o.zavrsen!.provizija ?? 0), 0),
        nijeAktuelan: lista.filter((o) => o.korisnikId === id && o.zavrsen!.vrsta === "nije_aktuelan").length,
        obrisano: lista.filter((o) => o.korisnikId === id && o.zavrsen!.vrsta === "obrisan").length,
        valuta: njegovi[0]?.valuta ?? "KM",
      };
    })
    .filter((x) => x.broj || x.nijeAktuelan || x.obrisano)
    .sort((a, b) => b.broj - a.broj || b.vrijednost - a.vrijednost);
  const najbolji = redovi[0];
  const sDanima = redovi.filter((x) => x.dana !== null).sort((a, b) => a.dana! - b.dana!);
  const ukProvizija = redovi.reduce((a, x) => a + x.provizija, 0);

  if (!redovi.length)
    return (
      <>
        <TX>{filteri}</TX>
        <Kartica naslov="Tim">
          <p className="m-0 text-muted"><T>Za odabranu lokaciju i period nema završenih oglasa članova tima.</T></p>
        </Kartica>
      </>
    );

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat naslov="Najviše zaključenih poslova" vrijednost={najbolji.ime} mali={`${najbolji.broj} prodaja i najmova`} />
        <Stat naslov="Najbrže prodaje" vrijednost={sDanima[0]?.ime ?? "—"} mali={sDanima[0] ? `Prosječno ${fmtDana(sDanima[0].dana!)}` : undefined} />
        <Stat naslov="Članova s poslovima" vrijednost={`${redovi.filter((x) => x.broj).length} od ${clanovi.length}`} mali="U odabranom periodu" />
        <Stat naslov="Provizija ukupno" vrijednost={ukProvizija ? fmtCijena(ukProvizija, redovi[0].valuta) : "—"} mali="Upisana pri zatvaranju oglasa" />
      </div>
      {filteri}

      <Kartica naslov="Rezultati po članu tima">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse">
            <thead>
              <tr>
                <th className={`${thS} text-left`}><T>Član tima</T></th>
                <th className={`${thS} text-right`}><T>Zaključeno</T></th>
                <th className={`${thS} text-right`}><T>Vrijednost prodaja</T></th>
                <th className={`${thS} text-right`}><T>Prosj. razlika cijene</T></th>
                <th className={`${thS} text-right`}><T>Prosj. dana do prodaje</T></th>
                <th className={`${thS} text-right`}><T>Provizija</T></th>
                <th className={`${thS} text-right`}><T>Nisu aktuelni</T></th>
                <th className={`${thS} text-right`}><T>Obrisani</T></th>
              </tr>
            </thead>
            <tbody>
              {redovi.map((a) => (
                <tr key={a.id}>
                  <td className={`${tdS} font-bold`}><TX>{a.ime}</TX></td>
                  <td className={`${tdS} text-right tabular-nums`}><TX>{a.broj}</TX></td>
                  <td className={`${tdS} whitespace-nowrap text-right tabular-nums`}>{a.vrijednost ? fmtCijena(a.vrijednost, a.valuta) : "—"}</td>
                  <td className={`${tdS} text-right tabular-nums ${a.razlika !== null && a.razlika < 0 ? "text-[#8e2a1f]" : ""}`}>{a.razlika === null ? "—" : fmtPct(a.razlika)}</td>
                  <td className={`${tdS} text-right tabular-nums`}>{a.dana === null ? "—" : Math.round(a.dana)}</td>
                  <td className={`${tdS} whitespace-nowrap text-right tabular-nums`}>{a.provizija ? fmtCijena(a.provizija, a.valuta) : "—"}</td>
                  <td className={`${tdS} text-right tabular-nums`}><TX>{a.nijeAktuelan}</TX></td>
                  <td className={`${tdS} text-right tabular-nums`}><TX>{a.obrisano}</TX></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Kartica>

      <div className="grid items-start gap-5 md:grid-cols-2">
        <Kartica naslov="Zaključeni poslovi">
          <Trake stavke={redovi.filter((x) => x.broj).map((x) => [x.ime, x.broj])} />
        </Kartica>
        <Kartica naslov="Vrijednost prodaja">
          <Trake stavke={redovi.filter((x) => x.vrijednost).map((x) => [x.ime, x.vrijednost])} fmt={(v) => fmtCijena(v, redovi[0].valuta)} />
        </Kartica>
        <Kartica naslov="Prosječna razlika cijene">
          <Odstupanja stavke={redovi.filter((x) => x.razlika !== null).map((x) => [x.ime, x.razlika!])} />
        </Kartica>
        <Kartica naslov="Prosječno vrijeme do prodaje">
          <Trake stavke={sDanima.map((x) => [x.ime, Math.round(x.dana!)])} fmt={fmtDana} />
        </Kartica>
      </div>
    </>
  );
}

// ---- Lokacije --------------------------------------------------------------------------------------------------

function PodLokacije({ lista, filteri }: PodProps) {
  const prodani = lista.filter((o) => o.zavrsen!.vrsta === "prodano").map(red);
  const grupa = (kljuc: (o: DemoOglas) => string) =>
    [...new Set(lista.map(kljuc))]
      .map((l) => {
        const sve = lista.filter((o) => kljuc(o) === l);
        const p = prodani.filter((r) => kljuc(r.o) === l);
        const sc = p.filter((r) => razlikaReda(r) !== null);
        return {
          l,
          prodano: p.length,
          ostalo: sve.length - p.length,
          razlika: sc.length ? prosjek(sc.map((r) => razlikaReda(r)!)) : null,
          dana: p.length ? prosjek(p.map((r) => r.dana)) : null,
          vrijednost: vrijednostiPoValuti(p),
          uspjeh: p.length / sve.length,
        };
      })
      .sort((a, b) => b.prodano - a.prodano || a.l.localeCompare(b.l));
  const gradovi = grupa(grad);
  const naselja = grupa((o) => o.mjesto);
  const sDanima = gradovi.filter((g) => g.dana !== null).sort((a, b) => a.dana! - b.dana!);
  const sRazlikom = gradovi.filter((g) => g.razlika !== null).sort((a, b) => b.razlika! - a.razlika!);

  if (!lista.length)
    return (
      <>
        <TX>{filteri}</TX>
        <Kartica naslov="Lokacije">
          <p className="m-0 text-muted"><T>Za odabranu lokaciju i period nema završenih oglasa.</T></p>
        </Kartica>
      </>
    );

  const tabela = (redovi: typeof gradovi, naslov: string) => (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] border-collapse">
        <thead>
          <tr>
            <th className={`${thS} text-left`}><TX>{naslov}</TX></th>
            <th className={`${thS} text-right`}><T>Prodano / izn.</T></th>
            <th className={`${thS} text-right`}><T>Nije prodano</T></th>
            <th className={`${thS} text-right`}><T>Uspješnost</T></th>
            <th className={`${thS} text-right`}><T>Prosj. razlika</T></th>
            <th className={`${thS} text-right`}><T>Prosj. dana</T></th>
            <th className={`${thS} text-right`}><T>Vrijednost prodaja</T></th>
          </tr>
        </thead>
        <tbody>
          {redovi.map((g) => (
            <tr key={g.l}>
              <td className={`${tdS} font-bold`}><TX>{g.l}</TX></td>
              <td className={`${tdS} text-right tabular-nums`}><TX>{g.prodano}</TX></td>
              <td className={`${tdS} text-right tabular-nums`}><TX>{g.ostalo}</TX></td>
              <td className={`${tdS} text-right tabular-nums`}>{Math.round(g.uspjeh * 100)} %</td>
              <td className={`${tdS} text-right tabular-nums ${g.razlika !== null && g.razlika < 0 ? "text-[#8e2a1f]" : ""}`}>{g.razlika === null ? "—" : fmtPct(g.razlika)}</td>
              <td className={`${tdS} text-right tabular-nums`}>{g.dana === null ? "—" : Math.round(g.dana)}</td>
              <td className={`${tdS} whitespace-nowrap text-right tabular-nums`}><TX>{g.vrijednost}</TX></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat naslov="Gradova i općina" vrijednost={String(gradovi.length)} mali={`${naselja.length} naselja`} />
        <Stat naslov="Najviše prodaja" vrijednost={gradovi[0].prodano ? gradovi[0].l : "—"} mali={gradovi[0].prodano ? `${gradovi[0].prodano} prodaja i najmova` : undefined} />
        <Stat naslov="Najbrže prodaje" vrijednost={sDanima[0]?.l ?? "—"} mali={sDanima[0] ? `Prosječno ${fmtDana(sDanima[0].dana!)}` : undefined} />
        <Stat naslov="Najbliže objavljenoj cijeni" vrijednost={sRazlikom[0]?.l ?? "—"} mali={sRazlikom[0] ? `Prosječna razlika ${fmtPct(sRazlikom[0].razlika!)}` : undefined} />
      </div>
      {filteri}

      <div className="grid items-start gap-5 md:grid-cols-2">
        <Kartica naslov="Prodaje po gradu">
          <Trake stavke={gradovi.filter((g) => g.prodano).map((g) => [g.l, g.prodano])} />
        </Kartica>
        <Kartica naslov="Razlika cijene po gradu">
          <Odstupanja stavke={sRazlikom.map((g) => [g.l, g.razlika!])} />
        </Kartica>
      </div>

      <Kartica naslov="Po gradu">
        <TX>{tabela(gradovi, "Grad / općina")}</TX>
      </Kartica>
      <Kartica naslov="Po naselju">
        <TX>{tabela(naselja, "Naselje")}</TX>
      </Kartica>
    </>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Demo: primjer historije

const PRIMJERI: [string, string, string, string][] = [
  ["Dvosoban stan, Grbavica", "Sarajevo, Grbavica", "185.000 KM", "Stanovi"],
  ["Trosoban stan s balkonom", "Sarajevo, Otoka", "238.000 KM", "Stanovi"],
  ["Garsonjera blizu fakulteta", "Sarajevo, Centar", "600 KM/mj.", "Stanovi"],
  ["Kuća s vrtom", "Ilidža, Stup", "345.000 KM", "Kuće"],
  ["Stan u novogradnji", "Sarajevo, Stup", "212.000 KM", "Stanovi"],
  ["Poslovni prostor u centru", "Sarajevo, Marijin Dvor", "2.100 KM/mj.", "Poslovni prostori"],
  ["Građevinsko zemljište 900 m²", "Vogošća", "95.000 KM", "Zemljišta"],
  ["Četverosoban stan", "Mostar, Centar", "260.000 KM", "Stanovi"],
  ["Vikendica na Jahorini", "Pale, Jahorina", "160.000 KM", "Kuće"],
  ["Garaža u zgradi", "Sarajevo, Ciglane", "28.000 KM", "Garaže"],
  ["Jednosoban stan za najam", "Sarajevo, Hrasno", "550 KM/mj.", "Stanovi"],
  ["Porodična kuća", "Zenica, Crkvice", "198.000 KM", "Kuće"],
  ["Lokal u prizemlju", "Tuzla, Centar", "135.000 KM", "Poslovni prostori"],
  ["Stan s pogledom na Baščaršiju", "Sarajevo, Vratnik", "275.000 KM", "Stanovi"],
  ["Poljoprivredno zemljište", "Bihać", "42.000 KM", "Zemljišta"],
  ["Apartman uz more", "Neum", "189.000 KM", "Apartmani za odmor"],
];

/** 16 završenih oglasa raspoređenih kroz zadnjih 14 mjeseci (isti ishod pri svakom učitavanju). */
function primjerHistorije(s: Stanje, k: Korisnik): DemoOglas[] {
  const clanovi = k.firmaId ? s.baza.korisnici.filter((x) => x.firmaId === k.firmaId) : [k];
  const ljudi = clanovi.length ? clanovi : [k];
  const sad = Date.now();
  return PRIMJERI.map(([naslov, mjesto, cijena, kategorija], i) => {
    const h = hashBroj(naslov);
    const c = rastaviCijenu(cijena);
    const ko = ljudi[i % ljudi.length];
    const zavrsenDana = 10 + ((i * 27 + (h % 20)) % 420);
    const trajanje = 18 + (h % 150);
    const objavljen = new Date(sad - (zavrsenDana + trajanje) * DAN).toISOString();
    const datum = new Date(sad - zavrsenDana * DAN).toISOString();
    // nekima je cijena snižena tokom oglašavanja
    const korak = c.iznos >= 20000 ? 1000 : 10;
    const pocetna = h % 3 === 0 ? Math.round((c.iznos * (1.05 + (h % 7) / 100)) / korak) * korak : c.iznos;
    const historija: PromjenaCijene[] =
      pocetna !== c.iznos
        ? [
            { datum: objavljen, cijena: fmtCijena(pocetna, c.valuta, c.sufiks) },
            { datum: new Date(sad - (zavrsenDana + trajanje / 2) * DAN).toISOString(), cijena },
          ]
        : [{ datum: objavljen, cijena }];
    const vrsta: VrstaZavrsetka = i % 8 === 6 ? "obrisan" : i % 5 === 3 ? "nije_aktuelan" : "prodano";
    const realizovana = c.najam ? c.iznos : Math.round((c.iznos * (0.93 + (h % 8) / 100)) / (korak / 2)) * (korak / 2);
    return {
      id: `o-h${i}-${(h % 100000).toString(36)}`,
      naslov,
      mjesto,
      cijena,
      kategorija,
      korisnikId: ko.id,
      firmaId: k.firmaId,
      aktivan: false,
      sakriven: false,
      objavljen,
      historijaCijena: historija,
      zavrsen:
        vrsta === "prodano"
          ? {
              vrsta,
              datum,
              korisnikId: ko.id,
              realizovanaCijena: realizovana,
              valuta: c.valuta,
              kupac: (c.najam ? ZAKUPCI : KUPCI)[h % (c.najam ? ZAKUPCI : KUPCI).length],
              placanje: c.najam ? TRAJANJA_NAJMA[h % 3] : PLACANJA[h % 4],
              izvorKupca: IZVORI[(h >>> 3) % IZVORI.length],
              agentId: ko.id,
              provizija: c.najam ? c.iznos : Math.round(realizovana * 0.03),
            }
          : { vrsta, datum, korisnikId: ko.id, razlog: RAZLOZI[vrsta][h % (RAZLOZI[vrsta].length - 1)] },
    };
  });
}


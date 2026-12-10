import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { after, connection } from "next/server";
import { naStranici, type OglasIzvora, type StatusKonektora, type UzivoIzvor } from "@/lib/javneProdaje";
import { citanjePdfUkljuceno, procitajPdf, type IzvucenoIzPdf } from "./pdf";
import { preuzmiPufbih, PUFBIH_ID, type RezultatKonektora } from "./pufbih";

/*
 * Trajna arhiva javnih izvora. Za svaki konektor čuva:
 *  - obavijesti: oglase onako kako ih izvor objavi (jedan oglas može sadržati više nekretnina i pokretnu imovinu),
 *  - obrade: rezultat čitanja PDF-a svake obavijesti (samo nekretnine, s mjestom, površinom i cijenom).
 * Ništa se ne briše. Na stranici se prikazuju samo nekretnine iz obrađenih obavijesti.
 * Arhiva je JSON datoteka na serveru (KVADRATOR_DATA_DIR, inače .data/ u projektu); kod prelaska na bazu
 * mijenja se samo ova datoteka.
 */
type Obavijest = OglasIzvora & { prvoPreuzeto: string };
type Obrada = { stanje: "obradjeno" | "greska"; vrijeme: string; pokusaja: number; greska?: string; rezultat?: IzvucenoIzPdf };
type StanjeKonektora = {
  zadnje: string;
  zadnjeUspjesno: string;
  ok: boolean;
  procitano: number;
  novih: number;
  poruka?: string;
  oglasi: Record<string, Obavijest>;
  obrade?: Record<string, Obrada>;
};
type Arhiva = Record<string, StanjeKonektora>;

const DIR = process.env.KVADRATOR_DATA_DIR || path.join(process.cwd(), ".data");
const DATOTEKA = path.join(DIR, "javne-prodaje-arhiva.json");
/** najviše PDF-ova po jednom pokretanju obrade i pokušaja po PDF-u */
const PDF_PO_POKRETANJU = 5;
const MAX_POKUSAJA = 3;

/** Konektori koji stvarno preuzimaju oglase (ostali su u panelu još demo). */
const KONEKTORI_UZIVO: Record<string, () => Promise<RezultatKonektora>> = {
  [PUFBIH_ID]: preuzmiPufbih,
};

// kopija u memoriji, ako se arhiva ne može spremiti na disk; upisi idu jedan po jedan
let memorija: Arhiva | null = null;
let greskaDiska: string | undefined;
let red: Promise<unknown> = Promise.resolve();
const uObradi = new Set<string>();

async function ucitaj(): Promise<Arhiva> {
  try {
    return JSON.parse(await readFile(DATOTEKA, "utf8")) as Arhiva;
  } catch {
    return memorija ?? {};
  }
}

async function spremi(a: Arhiva) {
  memorija = a;
  try {
    await mkdir(DIR, { recursive: true });
    const json = JSON.stringify(a);
    await writeFile(`${DATOTEKA}.tmp`, json);
    try {
      await rename(`${DATOTEKA}.tmp`, DATOTEKA);
    } catch {
      // Windows/Dropbox zna zaključati datoteku za zamjenu (EPERM): tada se upisuje direktno
      await writeFile(DATOTEKA, json);
      await unlink(`${DATOTEKA}.tmp`).catch(() => undefined);
    }
    greskaDiska = undefined;
  } catch (e) {
    greskaDiska = `Arhiva se ne može spremiti na disk (${e instanceof Error ? e.message : String(e)}).`;
  }
}

/** Izmjena arhive: učitaj, izmijeni, spremi; izmjene idu jedna po jedna. */
function izmijeni<T>(fn: (a: Arhiva) => T | Promise<T>): Promise<T> {
  const posao = red.then(async () => {
    const a = await ucitaj();
    const r = await fn(a);
    await spremi(a);
    return r;
  });
  red = posao.catch(() => undefined);
  return posao;
}

/** Upisuje rezultat preuzimanja u arhivu (ako je novo preuzimanje). */
function upisi(a: Arhiva, id: string, r: RezultatKonektora) {
  const s: StanjeKonektora = a[id] ?? { zadnje: "", zadnjeUspjesno: "", ok: false, procitano: 0, novih: 0, oglasi: {} };
  a[id] = s;
  if (s.zadnje === r.vrijeme) return;
  s.zadnje = r.vrijeme;
  s.ok = r.ok;
  s.poruka = r.poruka;
  if (!r.ok) {
    s.procitano = 0;
    s.novih = 0;
    return;
  }
  let novih = 0;
  for (const o of r.oglasi) {
    const kljuc = o.id ?? `${o.izvor}|${o.naslov}|${o.objavljeno}`;
    const prije = s.oglasi[kljuc];
    if (!prije) novih++;
    s.oglasi[kljuc] = { ...o, prvoPreuzeto: prije?.prvoPreuzeto ?? r.vrijeme };
  }
  s.procitano = r.oglasi.length;
  s.novih = novih;
  s.zadnjeUspjesno = r.vrijeme;
}

/** Obavijesti čiji PDF treba pročitati: aktualne (na stranici), bez poništenja, još neobrađene. */
const zaObradu = (s: StanjeKonektora) =>
  Object.entries(s.oglasi)
    .filter(([k, o]) => {
      const ob = s.obrade?.[k];
      return o.link && o.tip !== "Poništenje oglasa" && naStranici(o) && (!ob || (ob.stanje === "greska" && ob.pokusaja < MAX_POKUSAJA));
    })
    .map(([k]) => k);

/** Čita PDF-ove obavijesti na čekanju (nakon slanja stranice, da ne usporava prikaz). */
async function obradi(konektor: string, kljucevi: string[]) {
  for (const k of kljucevi) {
    if (uObradi.has(k)) continue;
    uObradi.add(k);
    try {
      const a = await ucitaj();
      const link = a[konektor]?.oglasi[k]?.link;
      if (!link) continue;
      let obrada: Obrada;
      const prije = a[konektor].obrade?.[k];
      try {
        obrada = { stanje: "obradjeno", vrijeme: new Date().toISOString(), pokusaja: (prije?.pokusaja ?? 0) + 1, rezultat: await procitajPdf(link) };
      } catch (e) {
        obrada = { stanje: "greska", vrijeme: new Date().toISOString(), pokusaja: (prije?.pokusaja ?? 0) + 1, greska: e instanceof Error ? e.message : String(e) };
      }
      await izmijeni((a2) => {
        const s = a2[konektor];
        if (s) s.obrade = { ...s.obrade, [k]: obrada };
      });
    } finally {
      uObradi.delete(k);
    }
  }
}

/** "2026-12-10T07:00:00Z" -> "10.12.2026. 08:00" (vrijeme u BiH). */
const vrijemeBiH = (iso: string) => {
  if (!iso) return "–";
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("de-DE", { timeZone: "Europe/Sarajevo", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false })
      .formatToParts(new Date(iso))
      .map((x) => [x.type, x.value]),
  );
  return `${p.day}.${p.month}.${p.year}. ${p.hour}:${p.minute}`;
};

const broj = (n: number) => n.toLocaleString("de-DE", { maximumFractionDigits: 2 });
/** "18.12.2026" ili "18.12.2026." -> "18.12.2026." */
const datum = (d: string | null | undefined) => (d && /^\d{1,2}\.\d{1,2}\.\d{4}\.?$/.test(d.trim()) ? d.trim().replace(/\.?$/, ".") : undefined);

/** Nekretnine iz obrađenih obavijesti: jedan oglas na stranici po nekretnini. */
function nekretnine(s: StanjeKonektora): OglasIzvora[] {
  return Object.entries(s.oglasi).flatMap(([k, o]) => {
    const r = s.obrade?.[k]?.rezultat;
    if (!r || r.ponisten) return [];
    return r.nekretnine.map((n, i) => ({
      id: `${o.id ?? k}-${i + 1}`,
      izvor: o.izvor,
      vrsta: o.vrsta,
      naslov: `${n.vrsta} u ${n.mjesto_lokativ}`,
      mjesto: n.adresa ? `${n.mjesto}, ${n.adresa}` : n.mjesto,
      cijena: n.cijena_km ? `${broj(n.cijena_km)} KM` : "",
      tip: r.tip_prodaje ?? o.tip,
      objavljeno: o.objavljeno,
      istice: datum(r.datum_prodaje) ?? o.istice,
      link: o.link,
      povrsina: n.povrsina_m2 ? `${broj(n.povrsina_m2)} m²` : undefined,
      opis: n.opis,
      ured: o.mjesto,
    }));
  });
}

/**
 * Pokreće konektore (rezultat svakog je keširan prema njegovoj učestalosti), upisuje novo u arhivu, nakon odgovora
 * čita PDF-ove novih obavijesti i vraća stanje i nekretnine. `samoNaStranici`: samo oglasi za /javne-prodaje.
 */
export async function ucitajJavneIzvore({ samoNaStranici = false } = {}): Promise<UzivoIzvor[]> {
  await connection();
  const rezultati = await Promise.all(Object.entries(KONEKTORI_UZIVO).map(async ([id, f]) => [id, await f()] as const));
  const a = await izmijeni((a2) => {
    for (const [id, r] of rezultati) upisi(a2, id, r);
    return a2;
  });

  const pdf = citanjePdfUkljuceno();
  return rezultati.map(([id]) => {
    const s = a[id];
    const cekaju = zaObradu(s);
    if (pdf && cekaju.length) after(() => obradi(id, cekaju.slice(0, PDF_PO_POKRETANJU)));

    const obrade = Object.values(s.obrade ?? {});
    const greske = obrade.filter((o) => o.stanje === "greska").length;
    const obradaPdf = pdf
      ? `PDF: obrađeno ${obrade.length - greske}, čeka ${cekaju.length}${greske ? `, greška ${greske}` : ""}.`
      : `Čitanje PDF-a nije uključeno (nema ANTHROPIC_API_KEY): ${cekaju.length} aktualnih oglasa čeka obradu i ne prikazuje se.`;
    const problem = [s.poruka, greskaDiska, !pdf && cekaju.length ? obradaPdf : greske ? obradaPdf : undefined].filter(Boolean);
    const poruka = [...new Set([...problem, pdf ? obradaPdf : undefined].filter(Boolean))].join(" ") || undefined;
    const status: StatusKonektora = !s.ok ? "greska" : problem.length ? "upozorenje" : "aktivan";
    const svi = nekretnine(s);
    return {
      konektor: id,
      status,
      zadnje: vrijemeBiH(s.zadnje),
      zadnjeUspjesno: vrijemeBiH(s.zadnjeUspjesno),
      procitano: s.procitano,
      novih: s.novih,
      ukupno: Object.keys(s.oglasi).length,
      poruka,
      oglasi: samoNaStranici ? svi.filter((o) => naStranici(o)) : svi,
    };
  });
}

import { cacheLife } from "next/cache";
import { naStranici, type OglasIzvora } from "@/lib/javneProdaje";

/*
 * Konektor: Porezna uprava Federacije BiH, prinudna naplata (https://www.pufbih.ba/prinudna-naplata).
 * Njihova stranica oglase učitava iz javnog JSON izvora /api/sales: kategorija (Javne aukcije, Direktna prodaja),
 * datum objave, ponekad trajanje u danima, opis (HTML) i link na PDF oglasa sa spiskom imovine.
 * Cijene i pojedinačne nekretnine su samo u PDF-u, pa se oglas preuzima kao cjelina s linkom na PDF.
 */
export const PUFBIH_ID = "ba-pufbih";
const API = "https://pufbih.ba/api/sales";
const IZVOR = "Porezna uprava FBiH";

/** Jedan zapis iz /api/sales (samo polja koja koristimo). */
type ZapisPufbih = {
  _id: string;
  title: string;
  description: string;
  category: string;
  durationDays: number | null;
  publishAt: string;
};

export type RezultatKonektora = {
  ok: boolean;
  /** vrijeme preuzimanja (ISO) */
  vrijeme: string;
  oglasi: OglasIzvora[];
  /** opis problema kad preuzimanje nije uspjelo ili su neki oglasi nepotpuni */
  poruka?: string;
  /** oglasi na stranici kojima datum isteka nije pronađen u tekstu (procijenjen) */
  bezDatuma: number;
};

const DAN = 864e5;
const fmt = (t: Date) => `${String(t.getUTCDate()).padStart(2, "0")}.${String(t.getUTCMonth() + 1).padStart(2, "0")}.${t.getUTCFullYear()}.`;
/** Datum objave u vremenskoj zoni BiH (API daje UTC). */
const datumBiH = (iso: string) => {
  const [d, m, y] = new Intl.DateTimeFormat("de-DE", { timeZone: "Europe/Sarajevo", day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(iso)).split(".");
  return new Date(Date.UTC(+y, +m - 1, +d));
};
const DATUM = /(\d{1,2})\.\s?(\d{1,2})\.\s?(\d{4})/g;
const uDatum = (m: RegExpMatchArray) => new Date(Date.UTC(+m[3], +m[2] - 1, +m[1]));

/** HTML opisa u običan tekst. */
const tekst = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

/** Kantonalni porezni ured iz naslova: "Kantonalni porezni ured Novi Travnik, oglašava…" -> "Novi Travnik". */
const grad = (naslov: string) =>
  naslov.match(/(?:Kantonaln\p{L}* porezn\p{L}* ured\p{L}*|KPU)\s+(\p{Lu}\p{L}+(?:\s\p{Lu}\p{L}+)?)/u)?.[1] ?? "";

const NEKRETNINE = /nekretnin|\bstan(?:a|ovi)?\b|zemlji[šs]t|poslovn\p{L}* prostor|\bku[ćc][aeiu]\b|\bobjek(?:at|ta)\b|gara[žz]/iu;

/**
 * Datum isteka (prodaje/aukcije): datum uz "održati" u tekstu, pa objava + trajanje, pa najkasniji datum u tekstu
 * nakon objave; ako ga nema, procjena 15 dana od objave.
 */
function datumIsteka(z: ZapisPufbih, opis: string, objava: Date): { datum: Date; procijenjen: boolean } {
  const uz = opis.match(/odr[žz]a(?:ti|t će|će|vati)[^.]{0,40}?(\d{1,2})\.\s?(\d{1,2})\.\s?(\d{4})/iu);
  if (uz) return { datum: uDatum(uz), procijenjen: false };
  if (z.durationDays) return { datum: new Date(objava.getTime() + z.durationDays * DAN), procijenjen: false };
  const kasniji = [...opis.matchAll(DATUM)].map(uDatum).filter((d) => d.getTime() >= objava.getTime());
  if (kasniji.length) return { datum: new Date(Math.max(...kasniji.map((d) => d.getTime()))), procijenjen: false };
  return { datum: new Date(objava.getTime() + 15 * DAN), procijenjen: true };
}

/** Zapis API-ja u oglas javnog izvora. */
export function pretvori(z: ZapisPufbih): OglasIzvora & { procijenjen: boolean } {
  const opis = tekst(z.description);
  const objava = datumBiH(z.publishAt);
  const { datum, procijenjen } = datumIsteka(z, opis, objava);
  const ponisten = /poni[šs]t/iu.test(z.title);
  const g = grad(z.title);
  return {
    id: `pufbih-${z._id}`,
    izvor: IZVOR,
    vrsta: "porezna",
    naslov: NEKRETNINE.test(`${z.title} ${opis}`) ? "Nekretnine i druga zaplijenjena imovina" : "Zaplijenjena imovina",
    mjesto: g ? `Kantonalni porezni ured ${g}` : "Porezna uprava FBiH",
    cijena: "",
    tip: ponisten ? "Poništenje oglasa" : /aukcij/iu.test(z.category) ? "Aukcija" : "Direktna prodaja",
    objavljeno: fmt(objava),
    istice: fmt(datum),
    link: z.description.match(/https?:\/\/[^"\\\s]+?\.pdf/i)?.[0] ?? "https://www.pufbih.ba/prinudna-naplata",
    procijenjen,
  };
}

/** Preuzima oglase s /api/sales; rezultat se kešira sat vremena (kod greške nekoliko minuta). */
export async function preuzmiPufbih(): Promise<RezultatKonektora> {
  "use cache";
  const vrijeme = new Date().toISOString();
  try {
    const r = await fetch(API, { headers: { Accept: "application/json", "User-Agent": "Kvadrator javne prodaje" }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const zapisi = (await r.json()) as ZapisPufbih[];
    if (!Array.isArray(zapisi)) throw new Error("Neočekivan format odgovora");
    const svi = zapisi.filter((z) => z?._id && z.title && z.publishAt).map(pretvori);
    // stari oglasi (samo u arhivi) bez datuma ne traže provjeru
    const bezDatuma = svi.filter((o) => o.procijenjen && naStranici(o)).length;
    cacheLife({ stale: 300, revalidate: 3600, expire: 86400 });
    return {
      ok: true,
      vrijeme,
      oglasi: svi.map((o): OglasIzvora => {
        const kopija: Partial<typeof o> = { ...o };
        delete kopija.procijenjen;
        return kopija as OglasIzvora;
      }),
      bezDatuma,
      poruka: bezDatuma ? `Kod ${bezDatuma} oglasa datum isteka nije pronađen u tekstu (procijenjen na 15 dana od objave).` : undefined,
    };
  } catch (e) {
    cacheLife("minutes");
    return { ok: false, vrijeme, oglasi: [], bezDatuma: 0, poruka: `Preuzimanje nije uspjelo: ${e instanceof Error ? e.message : String(e)}` };
  }
}

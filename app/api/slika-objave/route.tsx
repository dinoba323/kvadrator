import type { NextRequest } from "next/server";
import { FOTO_KATEGORIJE, FORMATI, oznakaOglasa, PREDLOSCI, type Format, type Predlozak, type ZahtjevSlike } from "@/lib/objave";
import { PHOTO_SRC, SVG_PHOTOS, type PhotoKey } from "@/lib/photos";
import { slikaObjave } from "@/lib/slikaObjave";

/**
 * Slika za objavu na društvenim mrežama (Marketing → Objave za društvene mreže).
 * POST JSON (ZahtjevSlike iz lib/objave.ts): logo firme i vlastiti predložak šalju se kao data URL,
 * jer u demo verziji žive samo u pregledniku. GET s parametrima u adresi radi za jednostavne slike bez loga firme.
 * Dodaj &preuzmi=1 (ili "preuzmi": true) za preuzimanje fajla.
 */

const SLIKA = /^data:image\/(png|jpeg|svg\+xml);base64,[A-Za-z0-9+/=]+$/;
const MAX_SLIKA = 3_000_000;
const tekst = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");
const slikaIliNull = (v: unknown) => (typeof v === "string" && v.length < MAX_SLIKA && SLIKA.test(v) ? v : null);

function fotoZa(foto: unknown, kategorija: string): PhotoKey {
  const k = foto as PhotoKey;
  return typeof foto === "string" && (PHOTO_SRC[k] || SVG_PHOTOS[k]) ? k : (FOTO_KATEGORIJE[kategorija] ?? "glavna");
}

/** Provjera i čišćenje podataka iz zahtjeva (ništa se ne uzima zdravo za gotovo). */
function procitaj(x: Record<string, unknown>): ZahtjevSlike {
  const format: Format = typeof x.format === "string" && x.format in FORMATI ? (x.format as Format) : "facebook";
  const ids = [...PREDLOSCI.map((p) => p.id), "vlastiti"] as string[];
  let predlozak: Predlozak = typeof x.predlozak === "string" && ids.includes(x.predlozak) ? (x.predlozak as Predlozak) : "klasicni";
  const kategorija = tekst(x.kategorija, 40);
  const cijena = tekst(x.cijena, 30);

  const l = x.logo as { src?: unknown; omjer?: unknown } | null | undefined;
  const logoSrc = slikaIliNull(l?.src);
  const omjer = Number(l?.omjer);
  const logo = logoSrc && omjer > 0.1 && omjer < 20 ? { src: logoSrc, omjer } : null;

  const v = x.vlastiti as Record<string, unknown> | null | undefined;
  const vSlika = slikaIliNull(v?.slika);
  const vlastiti = vSlika
    ? {
        slika: vSlika,
        polozaj: (["dole", "gore", "centar"].includes(v!.polozaj as string) ? v!.polozaj : "dole") as "dole" | "gore" | "centar",
        podloga: (["tamna", "svijetla", "bez"].includes(v!.podloga as string) ? v!.podloga : "tamna") as "tamna" | "svijetla" | "bez",
        sFotografijom: v!.sFotografijom !== false,
      }
    : null;
  if (predlozak === "vlastiti" && !vlastiti) predlozak = "klasicni";

  return {
    format,
    predlozak,
    naslov: tekst(x.naslov, 120) || "Nekretnina",
    mjesto: tekst(x.mjesto, 60),
    cijena,
    oznaka: tekst(x.oznaka, 60) || oznakaOglasa(kategorija, cijena),
    foto: fotoZa(x.foto, kategorija),
    logo,
    vlastiti,
  };
}

/** Naziv fajla samo ASCII (zaglavlje ne smije imati č, ć, ž, š, đ). */
const imeFajla = (naslov: string, format: Format) =>
  `kvadrator-${naslov
    .toLowerCase()
    .replace(/[čć]/g, "c")
    .replace(/ž/g, "z")
    .replace(/š/g, "s")
    .replace(/đ/g, "dj")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60)}-${format}.png`;

async function odgovor(z: ZahtjevSlike, preuzmi: boolean) {
  const slika = await slikaObjave(z);
  if (preuzmi) slika.headers.set("Content-Disposition", `attachment; filename="${imeFajla(z.naslov, z.format)}"`);
  return slika;
}

export async function POST(request: NextRequest) {
  let x: Record<string, unknown>;
  try {
    x = await request.json();
  } catch {
    return new Response("Neispravan zahtjev.", { status: 400 });
  }
  return odgovor(procitaj(x), x.preuzmi === true);
}

export async function GET(request: NextRequest) {
  const q = Object.fromEntries(request.nextUrl.searchParams);
  // stari parametri: format=fb|ig
  const format = q.format === "ig" ? "instagram" : q.format === "fb" ? "facebook" : q.format;
  return odgovor(procitaj({ ...q, format, logo: null, vlastiti: null }), !!q.preuzmi);
}

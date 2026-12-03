/**
 * Puna stranica oglasa za oglase iz demo baze (oglasi objavljeni u profilu).
 * Demo oglas ima samo naslov, mjesto, cijenu, kategoriju i opis, pa se ostali podaci (glavni podaci,
 * atributi, mapa) uzimaju iz primjera oglasa iste kategorije i vrste.
 */
import type { Baza, DemoOglas, Korisnik } from "@/lib/auth/demo";
import type { CategoryId } from "@/lib/categories";
import { dosegOglasa, jeInterni, vidiHistoriju } from "@/lib/korisnici";
import { kategorijaIzNaslova } from "@/lib/kategorijaIzNaslova";
import { fotografijeOglasa } from "@/lib/objave";
import { OGLASI, type Oglas } from "@/lib/oglasi";
import { datumObjave, fmtDatum, rastaviCijenu } from "./Zavrseni";

const KATEGORIJE: Record<string, CategoryId> = {
  Stanovi: "stanovi",
  Kuće: "kuce",
  Zemljišta: "zemljista",
  "Poslovni prostori": "poslovni",
  Garaže: "garaze",
  "Apartmani za odmor": "odmor",
  Sobe: "sobe",
  "Turistički smještaj": "turisticki",
  "Luksuzne nekretnine": "luksuzne",
  "Investicione nekretnine": "investicione",
  Ostalo: "ostalo",
};


/** Javno vidljiv: aktivan i nije sakriven; prodan ili iznajmljen samo ako je prodavac izabrao da ostane javno s oznakom. */
export const jeJavan = (o: DemoOglas) => !o.sakriven && (o.zavrsen ? o.zavrsen.vrsta === "prodano" && !!o.zavrsen.javno : o.aktivan);

/** Oznaka preko fotografija i u naslovu javnog oglasa koji je prodan ili iznajmljen. */
export const oznakaZavrsenog = (o: DemoOglas) => (o.zavrsen?.vrsta === "prodano" && o.zavrsen.javno ? (rastaviCijenu(o.cijena).najam ? "Iznajmljeno" : "Prodano") : undefined);

/**
 * Prodavac ili interni korisnik Kvadratora. U firmi: svoje oglase (objavio, zatvorio ili zaključio) vidi svaki član;
 * aktivne oglase firme članovi s pristupom oglasima firme; završene oglase drugih samo uz dozvolu vlasnika (historija).
 */
export function vidiArhivu(k: Korisnik | null, o: DemoOglas) {
  if (!k) return false;
  if (jeInterni(k.sifra) || o.korisnikId === k.id || o.zavrsen?.korisnikId === k.id || o.zavrsen?.agentId === k.id) return true;
  if (!o.firmaId || o.firmaId !== k.firmaId) return false;
  return o.zavrsen ? vidiHistoriju(k) : dosegOglasa(k.sifra) === "firma";
}

export function oglasIzDemo(o: DemoOglas, b: Baza): Oglas {
  const cat = KATEGORIJE[kategorijaOglasa(o)] ?? "stanovi";
  const c = rastaviCijenu(o.cijena);
  const vrsta = c.najam ? "najam" : "prodaja";
  const uzor = OGLASI.find((x) => x.cat === cat && x.vrsta === vrsta) ?? OGLASI.find((x) => x.cat === cat) ?? OGLASI[0];
  const firma = o.firmaId ? b.firme.find((f) => f.id === o.firmaId) : null;
  const autor = b.korisnici.find((k) => k.id === o.korisnikId);
  const foto = fotografijeOglasa({ ...o, kategorija: kategorijaOglasa(o) }, 7);
  return {
    ...uzor,
    slug: o.id,
    code: o.id.toUpperCase(),
    catLabel: kategorijaOglasa(o),
    vrsta,
    vrstaLabel: c.najam ? (/noć/.test(o.cijena) ? "Najam po noći" : "Najam") : "Prodaja",
    title: o.naslov,
    location: o.mjesto,
    crumbCity: o.mjesto.split(",")[0].trim(),
    badges: [],
    photos: foto.map((k, i) => ({ k, alt: `${o.naslov}, fotografija ${i + 1}` })),
    photoCount: foto.length,
    description: o.opis?.trim() ? o.opis.split(/\n+/).filter(Boolean) : uzor.description,
    price: { main: o.cijena, sub: "", pin: o.cijena },
    advertiser: {
      name: firma?.naziv ?? autor?.ime ?? uzor.advertiser.name,
      role: firma ? "Agencija" : "Privatna osoba",
      phone: autor?.telefon || uzor.advertiser.phone,
      private: !firma,
    },
    published: fmtDatum(datumObjave(o)),
  };
}

/** Vrsta nekretnine: zapisana kategorija ili prepoznata iz naslova. */
export const kategorijaOglasa = (o: DemoOglas) => o.kategorija ?? kategorijaIzNaslova(o.naslov);

/** Tip oglasa po cijeni: "/mj." je najam, "/noć" najam po noći. */
export const tipOglasa = (o: DemoOglas) => (/\/noć/.test(o.cijena) ? "Najam po noći" : rastaviCijenu(o.cijena).najam ? "Najam" : "Prodaja");

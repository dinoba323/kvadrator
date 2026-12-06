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
import { fmtCijena, kategorijaJedinice, m2, poljaJedinice } from "@/lib/jedinice";
import { fotografijeJedinice, naslovOglasaJedinice, type ObjavljenaJedinica } from "@/lib/jediniceOglasnik";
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

/** Naziv polja tipa kao u obrascu za objavu ("Tip stana", "Vrsta prostora"…). */
const TIP_NAZIV: Partial<Record<CategoryId, string>> = { stanovi: "Tip stana", kuce: "Tip kuće", odmor: "Tip objekta", poslovni: "Vrsta prostora", garaze: "Vrsta" };

/**
 * Javni oglas jedinice projekta: isti prikaz kao svaki oglas, s podacima jedinice (vrsta oglasa, tip, detalji
 * kategorije, pogodnosti) i projekta (investitor, lokacija, rok). Mapa i okolina se uzimaju iz primjera kategorije.
 */
export function oglasIzJedinice(x: ObjavljenaJedinica, b: Baza): Oglas {
  const { p, j } = x;
  const cat = kategorijaJedinice(j);
  // jedinica tipa montažne kuće: proizvođač umjesto investitora, tip kuće umjesto projekta
  const mk = p.vrsta === "montazne";
  const vrsta = j.vrstaOglasa === "Prodaja" ? "prodaja" : "najam";
  const uzor = OGLASI.find((o) => o.cat === cat && o.vrsta === vrsta) ?? OGLASI.find((o) => o.cat === cat) ?? OGLASI[0];
  const firma = b.firme.find((f) => f.id === p.firmaId);
  const autor = b.korisnici.find((k) => k.id === p.korisnikId);
  const naslov = naslovOglasaJedinice(x);
  const foto = fotografijeJedinice(x);
  const cijena = fmtCijena(j);
  const povrsina = m2(j);
  const d = j.detalji;
  const polja = poljaJedinice(j.vrsta);
  const vrijednost = (id: string) => {
    const v = d[id];
    const pp = polja.find((q) => q.id === id);
    return v ? `${v}${pp?.vrsta === "broj" && pp.jedinica ? ` ${pp.jedinica}` : ""}` : "";
  };

  const keyFacts: Oglas["keyFacts"] = [{ icon: "area", value: `${povrsina.toLocaleString("de-DE")} m²`, sub: cat === "garaze" ? j.tip : "Površina" }];
  if (d.sobe) keyFacts.push({ icon: "rooms", value: d.sobe === "Garsonjera" ? "Garsonjera" : `${d.sobe} sobe`, sub: d.kupatila ? `${d.kupatila} kupatila` : "" });
  if (d.etaze) keyFacts.push({ icon: "floor", value: d.etaze === "1" ? "Prizemnica" : `${d.etaze} etaže`, sub: "" });
  if (d.sprat || d.nivo) keyFacts.push({ icon: "floor", value: d.sprat ? (/^\d+$/.test(d.sprat) ? `${d.sprat}. sprat` : d.sprat) : `Nivo ${d.nivo}`, sub: d.spratova ? `od ${d.spratova}` : "" });
  if (d.godina) keyFacts.push({ icon: "year", value: `${d.godina}.`, sub: d.stanje ?? "" });

  const groups: Oglas["groups"] = [
    {
      title: "Osnovno",
      open: true,
      rows: [
        { dt: "Šifra oglasa", dd: j.id.toUpperCase() },
        { dt: "Naslov", dd: naslov },
        { dt: "Vrsta oglasa", dd: j.vrstaOglasa },
        { dt: "Tip nekretnine", dd: j.vrsta },
        { dt: TIP_NAZIV[cat] ?? "Tip", dd: j.tip },
        { dt: "Cijena", dd: cijena },
        { dt: "Cijena po m²", dd: j.vrstaOglasa === "Prodaja" && povrsina ? `${Math.round(j.cijena / povrsina).toLocaleString("de-DE")} ${j.valuta}/m²` : "" },
      ].filter((r) => r.dd),
    },
    { title: "Detalji nekretnine", rows: polja.map((q) => ({ dt: q.naziv, dd: vrijednost(q.id) })).filter((r) => r.dd) },
    ...(j.pogodnosti.length ? [{ title: "Pogodnosti i oprema", rows: j.pogodnosti.map((q) => ({ dt: q, dd: "Da" })) }] : []),
    mk
      ? {
          title: "Tip kuće",
          rows: [
            { dt: "Tip kuće", dd: p.naziv },
            { dt: "Model", dd: j.oznaka },
            { dt: "Proizvođač", dd: firma?.naziv ?? "" },
            { dt: "Izložbena kuća ili proizvodnja", dd: p.lokacija },
            { dt: "Rok isporuke i montaže", dd: p.rok },
            { dt: "Stepen gotovosti", dd: p.specifikacije?.gotovost ?? "" },
            { dt: "Konstrukcija", dd: p.specifikacije?.konstrukcija ?? "" },
            { dt: "Garancija na konstrukciju (godina)", dd: p.specifikacije?.garancija ?? "" },
          ].filter((r) => r.dd),
        }
      : {
          title: "Projekat",
          rows: [
            { dt: "Projekat", dd: p.naziv },
            { dt: "Oznaka jedinice", dd: j.oznaka },
            { dt: "Investitor", dd: firma?.naziv ?? "" },
            { dt: "Lokacija", dd: p.lokacija },
            { dt: "Faza projekta", dd: p.status },
            { dt: "Rok useljenja", dd: p.rok },
          ].filter((r) => r.dd),
        },
  ];

  return {
    ...uzor,
    slug: j.id,
    code: j.id.toUpperCase(),
    catLabel: uzor.catLabel,
    vrsta,
    vrstaLabel: j.vrstaOglasa,
    title: naslov,
    location: p.lokacija,
    crumbCity: p.lokacija.split(",").at(-1)!.trim(),
    badges: [mk ? "Montažna kuća" : "Novogradnja", p.naziv],
    photos: foto.map((k, i) => ({ k, alt: `${naslov}, fotografija ${i + 1}` })),
    photoCount: foto.length,
    keyFacts,
    description: j.opis?.trim() ? j.opis.split(/\n+/).filter(Boolean) : [mk ? `${naslov}, model ${j.oznaka} iz ponude tipa kuće ${p.naziv}.` : `${naslov}, jedinica ${j.oznaka} u projektu ${p.naziv} (${p.lokacija}).`, p.opis].filter(Boolean),
    groups,
    attrCount: groups.reduce((n, g) => n + g.rows.length, 0),
    price: { main: cijena, sub: "", pin: cijena },
    advertiser: { name: firma?.naziv ?? uzor.advertiser.name, role: mk ? "Proizvođač" : "Investitor", phone: autor?.telefon || uzor.advertiser.phone, private: false },
    published: fmtDatum(p.objavljen),
    uloga: mk ? "Proizvođač montažnih kuća, provjeren oglašivač" : "Investitor, provjeren oglašivač",
    mapArea: p.lokacija,
    istaknuto: [
      mk
        ? { icon: "building", title: "Montažna kuća", text: [`Tip kuće ${p.naziv}`, p.specifikacije?.gotovost, p.rok].filter(Boolean).join(". ") }
        : { icon: "building", title: "Novogradnja", text: `${p.naziv}, ${p.status.toLowerCase()}. ${p.rok}` },
      { icon: "key", title: mk ? `Model ${j.oznaka}` : `Jedinica ${j.oznaka}`, text: [j.tip, d.sprat && (/^\d+$/.test(d.sprat) ? `${d.sprat}. sprat` : d.sprat), `${povrsina.toLocaleString("de-DE")} m²`].filter(Boolean).join(", ") },
      ...(j.pogodnosti.length ? [{ icon: "star", title: "Pogodnosti", text: j.pogodnosti.slice(0, 5).join(", ") }] : []),
      { icon: "pin", title: "Lokacija", text: p.lokacija },
    ],
  };
}

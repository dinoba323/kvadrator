/**
 * DEMO sloj naloga: korisnici, firme, pozivi i oglasi čuvaju se u localStorage preglednika (bez servera i baze).
 * Svaka funkcija ovdje odgovara jednom pozivu budućeg backenda (npr. Supabase Auth + Postgres), pa se pri
 * povezivanju prave baze mijenja samo ovaj fajl, a stranice ostaju iste.
 *
 * Napomena: ovo NIJE sigurno za produkciju (podaci i lozinke su u pregledniku). Služi za prikaz toka i prava.
 */
import { jeFirma, rastavi, sifraTima, type Grupa, type Paket, type Sifra, type Uloga } from "@/lib/korisnici";
import type { PhotoKey } from "@/lib/photos";
import { INVESTITORI, type ProjekatInvestitora } from "@/lib/investitori";
import type { DodaciProjekta } from "@/lib/specifikacijeProjekta";
import { normalizujJedinicu, pocetneJedinice, preuzmiOdProjekta, uskladiSJedinicama, type Jedinica } from "@/lib/jedinice";
import { CIJENA_NA_UPIT, CIJENA_PAKETA, fmtKrediti, IZDVAJANJE, PAKETI_KREDITA, type VrstaTransakcije } from "@/lib/krediti";

export type Provider = "email" | "google" | "facebook";

export type Korisnik = {
  id: string;
  email: string;
  ime: string;
  telefon: string;
  sifra: Sifra;
  firmaId: string | null;
  provider: Provider;
  lozinka: string | null; // sha-256(sol + lozinka), null za Google/Facebook naloge
  blokiran: boolean;
  kreiran: string;
  demo?: boolean;
  /** Vlasnik firme dozvolio uvid u historijsku statistiku cijena (završeni oglasi). */
  vidiHistoriju?: boolean;
  /** Profilna slika (JPEG, kvadrat, smanjen u pregledniku). */
  slika?: string | null;
  adresa?: string;
  grad?: string;
  /** Regija (tržište: ba, hr, rs, me) u kojoj se korisnik registrovao; nakon prijave ide na njenu početnu. */
  trziste?: string;
};

/** Logo kao data URL (PNG, smanjen u pregledniku) i omjer širine i visine, za crtanje na slikama objava. */
export type Logo = { src: string; omjer: number };
export type Firma = { id: string; naziv: string; jib: string; adresa: string; grupa: Grupa | null; paket: Paket; logo?: Logo | null; /** Paket plaćen kreditima do (ISO). */ paketDo?: string | null };

/**
 * Vlastiti predložak za slike objava: pozadinska slika (JPEG, smanjen u pregledniku) koja se za svaku mrežu
 * izreže na njen format, plus gdje ide tekst, kakva mu je podloga i da li se prikazuje fotografija oglasa.
 * `ko` je firma (firme) ili korisnik (privatna lica).
 */
export type VlastitiPredlozak = {
  id: string;
  ko: string;
  naziv: string;
  slika: string;
  polozaj: "dole" | "gore" | "centar";
  podloga: "tamna" | "svijetla" | "bez";
  sFotografijom: boolean;
};
export type Poziv = { kod: string; email: string; firmaId: string; uloga: Uloga; kreiran: string };
export type DemoOglas = {
  id: string;
  naslov: string;
  mjesto: string;
  cijena: string;
  korisnikId: string;
  firmaId: string | null;
  aktivan: boolean;
  sakriven: boolean;
  /** Izdvojen (istaknut) do ovog datuma (ISO); nema ili u prošlosti = nije izdvojen. */
  izdvojenDo?: string | null;
  kategorija?: string;
  opis?: string;
  /** Fotografije redom kao na oglasu; bez njih se uzimaju fotografije po kategoriji (fotografijeOglasa). */
  fotografije?: PhotoKey[];
  /** Datum objave (ISO); stariji demo oglasi ga nemaju, pa se izvodi iz šifre oglasa. */
  objavljen?: string;
  /** Promjene cijene, redom; prva je objavljena cijena. */
  historijaCijena?: PromjenaCijene[];
  /** Prodan, iznajmljen, nije aktuelan ili obrisan: oglas prelazi u Završene oglase. */
  zavrsen?: Zavrsetak | null;
  /** Podaci iz obrasca za objavu (/novi-oglas); stariji demo oglasi ih nemaju. */
  objava?: PodaciObjave;
};

/** Ono što obrazac za objavu oglasa pamti osim naslova, mjesta i cijene. */
export type PodaciObjave = {
  vrstaOglasa: string;
  tip?: string;
  detalji: Record<string, string>;
  pogodnosti: string[];
  regija?: string;
  /** "Cijena na upit" (plaćeno kreditima): upisana cijena, koju kupci ne vide; na oglasu piše "Cijena na upit" */
  skrivenaCijena?: string;
  naselje?: string;
  adresa?: string;
  /** true: na oglasu se vidi tačna adresa i tačka na mapi; false: samo približna lokacija */
  tacnaLokacija: boolean;
  lat?: number;
  lng?: number;
  /** demo: fotografije se ne spremaju u localStorage, pamti se samo koliko ih je dodano */
  brojFotografija: number;
  marketing: string[];
};

export type PromjenaCijene = { datum: string; cijena: string; korisnikId?: string };

export type VrstaZavrsetka = "prodano" | "nije_aktuelan" | "obrisan";
export type Zavrsetak = {
  vrsta: VrstaZavrsetka;
  datum: string;
  /** Ko je zatvorio oglas. */
  korisnikId: string;
  razlog?: string;
  napomena?: string;
  /** Samo za prodano/iznajmljeno. */
  realizovanaCijena?: number;
  valuta?: string;
  kupac?: string;
  placanje?: string;
  izvorKupca?: string;
  /** Član tima koji je zaključio posao. */
  agentId?: string | null;
  provizija?: number | null;
  /** Samo za prodano/iznajmljeno: oglas ostaje javno dostupan s oznakom "Prodano" / "Iznajmljeno" preko fotografija. */
  javno?: boolean;
};

export type StatusLeada = "novi" | "kontaktiran" | "zatvoren";
/** Obrada upita s društvenih mreža (sami upiti su demo, izvedeni iz oglasa firme). */
export type ObradaLeada = { status: StatusLeada; agentId: string | null };

/** Jedno izdvajanje oglasa; `ko` je firma (firme s timom) ili korisnik, radi brojanja besplatnih izdvajanja u mjesecu. */
export type Izdvajanje = { ko: string; oglasId: string; datum: string; dana: number; besplatno: boolean };

/** Promjena stanja kredita; `ko` je novčanik (firma s timom ili korisnik), `iznos` pozitivan (uplata) ili negativan (potrošnja). */
export type Transakcija = {
  id: string;
  ko: string;
  korisnikId: string;
  datum: string;
  iznos: number;
  vrsta: VrstaTransakcije;
  opis: string;
  oglasId?: string;
};

/** Spremljeni oglas: kopija podataka s kartice u trenutku spremanja (oglas se prikazuje i ako se kasnije promijeni). */
export type SpremljeniOglas = {
  slug: string;
  title: string;
  loc: string;
  /** Prodaja, Najam, ... */
  vrsta: string;
  /** Vrsta nekretnine: Stanovi, Kuće, ... */
  kategorija: string;
  m2: number;
  povrsina?: string;
  price: string;
  oldPrice?: string;
  dana: number;
  photos: PhotoKey[];
  /** adresa stranice kad nije /oglas/[slug] (projekat, model montažne kuće, javna prodaja) */
  href?: string;
  spremljen: string;
};

/** Jedna poruka u razgovoru; `od` je korisnik ili null (posjetilac bez naloga, upit s forme na oglasu). */
export type PorukaRazgovora = { id: string; od: string | null; tekst: string; datum: string };

/**
 * Razgovor uz oglas: upit kupca i odgovori oglašivača. Primalac je vlasnik oglasa (`vlasnikId`), a kad oglas
 * pripada firmi (`firmaId`) upit vidi i tim firme (po pravima uloge) i može ga dodijeliti agentu.
 * Podaci oglasa su kopija u trenutku upita (oglas se kasnije može promijeniti ili ukloniti).
 */
export type Razgovor = {
  id: string;
  oglas: { slug: string; naslov: string; mjesto: string; cijena: string; href: string; foto?: PhotoKey };
  /** Oglas iz profila (demo baza); null za primjere oglasa. */
  oglasId: string | null;
  vlasnikId: string;
  firmaId: string | null;
  /** Kupac: prijavljeni korisnik ili posjetilac s kontaktom. */
  kupacId: string | null;
  kupacIme: string;
  kupacKontakt: string;
  agentId: string | null;
  poruke: PorukaRazgovora[];
  /** Do kada je koji korisnik pročitao razgovor (ISO). */
  procitano: Record<string, string>;
  /** Oglašivač odgovorio izvan Kvadratora (telefonom, e-mailom): upit se vodi kao odgovoren. */
  odgovorenVani?: string | null;
  arhiviran?: Record<string, boolean>;
  kreiran: string;
};

export type Baza = {
  v: 1;
  korisnici: Korisnik[];
  firme: Firma[];
  pozivi: Poziv[];
  oglasi: DemoOglas[];
  resetKodovi: Record<string, string>;
  izdvajanja?: Izdvajanje[];
  leadovi?: Record<string, ObradaLeada>;
  predlosci?: VlastitiPredlozak[];
  /** Stanje kredita po novčaniku. */
  krediti?: Record<string, number>;
  transakcije?: Transakcija[];
  /** Spremljeni oglasi po korisniku (najnoviji prvi). */
  spremljeni?: Record<string, SpremljeniOglas[]>;
  /** Razgovori i upiti uz oglase (najnoviji prvi); bez polja se koriste početni demo razgovori. */
  razgovori?: Razgovor[];
  /**
   * Projekti investitora (novogradnja) i tipovi kuća proizvođača montažnih kuća, najnoviji prvi; bez polja se
   * koriste početni demo projekti.
   */
  projekti?: DemoProjekat[];
  /** Prva firma montažnih kuća (f-mk) je obrisala sve početne tipove kuća (stariji zapis; vidi bezTipovaFirme). */
  bezPocetnihTipova?: boolean;
  /** Firme montažnih kuća koje su obrisale sve svoje tipove kuća: početni tipovi im se ne dopunjuju ponovo. */
  bezTipovaFirme?: string[];
};

/** Projekat novogradnje koji firma vodi u Alatima (isti podaci kao na javnoj stranici investitora). */
export type DemoProjekat = Omit<ProjekatInvestitora, "slug"> & DodaciProjekta & {
  id: string;
  firmaId: string;
  korisnikId: string;
  objavljen: string;
  /** stanovi, apartmani, poslovni prostori, parking i garažna mjesta; broj stanova, prodano i "cijena od" se računaju iz njih */
  jedinice?: Jedinica[];
};

const KLJUC = "kvadrator-demo-baza";
const SESIJA = "kvadrator-demo-sesija";
const DOGADJAJ = "kvadrator-nalog";
const SOL = "kvadrator-demo:";

const id = () => Math.random().toString(36).slice(2, 10);
const sada = () => new Date().toISOString();
const norm = (e: string) => e.trim().toLowerCase();

async function hash(lozinka: string) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(SOL + lozinka));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
}

// ---------------------------------------------------------------------------------------------------------------
// Početni demo podaci: po jedan nalog za svaki tip, da se sajt može isprobati iz ugla svakog tipa.

function pocetna(): Baza {
  const firme: Firma[] = [
    { id: "f-pro", naziv: "Gradnja Promet d.o.o.", jib: "4200000000011", adresa: "Zmaja od Bosne 7, Sarajevo", grupa: null, paket: "osnovni" },
    { id: "f-a", naziv: "Kvadrat Nekretnine", jib: "4200000000028", adresa: "Ferhadija 12, Sarajevo", grupa: "A", paket: "standard" },
    { id: "f-i", naziv: "Banka Primjer d.d.", jib: "4200000000035", adresa: "Maršala Tita 2, Sarajevo", grupa: "I", paket: "premium" },
    { id: "f-n", naziv: "Horizont Invest", jib: "4200000000042", adresa: "Bulevar 15, Mostar", grupa: "N", paket: "standard" },
    { id: "f-mk", naziv: "Drvo Kuće d.o.o.", jib: "4200000000059", adresa: "Industrijska 3, Banja Luka", grupa: "MK", paket: "osnovni" },
    { id: "f-mk2", naziv: "Brvnare Prenj d.o.o.", jib: "4200000000066", adresa: "Ostrožac bb, Konjic", grupa: "MK", paket: "osnovni" },
    { id: "f-mk3", naziv: "Modul Dom d.o.o.", jib: "4200000000073", adresa: "Butmirska cesta 20, Sarajevo", grupa: "MK", paket: "standard" },
    { id: "f-mk4", naziv: "Eko Gradnja d.o.o.", jib: "4200000000080", adresa: "Industrijska zona Bukva, Tešanj", grupa: "MK", paket: "osnovni" },
  ];
  const k = (sifra: Sifra, ime: string, email: string, firmaId: string | null = null): Korisnik => ({
    id: `u-${email.split("@")[0]}`,
    email,
    ime,
    telefon: "",
    sifra,
    firmaId,
    provider: "email",
    lozinka: null,
    blokiran: false,
    kreiran: "2026-11-01T09:00:00.000Z",
    demo: true,
  });
  const korisnici: Korisnik[] = [
    k("K_RK_0", "Amra Hodžić", "privatni@demo.kvadrator"),
    k("K_PRO_0", "Edin Mehić", "firma@demo.kvadrator", "f-pro"),
    k("K_PRO_A1", "Selma Begić", "agencija@demo.kvadrator", "f-a"),
    k("K_PRO_A2", "Nermin Kovač", "agencija-admin@demo.kvadrator", "f-a"),
    k("K_PRO_A3", "Lejla Đozić", "agent@demo.kvadrator", "f-a"),
    k("K_PRO_A4", "Tarik Softić", "agencija-sadrzaj@demo.kvadrator", "f-a"),
    k("K_PRO_I1", "Mirza Halilović", "institucija@demo.kvadrator", "f-i"),
    k("K_PRO_N1", "Ivana Marić", "novogradnja@demo.kvadrator", "f-n"),
    k("K_PRO_N3", "Damir Pašić", "prodaja@demo.kvadrator", "f-n"),
    k("K_PRO_MK1", "Goran Savić", "montazne@demo.kvadrator", "f-mk"),
    k("K_PRO_MK1", "Senad Ćosić", "brvnare@demo.kvadrator", "f-mk2"),
    k("K_PRO_MK1", "Lana Mujić", "modul@demo.kvadrator", "f-mk3"),
    k("K_PRO_MK1", "Adnan Hadžić", "eko@demo.kvadrator", "f-mk4"),
    k("K_ORG1", "Kvadrator Vlasnik", "vlasnik@demo.kvadrator"),
    k("K_ORG2", "Kvadrator Administrator", "admin@demo.kvadrator"),
    k("K_ORG3", "Kvadrator Demonstrator", "demonstrator@demo.kvadrator"),
    k("K_ORG4", "Kvadrator Podrška", "podrska@demo.kvadrator"),
    k("K_ORG5", "Kvadrator Interni", "interni@demo.kvadrator"),
  ];
  const o = (naslov: string, mjesto: string, cijena: string, korisnikId: string, firmaId: string | null = null): DemoOglas => ({
    id: `o-${id()}`,
    naslov,
    mjesto,
    cijena,
    korisnikId,
    firmaId,
    aktivan: true,
    sakriven: false,
  });
  const oglasi: DemoOglas[] = [
    o("Dvosoban stan, Grbavica", "Sarajevo", "245.000 KM", "u-privatni"),
    o("Poslovni prostor u prizemlju", "Sarajevo, Centar", "1.800 KM/mj.", "u-firma", "f-pro"),
    o("Trosoban stan s balkonom", "Sarajevo, Novo Sarajevo", "312.000 KM", "u-agencija", "f-a"),
    o("Kuća s okućnicom", "Ilidža", "398.000 KM", "u-agent", "f-a"),
    o("Garsonjera za najam", "Sarajevo, Centar", "650 KM/mj.", "u-agent", "f-a"),
    o("Stan u stečajnoj prodaji", "Zenica", "98.000 KM", "u-institucija", "f-i"),
    o("Rezidencija Horizont, stan A-12", "Mostar", "189.000 KM", "u-prodaja", "f-n"),
    o("Montažna kuća Alpina 110", "Banja Luka", "142.000 KM", "u-montazne", "f-mk"),
  ];
  return { v: 1, korisnici, firme, pozivi: [], oglasi, resetKodovi: {} };
}

// ---------------------------------------------------------------------------------------------------------------
// Čitanje i pisanje (s keširanim snimkom za useSyncExternalStore)

let sirovo: string | null = null;
let snimak: Baza | null = null;

export function baza(): Baza {
  const s = localStorage.getItem(KLJUC);
  if (s && s === sirovo && snimak) return snimak;
  if (!s) {
    const b = pocetna();
    upisi(b, false);
    return b;
  }
  sirovo = s;
  snimak = dopuniDemo(JSON.parse(s) as Baza);
  return snimak;
}

/** Demo firme i nalozi dodani poslije snimanja baze (npr. novi proizvođači montažnih kuća) dodaju se u bazu. */
function dopuniDemo(b: Baza): Baza {
  const p = pocetna();
  const firme = p.firme.filter((f) => !b.firme.some((x) => x.id === f.id));
  const korisnici = p.korisnici.filter((k) => !b.korisnici.some((x) => x.id === k.id || x.email === k.email));
  return firme.length || korisnici.length ? { ...b, firme: [...b.firme, ...firme], korisnici: [...b.korisnici, ...korisnici] } : b;
}

function upisi(b: Baza, javi = true) {
  const s = JSON.stringify(b);
  localStorage.setItem(KLJUC, s);
  sirovo = s;
  snimak = b;
  if (javi) window.dispatchEvent(new Event(DOGADJAJ));
}

function izmijeni(fn: (b: Baza) => void) {
  const b: Baza = structuredClone(baza());
  fn(b);
  upisi(b);
}

export function pretplati(cb: () => void) {
  const naStorage = (e: StorageEvent) => {
    if (e.key === KLJUC || e.key === SESIJA) cb();
  };
  window.addEventListener(DOGADJAJ, cb);
  window.addEventListener("storage", naStorage);
  return () => {
    window.removeEventListener(DOGADJAJ, cb);
    window.removeEventListener("storage", naStorage);
  };
}

export const sesijaId = () => localStorage.getItem(SESIJA);
function postaviSesiju(korisnikId: string | null) {
  if (korisnikId) localStorage.setItem(SESIJA, korisnikId);
  else localStorage.removeItem(SESIJA);
  window.dispatchEvent(new Event(DOGADJAJ));
}

export function trenutni(): Korisnik | null {
  const sid = sesijaId();
  if (!sid) return null;
  return baza().korisnici.find((k) => k.id === sid && !k.blokiran) ?? null;
}

// ---------------------------------------------------------------------------------------------------------------
// Prijava, registracija, lozinka

export type Rezultat<T = Korisnik> = { ok: true; data: T } | { ok: false; greska: string };
const greska = (g: string) => ({ ok: false as const, greska: g });

export async function prijava(email: string, lozinka: string): Promise<Rezultat> {
  const k = baza().korisnici.find((x) => x.email === norm(email));
  if (!k || !k.lozinka || k.lozinka !== (await hash(lozinka))) {
    if (k && !k.lozinka && k.provider !== "email") return greska(`Ovaj nalog koristi prijavu preko ${k.provider === "google" ? "Googlea" : "Facebooka"}.`);
    return greska("Pogrešan email ili lozinka.");
  }
  if (k.blokiran) return greska("Nalog je blokiran. Obratite se korisničkoj podršci.");
  postaviSesiju(k.id);
  return { ok: true, data: k };
}

/** Brza prijava na demo nalog (bez lozinke), samo za isprobavanje tipova korisnika. */
export function prijavaDemo(korisnikId: string): Rezultat {
  const k = baza().korisnici.find((x) => x.id === korisnikId && x.demo);
  if (!k) return greska("Demo nalog ne postoji.");
  if (k.blokiran) return greska("Nalog je blokiran. Obratite se korisničkoj podršci.");
  postaviSesiju(k.id);
  return { ok: true, data: k };
}

/**
 * Prijava preko Googlea ili Facebooka (simulirano: u pravoj verziji email dolazi od Googlea/Facebooka).
 * Postojeći nalog se odmah prijavljuje; za novi se vraća `novi`, pa korisnik nastavlja registraciju (izbor tipa).
 */
export function prijavaDrustvena(provider: Exclude<Provider, "email">, email: string): Rezultat<{ novi: boolean }> {
  const e = norm(email);
  if (!/^\S+@\S+\.\S+$/.test(e)) return greska("Unesite ispravnu email adresu.");
  const k = baza().korisnici.find((x) => x.email === e);
  if (!k) return { ok: true, data: { novi: true } };
  if (k.blokiran) return greska("Nalog je blokiran. Obratite se korisničkoj podršci.");
  postaviSesiju(k.id);
  return { ok: true, data: { novi: false } };
}

export type PodaciRegistracije = {
  sifra: Sifra;
  ime: string;
  email: string;
  telefon: string;
  lozinka: string | null;
  provider: Provider;
  firma?: { naziv: string; jib: string; adresa: string };
  pozivKod?: string;
  trziste?: string;
};

export async function registracija(p: PodaciRegistracije): Promise<Rezultat> {
  const b = baza();
  const email = norm(p.email);
  if (!p.ime.trim()) return greska("Unesite ime i prezime.");
  if (!/^\S+@\S+\.\S+$/.test(email)) return greska("Unesite ispravnu email adresu.");
  if (b.korisnici.some((k) => k.email === email)) return greska("Nalog s ovom email adresom već postoji. Prijavite se.");
  if (p.provider === "email" && (!p.lozinka || p.lozinka.length < 8)) return greska("Lozinka mora imati najmanje 8 znakova.");

  let sifra = p.sifra;
  let firmaId: string | null = null;
  const novaFirma: Firma[] = [];

  if (p.pozivKod) {
    // član tima: tip i firma dolaze iz poziva
    const poz = b.pozivi.find((x) => x.kod === p.pozivKod);
    if (!poz) return greska("Poziv nije pronađen ili je već iskorišten.");
    const f = b.firme.find((x) => x.id === poz.firmaId);
    if (!f?.grupa) return greska("Firma iz poziva više ne postoji.");
    sifra = sifraTima(f.grupa, poz.uloga);
    firmaId = f.id;
  } else if (jeFirma(sifra)) {
    // ko registruje firmu postaje njen vlasnik; svi ostali članovi dolaze pozivom
    const t = rastavi(sifra);
    if (t && t.uloga !== 1) return greska("Članovi tima se registruju preko poziva vlasnika firme.");
    const f = p.firma;
    if (!f?.naziv.trim()) return greska("Unesite naziv firme.");
    if (!/^\d{12,13}$/.test(f.jib.replace(/\s/g, ""))) return greska("ID broj (JIB) ima 12 ili 13 cifara.");
    firmaId = `f-${id()}`;
    novaFirma.push({ id: firmaId, naziv: f.naziv.trim(), jib: f.jib.replace(/\s/g, ""), adresa: f.adresa.trim(), grupa: t?.grupa ?? null, paket: "osnovni" });
  } else if (sifra !== "K_RK_0") {
    return greska("Odaberite vrstu korisnika.");
  }

  const k: Korisnik = {
    id: `u-${id()}`,
    email,
    ime: p.ime.trim(),
    telefon: p.telefon.trim(),
    sifra,
    firmaId,
    provider: p.provider,
    lozinka: p.provider === "email" && p.lozinka ? await hash(p.lozinka) : null,
    blokiran: false,
    kreiran: sada(),
    trziste: p.trziste,
  };
  izmijeni((x) => {
    x.firme.push(...novaFirma);
    x.korisnici.push(k);
    if (p.pozivKod) x.pozivi = x.pozivi.filter((z) => z.kod !== p.pozivKod);
  });
  postaviSesiju(k.id);
  return { ok: true, data: k };
}

export function odjava() {
  postaviSesiju(null);
}

/** Zahtjev za novu lozinku. U demo verziji kod se vraća na ekran (u pravoj verziji stiže emailom). */
export function zatraziReset(email: string): Rezultat<{ kod: string | null }> {
  const e = norm(email);
  const k = baza().korisnici.find((x) => x.email === e);
  // isti odgovor i kad nalog ne postoji, da se ne otkriva ko je registrovan
  if (!k || k.provider !== "email") return { ok: true, data: { kod: null } };
  const kod = String(Math.floor(100000 + Math.random() * 900000));
  izmijeni((b) => {
    b.resetKodovi[e] = kod;
  });
  return { ok: true, data: { kod } };
}

export async function postaviNovuLozinku(email: string, kod: string, lozinka: string): Promise<Rezultat<null>> {
  const e = norm(email);
  if (baza().resetKodovi[e] !== kod.trim()) return greska("Kod nije ispravan.");
  if (lozinka.length < 8) return greska("Lozinka mora imati najmanje 8 znakova.");
  const h = await hash(lozinka);
  izmijeni((b) => {
    const k = b.korisnici.find((x) => x.email === e);
    if (k) k.lozinka = h;
    delete b.resetKodovi[e];
  });
  return { ok: true, data: null };
}

// ---------------------------------------------------------------------------------------------------------------
// Profil i tim

export function azurirajProfil(korisnikId: string, p: { ime: string; telefon: string; adresa?: string; grad?: string }): Rezultat<null> {
  if (!p.ime.trim()) return greska("Unesite ime i prezime.");
  izmijeni((b) => {
    const k = b.korisnici.find((x) => x.id === korisnikId);
    if (k) Object.assign(k, { ime: p.ime.trim(), telefon: p.telefon.trim(), adresa: p.adresa?.trim() ?? k.adresa, grad: p.grad?.trim() ?? k.grad });
  });
  return { ok: true, data: null };
}

export function azurirajFirmu(firmaId: string, p: { naziv: string; adresa: string }): Rezultat<null> {
  if (!p.naziv.trim()) return greska("Unesite naziv firme.");
  izmijeni((b) => {
    const f = b.firme.find((x) => x.id === firmaId);
    if (f) Object.assign(f, { naziv: p.naziv.trim(), adresa: p.adresa.trim() });
  });
  return { ok: true, data: null };
}

export function pozovi(firmaId: string, email: string, uloga: Uloga, limitTima: number): Rezultat<Poziv> {
  const b = baza();
  const e = norm(email);
  if (!/^\S+@\S+\.\S+$/.test(e)) return greska("Unesite ispravnu email adresu.");
  if (uloga === 1) return greska("Firma ima jednog vlasnika.");
  if (b.korisnici.some((k) => k.email === e)) return greska("Korisnik s ovom email adresom već ima nalog.");
  if (b.pozivi.some((z) => z.email === e && z.firmaId === firmaId)) return greska("Ova osoba je već pozvana.");
  const clanova = b.korisnici.filter((k) => k.firmaId === firmaId).length + b.pozivi.filter((z) => z.firmaId === firmaId).length;
  if (clanova >= limitTima) return greska(`Paket dozvoljava najviše ${limitTima} članova tima (uključujući poslane pozive).`);
  const poz: Poziv = { kod: id() + id(), email: e, firmaId, uloga, kreiran: sada() };
  izmijeni((x) => {
    x.pozivi.push(poz);
  });
  return { ok: true, data: poz };
}

export function otkaziPoziv(kod: string) {
  izmijeni((b) => {
    b.pozivi = b.pozivi.filter((z) => z.kod !== kod);
  });
}

export function promijeniUloguClana(korisnikId: string, uloga: Uloga): Rezultat<null> {
  if (uloga === 1) return greska("Firma ima jednog vlasnika.");
  izmijeni((b) => {
    const k = b.korisnici.find((x) => x.id === korisnikId);
    const t = k && rastavi(k.sifra);
    if (k && t && t.uloga !== 1) k.sifra = sifraTima(t.grupa, uloga);
  });
  return { ok: true, data: null };
}

/** Uklanjanje iz tima: nalog ostaje, ali postaje privatno lice bez pristupa oglasima firme. */
export function ukloniIzTima(korisnikId: string) {
  izmijeni((b) => {
    const k = b.korisnici.find((x) => x.id === korisnikId);
    if (k && rastavi(k.sifra)?.uloga !== 1) Object.assign(k, { sifra: "K_RK_0", firmaId: null });
  });
}

export const nadjiPoziv = (kod: string) => {
  const b = baza();
  const poz = b.pozivi.find((z) => z.kod === kod);
  return poz ? { poziv: poz, firma: b.firme.find((f) => f.id === poz.firmaId) ?? null } : null;
};

// ---------------------------------------------------------------------------------------------------------------
// Projekti investitora (Alati → Projekti)

/** Proizvođači montažnih kuća u demo bazi: vlasnik naloga, gradnja i izvedeni objekti koje tipovi dobijaju. */
const PROIZVODJACI_DEMO: Record<string, { korisnikId: string; konstrukcija: string; fasada: string; slogan: string; izvedeni: { naziv: string; lokacija: string; godina: number; photo: PhotoKey }[] }> = {
  "f-mk": {
    korisnikId: "u-montazne",
    konstrukcija: "Drvena skeletna (okvirna)",
    fasada: "Kombinovana (drvo i žbuka)",
    slogan: "Vaša kuća za 90 dana",
    izvedeni: [
      { naziv: "Porodična kuća", lokacija: "Lauš, Banja Luka", godina: 2024, photo: "ulaz-kuca" },
      { naziv: "Kuća za odmor", lokacija: "Kozara", godina: 2023, photo: "brezuljci" },
      { naziv: "Porodična kuća", lokacija: "Laktaši", godina: 2022, photo: "polje" },
    ],
  },
  "f-mk2": {
    korisnikId: "u-brvnare",
    konstrukcija: "Brvnara",
    fasada: "Drvena obloga",
    slogan: "Toplina pravog drveta",
    izvedeni: [
      { naziv: "Kuća za odmor", lokacija: "Borci, Konjic", godina: 2024, photo: "brezuljci" },
      { naziv: "Planinska kuća", lokacija: "Bjelašnica", godina: 2023, photo: "dolina" },
      { naziv: "Porodična kuća", lokacija: "Jablanica", godina: 2021, photo: "ulaz-kuca" },
    ],
  },
  "f-mk3": {
    korisnikId: "u-modul",
    konstrukcija: "Lagana čelična konstrukcija",
    fasada: "Fasadne ploče",
    slogan: "Moderna kuća za 100 dana",
    izvedeni: [
      { naziv: "Porodična kuća", lokacija: "Butmir, Sarajevo", godina: 2024, photo: "bijele-kuce" },
      { naziv: "Kućni ured", lokacija: "Ilidža", godina: 2023, photo: "stan-police" },
      { naziv: "Porodična kuća", lokacija: "Vogošća", godina: 2022, photo: "dvoriste" },
    ],
  },
  "f-mk4": {
    korisnikId: "u-eko",
    konstrukcija: "Masivno drvo (CLT)",
    fasada: "Žbuka na fasadnoj ploči",
    slogan: "Kuća koja troši malo energije",
    izvedeni: [
      { naziv: "Pasivna kuća", lokacija: "Tešanj", godina: 2024, photo: "polje" },
      { naziv: "Porodična kuća", lokacija: "Doboj", godina: 2023, photo: "stan-boravak" },
      { naziv: "Bungalov", lokacija: "Maglaj", godina: 2022, photo: "plaza" },
    ],
  },
};

/** Demo vizualizacija, specifikacije i marketing početnih projekata. */
function pocetniDodaci(p: ProjekatInvestitora, firmaId?: string): DodaciProjekta {
  if (p.vrsta === "montazne") {
    const pr = PROIZVODJACI_DEMO[firmaId ?? ""] ?? PROIZVODJACI_DEMO["f-mk"];
    const inv = INVESTITORI.find((i) => i.firmaId === firmaId);
    return {
      galerija: [p.photo, "dvoriste", "stan-boravak", "stan-dnevni", "kuhinja"],
      specifikacije: {
        konstrukcija: pr.konstrukcija,
        fasada: pr.fasada,
        krov: p.spratova > 1 ? "Dvovodni" : "Ravni",
        stolarija: "PVC, troslojno staklo",
        grijanje: "Podno grijanje, toplotna pumpa",
        energetski: "A+",
        gotovost: "Ključ u ruke",
        montaza: (/(\d+)/.exec(p.rok) ?? ["", "90"])[1],
        garancija: "30",
      },
      oprema: ["Toplotna pumpa", "Podno grijanje", "Natkrivena terasa", "Prilagodba projekta po želji"],
      marketing: { slogan: p.izdvojen ? pr.slogan : "", ured: p.lokacija, telefon: inv?.telefon ?? "", email: inv?.email ?? "" },
      varijacije: [
        { naziv: "Osnovna izvedba", opis: "Fasada od žbuke, PVC stolarija u bijeloj boji, pokrov prema projektu.", photo: p.photo },
        { naziv: "Drvena fasada", opis: "Fasada obložena drvom ariša, ALU stolarija u antracit boji.", photo: "bijele-kuce", doplata: "6.500 KM" },
        { naziv: "Nadstrešnica za auto", opis: "Natkriveno parking mjesto uz kuću, u istoj konstrukciji i s istim krovom.", photo: "dvoriste", doplata: "4.800 KM" },
      ],
      izvedeni: p.status === "U ponudi" ? pr.izvedeni : [],
    };
  }
  return {
    galerija: [p.photo, "stan-dnevni", "stan-balkon", "stan-trpezarija", "kupaonica2"],
    specifikacije: {
      konstrukcija: "Armiranobetonska skeletna",
      fasada: "ETICS, kamena vuna",
      stolarija: "PVC, troslojno staklo",
      grijanje: "Centralno (gradsko)",
      hladjenje: "Priprema za klima uređaje",
      podovi: "Hrastov parket",
      energetski: "A",
      liftovi: p.spratova > 6 ? "2" : "1",
      garaza: String(Math.round(p.stanova * 0.4)),
    },
    oprema: ["Video nadzor", "Interfon s kamerom", "Ostave za stanove", "Pristup za invalide"],
    marketing: p.zavrsen ? {} : { slogan: p.izdvojen ? "Živite iznad grada" : "", ured: "Zmaja od Bosne 12, Sarajevo", telefon: "+387 33 000 000", email: "prodaja@horizont-invest.ba" },
  };
}

/** Početni projekti demo firmi: projekti investitora povezanih s firmom (lib/investitori.ts, polje firmaId). */
function pocetniProjekti(): DemoProjekat[] {
  return INVESTITORI.flatMap((inv) =>
    inv.firmaId
      ? inv.projekti.map((izvor) => {
          const { slug, ...ostalo } = izvor;
          const p: DemoProjekat = { ...ostalo, id: `p-${slug}`, firmaId: inv.firmaId!, korisnikId: inv.vrsta === "montazne" ? (PROIZVODJACI_DEMO[inv.firmaId!]?.korisnikId ?? "u-montazne") : "u-novogradnja", objavljen: "2026-10-01T09:00:00.000Z", jedinice: [], ...pocetniDodaci(izvor, inv.firmaId) };
          p.jedinice = pocetneJedinice(izvor).map((j) => preuzmiOdProjekta(j, p));
          uskladiSJedinicama(p, p.jedinice!);
          return p;
        })
      : [],
  );
}

let pocetni: DemoProjekat[] | undefined;
/** Projekat sačuvan prije jedinica dobija početne jedinice iz demo podataka; stariji zapis jedinica se dopunjava. */
function saJedinicama(p: DemoProjekat): DemoProjekat {
  // tip kuće sačuvan prije varijacija i izvedenih objekata dobija ih iz početnih podataka
  if (p.vrsta === "montazne" && !p.varijacije) {
    const izvor = (pocetni ??= pocetniProjekti()).find((x) => x.id === p.id);
    if (izvor) p = { ...p, varijacije: izvor.varijacije, izvedeni: izvor.izvedeni };
  }
  // jedinice sačuvane u starijem obliku (bez detalja oglasa) prelaze u isti oblik kao oglas, a podaci jednaki
  // specifikacijama projekta prelaze na projekat (jedinica ih nasljeđuje)
  if (p.jedinice) return { ...p, jedinice: p.jedinice.map((j) => preuzmiOdProjekta(normalizujJedinicu(j), p)) };
  const izvor = (pocetni ??= pocetniProjekti()).find((x) => x.id === p.id);
  if (!izvor?.jedinice) return p;
  const s = { ...p, jedinice: structuredClone(izvor.jedinice).map((j) => preuzmiOdProjekta(j, p)) };
  uskladiSJedinicama(s, s.jedinice);
  return s;
}

/** Svi projekti svih firmi (za oglasnik: slobodne jedinice su oglasi u svojim kategorijama). */
export function sviProjekti(b: Baza) {
  return projektiBaze(b).map(saJedinicama);
}

/**
 * Projekti iz baze, a bez zapisa početni projekti. Baza sačuvana prije tipova montažnih kuća dobija početne tipove
 * (osim ako ih je firma već sve obrisala).
 */
function projektiBaze(b: Baza): DemoProjekat[] {
  if (!b.projekti) return pocetniProjekti();
  // tipovi kuća se dopunjuju po firmi: firma bez ijednog tipa u bazi dobija početne, osim ako ih je sama obrisala
  const bez = new Set([...(b.bezTipovaFirme ?? []), ...(b.bezPocetnihTipova ? ["f-mk"] : [])]);
  const imaju = new Set(b.projekti.filter((p) => p.vrsta === "montazne").map((p) => p.firmaId));
  const dodatni = pocetniProjekti().filter((p) => p.vrsta === "montazne" && !imaju.has(p.firmaId) && !bez.has(p.firmaId));
  return dodatni.length ? [...b.projekti, ...dodatni] : b.projekti;
}

/** Početni projekti firme (bez demo baze: na serveru i prije učitavanja naloga). */
export function pocetniProjektiFirme(firmaId: string) {
  return (pocetni ??= pocetniProjekti()).filter((p) => p.firmaId === firmaId);
}

export function projektiFirme(b: Baza, firmaId: string) {
  return projektiBaze(b).filter((p) => p.firmaId === firmaId).map(saJedinicama);
}

/** Izmjena projekata; izdvojen može biti samo jedan projekat firme, pa novi izdvojeni skida oznaku s ostalih. */
function izmijeniProjekte(fn: (lista: DemoProjekat[]) => DemoProjekat | void) {
  izmijeni((b) => {
    const lista = (b.projekti = projektiBaze(b).map(saJedinicama));
    const izdvojen = fn(lista);
    if (izdvojen?.izdvojen) for (const p of lista) if (p.firmaId === izdvojen.firmaId && p.id !== izdvojen.id) p.izdvojen = false;
  });
}

export type PodaciProjekta = Omit<DemoProjekat, "id" | "firmaId" | "korisnikId" | "objavljen">;

export function dodajProjekat(firmaId: string, korisnikId: string, p: PodaciProjekta) {
  izmijeniProjekte((lista) => {
    const novi: DemoProjekat = { jedinice: [], ...p, id: `p-${id()}`, firmaId, korisnikId, objavljen: sada() };
    lista.unshift(novi);
    return novi;
  });
}

export function postaviProjekat(projekatId: string, p: Partial<PodaciProjekta>) {
  izmijeniProjekte((lista) => {
    const x = lista.find((y) => y.id === projekatId);
    if (!x) return;
    Object.assign(x, p);
    // brojke iz jedinica imaju prednost pred upisanim
    if (x.jedinice) uskladiSJedinicama(x, x.jedinice);
    return x;
  });
}

/** Izmjena jedinica jednog projekta; nakon nje se brojke projekta ponovo računaju iz jedinica. */
function izmijeniJedinice(projekatId: string, fn: (jedinice: Jedinica[]) => void) {
  izmijeniProjekte((lista) => {
    const p = lista.find((x) => x.id === projekatId);
    if (!p) return;
    fn((p.jedinice ??= []));
    uskladiSJedinicama(p, p.jedinice);
  });
}

/** Dodaje jednu ili više jedinica (npr. niz garažnih mjesta), na kraj liste. */
export function dodajJedinice(projekatId: string, nove: Omit<Jedinica, "id">[]) {
  izmijeniJedinice(projekatId, (l) => {
    for (const j of nove) l.push({ ...j, id: `j-${id()}` });
  });
}

export function postaviJedinicu(projekatId: string, jedinicaId: string, p: Partial<Omit<Jedinica, "id">>) {
  izmijeniJedinice(projekatId, (l) => {
    const j = l.find((x) => x.id === jedinicaId);
    if (j) Object.assign(j, p);
  });
}

export function obrisiJedinicu(projekatId: string, jedinicaId: string) {
  izmijeniJedinice(projekatId, (l) => {
    const i = l.findIndex((x) => x.id === jedinicaId);
    if (i >= 0) l.splice(i, 1);
  });
}

export function obrisiProjekat(projekatId: string) {
  izmijeni((b) => {
    const lista = projektiBaze(b);
    const p = lista.find((x) => x.id === projekatId);
    // firma je obrisala svoj posljednji tip kuće: početni tipovi joj se više ne dopunjuju
    if (p?.vrsta === "montazne" && !lista.some((x) => x.vrsta === "montazne" && x.firmaId === p.firmaId && x.id !== projekatId)) b.bezTipovaFirme = [...new Set([...(b.bezTipovaFirme ?? []), p.firmaId])];
    b.projekti = lista.filter((p) => p.id !== projekatId);
  });
}

// ---------------------------------------------------------------------------------------------------------------
// Oglasi (samo koliko treba za "Moji oglasi" i ograničenja paketa)

export function dodajOglas(o: Omit<DemoOglas, "id" | "aktivan" | "sakriven">) {
  izmijeni((b) => {
    b.oglasi.unshift({ ...o, id: `o-${id()}`, aktivan: true, sakriven: false, objavljen: sada(), historijaCijena: [{ datum: sada(), cijena: o.cijena }] });
  });
}
export function postaviOglas(oglasId: string, p: Partial<Pick<DemoOglas, "aktivan" | "sakriven" | "naslov">>) {
  izmijeni((b) => {
    const o = b.oglasi.find((x) => x.id === oglasId);
    if (o) Object.assign(o, p);
  });
}
/** Broj izdvajanja koja je `ko` (firma ili korisnik) iskoristio besplatno u tekućem mjesecu. */
export function besplatnihOvogMjeseca(b: Baza, ko: string) {
  const mj = new Date().toISOString().slice(0, 7);
  return (b.izdvajanja ?? []).filter((x) => x.ko === ko && x.besplatno && x.datum.startsWith(mj)).length;
}

export const jeIzdvojen = (o: DemoOglas) => !!o.izdvojenDo && o.izdvojenDo > sada();

/**
 * Izdvajanje oglasa na `dana` dana. Ako je ostalo besplatnih izdvajanja iz paketa, koristi se besplatno;
 * inače je plaćeno (u demo verziji bez naplate, u pravoj verziji ide kroz plaćanje).
 */
/** Izdvajanje: prvo besplatna izdvajanja iz paketa, zatim plaćanje kreditima iz novčanika `ko`. */
export function izdvojiOglas(oglasId: string, dana: number, ko: string, besplatnihUPaketu: number, korisnikId: string): Rezultat<{ besplatno: boolean; krediti: number }> {
  const b = baza();
  const o = b.oglasi.find((x) => x.id === oglasId);
  if (!o) return greska("Oglas nije pronađen.");
  if (!o.aktivan || o.sakriven) return greska("Izdvojiti se može samo aktivan oglas.");
  const cijena = IZDVAJANJE.find((x) => x.dana === dana)?.krediti;
  if (cijena === undefined) return greska("Nepoznato trajanje izdvajanja.");
  const besplatno = besplatnihOvogMjeseca(b, ko) < besplatnihUPaketu;
  const naplata = besplatno ? 0 : cijena;
  if (naplata > stanjeKredita(b, ko)) return greska(`Nemate dovoljno kredita: izdvajanje košta ${fmtKrediti(naplata)}, a na stanju je ${fmtKrediti(stanjeKredita(b, ko))}.`);
  const od = jeIzdvojen(o) ? new Date(o.izdvojenDo!) : new Date();
  od.setDate(od.getDate() + dana);
  izmijeni((x) => {
    const y = x.oglasi.find((z) => z.id === oglasId)!;
    y.izdvojenDo = od.toISOString();
    (x.izdvajanja ??= []).push({ ko, oglasId, datum: sada(), dana, besplatno });
    if (naplata) knjizi(x, { ko, korisnikId, iznos: -naplata, vrsta: "izdvajanje", opis: `Izdvajanje na ${dana} dana: ${y.naslov}`, oglasId });
  });
  return { ok: true, data: { besplatno, krediti: naplata } };
}

/** "Cijena na upit" na oglasu: jednokratno CIJENA_NA_UPIT kredita iz novčanika `ko`. */
export function naplatiCijenuNaUpit(oglasId: string, ko: string, korisnikId: string): Rezultat<{ krediti: number }> {
  const b = baza();
  const o = b.oglasi.find((x) => x.id === oglasId);
  if (!o) return greska("Oglas nije pronađen.");
  if (CIJENA_NA_UPIT > stanjeKredita(b, ko))
    return greska(`Nemate dovoljno kredita: cijena na upit košta ${fmtKrediti(CIJENA_NA_UPIT)}, a na stanju je ${fmtKrediti(stanjeKredita(b, ko))}.`);
  izmijeni((x) => knjizi(x, { ko, korisnikId, iznos: -CIJENA_NA_UPIT, vrsta: "cijenaNaUpit", opis: `Cijena na upit: ${o.naslov}`, oglasId }));
  return { ok: true, data: { krediti: CIJENA_NA_UPIT } };
}

// ---------------------------------------------------------------------------------------------------------------
// Krediti

export const stanjeKredita = (b: Baza, ko: string) => b.krediti?.[ko] ?? 0;

function knjizi(b: Baza, t: Omit<Transakcija, "id" | "datum">) {
  (b.krediti ??= {})[t.ko] = (b.krediti[t.ko] ?? 0) + t.iznos;
  (b.transakcije ??= []).unshift({ ...t, id: `t-${id()}`, datum: sada() });
}

/** Kupovina paketa kredita. Demo: plaćanje (kartica, uplatnica) se povezuje kasnije, krediti se dodaju odmah. */
export function kupiKredite(ko: string, korisnikId: string, paketId: string): Rezultat<{ krediti: number }> {
  const p = PAKETI_KREDITA.find((x) => x.id === paketId);
  if (!p) return greska("Nepoznat paket kredita.");
  const ukupno = p.krediti + p.bonus;
  izmijeni((b) =>
    knjizi(b, { ko, korisnikId, iznos: ukupno, vrsta: "kupovina", opis: `Paket ${fmtKrediti(p.krediti)}${p.bonus ? ` + ${p.bonus} bonus` : ""} · ${p.cijena.toLocaleString("de-DE")} KM` }),
  );
  return { ok: true, data: { krediti: ukupno } };
}

/** Kvadrator dodjeljuje (ili oduzima, negativan iznos) kredite, npr. promocija ili povrat. */
export function dodijeliKredite(ko: string, korisnikId: string, iznos: number, opis: string): Rezultat<null> {
  if (!Number.isFinite(iznos) || iznos === 0) return greska("Upišite broj kredita.");
  const b = baza();
  if (iznos < 0 && -iznos > stanjeKredita(b, ko)) return greska("Ne može se oduzeti više od stanja.");
  izmijeni((x) => knjizi(x, { ko, korisnikId, iznos, vrsta: iznos > 0 ? "dodjela" : "povrat", opis: opis.trim() || (iznos > 0 ? "Dodjela kredita" : "Ispravka stanja") }));
  return { ok: true, data: null };
}

/** Promjena paketa firme: prvi mjesec se plaća kreditima iz novčanika firme; prelazak na Osnovni je besplatan. */
export function promijeniPaket(firmaId: string, paket: Paket, korisnikId: string): Rezultat<{ krediti: number }> {
  const b = baza();
  const f = b.firme.find((x) => x.id === firmaId);
  if (!f) return greska("Firma nije pronađena.");
  if (f.paket === paket) return greska("To je već vaš paket.");
  const cijena = CIJENA_PAKETA[paket];
  if (cijena > stanjeKredita(b, firmaId)) return greska(`Nemate dovoljno kredita: paket košta ${fmtKrediti(cijena)} mjesečno, a na stanju je ${fmtKrediti(stanjeKredita(b, firmaId))}.`);
  const naziv = paket.charAt(0).toUpperCase() + paket.slice(1);
  izmijeni((x) => {
    const y = x.firme.find((z) => z.id === firmaId)!;
    y.paket = paket;
    const do_ = new Date();
    do_.setDate(do_.getDate() + 30);
    y.paketDo = cijena ? do_.toISOString() : null;
    if (cijena) knjizi(x, { ko: firmaId, korisnikId, iznos: -cijena, vrsta: "paket", opis: `Paket ${naziv}, prvi mjesec (30 dana)` });
  });
  return { ok: true, data: { krediti: cijena } };
}

export function obradiLead(leadId: string, p: Partial<ObradaLeada>) {
  izmijeni((b) => {
    const l = ((b.leadovi ??= {})[leadId] ??= { status: "novi", agentId: null });
    Object.assign(l, p);
  });
}

/** Prodano / iznajmljeno, nije aktuelan ili obrisan (oglas ostaje zapisan zbog statistike). */
export function zavrsiOglas(oglasId: string, z: Omit<Zavrsetak, "datum"> & { datum?: string }) {
  izmijeni((b) => {
    const o = b.oglasi.find((x) => x.id === oglasId);
    if (!o) return;
    o.zavrsen = { ...z, datum: z.datum ?? sada() };
    o.aktivan = false;
    o.izdvojenDo = null;
  });
}

/** Vraća završeni oglas (osim obrisanih) među aktivne. */
export function vratiOglas(oglasId: string) {
  izmijeni((b) => {
    const o = b.oglasi.find((x) => x.id === oglasId);
    if (o && o.zavrsen?.vrsta !== "obrisan") Object.assign(o, { zavrsen: null, aktivan: true });
  });
}

export function promijeniCijenu(oglasId: string, cijena: string, korisnikId: string) {
  izmijeni((b) => {
    const o = b.oglasi.find((x) => x.id === oglasId);
    if (!o || o.cijena === cijena) return;
    const h = o.historijaCijena?.length ? o.historijaCijena : [{ datum: o.objavljen ?? sada(), cijena: o.cijena }];
    o.historijaCijena = [...h, { datum: sada(), cijena, korisnikId }];
    o.cijena = cijena;
  });
}

export function postaviUvidUHistoriju(korisnikId: string, da: boolean) {
  izmijeni((b) => {
    const k = b.korisnici.find((x) => x.id === korisnikId);
    if (k) k.vidiHistoriju = da;
  });
}

/** Ubacuje primjer historije (završeni oglasi firme ili korisnika), da statistika ima šta pokazati. */
export function dodajPrimjerHistorije(oglasi: DemoOglas[]) {
  izmijeni((b) => {
    b.oglasi.push(...oglasi);
  });
}

export function obrisiOglas(oglasId: string) {
  izmijeni((b) => {
    b.oglasi = b.oglasi.filter((x) => x.id !== oglasId);
  });
}

// ---------------------------------------------------------------------------------------------------------------
// Kontrolni panel (provjera prava radi stranica panela; u pravoj verziji provjerava server)

export function postaviTip(korisnikId: string, sifra: Sifra, firmaId: string | null): Rezultat<null> {
  const b = baza();
  const t = rastavi(sifra);
  if (t) {
    const f = b.firme.find((x) => x.id === firmaId);
    if (!f) return greska("Za ovaj tip odaberite firmu.");
    if (f.grupa !== t.grupa) return greska("Tip korisnika ne odgovara vrsti firme.");
    if (t.uloga === 1 && b.korisnici.some((k) => k.firmaId === f.id && k.id !== korisnikId && rastavi(k.sifra)?.uloga === 1))
      return greska("Ova firma već ima vlasnika.");
  } else if (sifra === "K_PRO_0") {
    const f = b.firme.find((x) => x.id === firmaId);
    if (!f || f.grupa !== null) return greska("Za pravno lice s jednim korisnikom odaberite firmu bez tima.");
  }
  izmijeni((x) => {
    const k = x.korisnici.find((y) => y.id === korisnikId);
    if (k) Object.assign(k, { sifra, firmaId: t || sifra === "K_PRO_0" ? firmaId : null });
  });
  return { ok: true, data: null };
}

export function postaviLogo(firmaId: string, logo: Logo | null): Rezultat<null> {
  try {
    izmijeni((b) => {
      const f = b.firme.find((x) => x.id === firmaId);
      if (f) f.logo = logo;
    });
  } catch {
    return greska("Nema dovoljno prostora za logo u demo verziji. Pokušajte s manjim fajlom.");
  }
  return { ok: true, data: null };
}

export function dodajPredlozak(p: Omit<VlastitiPredlozak, "id">): Rezultat<VlastitiPredlozak> {
  const novi = { ...p, id: `pr-${id()}` };
  try {
    izmijeni((b) => {
      (b.predlosci ??= []).push(novi);
    });
  } catch {
    // localStorage ima ograničen prostor (oko 5 MB); u pravoj verziji predlošci idu u skladište fajlova
    return greska("Nema dovoljno prostora za predložak u demo verziji. Obrišite neki od postojećih predložaka.");
  }
  return { ok: true, data: novi };
}

export function obrisiPredlozak(predlozakId: string) {
  izmijeni((b) => {
    b.predlosci = (b.predlosci ?? []).filter((x) => x.id !== predlozakId);
  });
}

export function postaviPaket(firmaId: string, paket: Paket) {
  izmijeni((b) => {
    const f = b.firme.find((x) => x.id === firmaId);
    if (f) f.paket = paket;
  });
}

export function postaviBlokadu(korisnikId: string, blokiran: boolean) {
  izmijeni((b) => {
    const k = b.korisnici.find((x) => x.id === korisnikId);
    if (k) k.blokiran = blokiran;
  });
}

/** Vraća demo podatke na početno stanje (dugme u kontrolnom panelu). */
export function resetujDemo() {
  localStorage.removeItem(KLJUC);
  sirovo = null;
  snimak = null;
  postaviSesiju(null);
}

/** Prodani/iznajmljeni oglas: ostaje javno s oznakom ili se skriva sa sajta. */
export function postaviJavnoZavrsen(oglasId: string, javno: boolean) {
  izmijeni((b) => {
    const o = b.oglasi.find((x) => x.id === oglasId);
    if (o?.zavrsen?.vrsta === "prodano") o.zavrsen.javno = javno;
  });
}

/** Profilna slika korisnika (null = ukloni). */
export function postaviSlikuKorisnika(korisnikId: string, slika: string | null): Rezultat<null> {
  try {
    izmijeni((b) => {
      const k = b.korisnici.find((x) => x.id === korisnikId);
      if (k) k.slika = slika;
    });
  } catch {
    return greska("Nema dovoljno prostora za sliku u demo verziji. Pokušajte s manjim fajlom.");
  }
  return { ok: true, data: null };
}

// ---------------------------------------------------------------------------------------------------------------
// Spremljeni oglasi

export const spremljeniKorisnika = (b: Baza, korisnikId: string) => b.spremljeni?.[korisnikId] ?? [];

/** Oznaka spremljenog oglasa: primjeri oglasa na landing stranicama dijele šifru, pa se razlikuju i po naslovu i lokaciji. */
export const idSpremljenog = (o: Pick<SpremljeniOglas, "slug" | "title" | "loc">) => `${o.slug}|${o.title}|${o.loc}`;

/** Spremi oglas ili ga ukloni ako je već spremljen; vraća novo stanje (true = spremljen). */
export function prebaciSpremljeno(korisnikId: string, o: Omit<SpremljeniOglas, "spremljen">): boolean {
  let spremljen = false;
  izmijeni((b) => {
    const lista = b.spremljeni?.[korisnikId] ?? [];
    const id = idSpremljenog(o);
    spremljen = !lista.some((x) => idSpremljenog(x) === id);
    b.spremljeni = { ...b.spremljeni, [korisnikId]: spremljen ? [{ ...o, spremljen: sada() }, ...lista] : lista.filter((x) => idSpremljenog(x) !== id) };
  });
  return spremljen;
}

export function ukloniSpremljeno(korisnikId: string, idovi: string[]) {
  izmijeni((b) => {
    b.spremljeni = { ...b.spremljeni, [korisnikId]: (b.spremljeni?.[korisnikId] ?? []).filter((x) => !idovi.includes(idSpremljenog(x))) };
  });
}

// ---------------------------------------------------------------------------------------------------------------
// Poruke i upiti uz oglase

/**
 * Početni demo razgovori (dok korisnik ništa ne pošalje): upiti agenciji, privatnom prodavcu i od posjetilaca,
 * dio odgovoren, dio čeka odgovor. Oglasi iz profila se traže po naslovu jer im je oznaka slučajna.
 */
function demoRazgovori(b: Baza): Razgovor[] {
  const oglas = (naslov: string) => b.oglasi.find((o) => o.naslov === naslov);
  const iz = (o: DemoOglas | undefined, foto: PhotoKey): Pick<Razgovor, "oglas" | "oglasId" | "vlasnikId" | "firmaId"> | null =>
    o ? { oglas: { slug: o.id, naslov: o.naslov, mjesto: o.mjesto, cijena: o.cijena, href: `/oglas/${o.id}`, foto }, oglasId: o.id, vlasnikId: o.korisnikId, firmaId: o.firmaId } : null;
  const p = (od: string | null, tekst: string, datum: string): PorukaRazgovora => ({ id: `p-${datum}`, od, tekst, datum });
  const r: (Razgovor | null)[] = [];
  const trosoban = iz(oglas("Trosoban stan s balkonom"), "stan-boravak");
  if (trosoban)
    r.push({
      ...trosoban,
      id: "r-demo-1",
      kupacId: "u-privatni",
      kupacIme: "Amra Hodžić",
      kupacKontakt: "privatni@demo.kvadrator",
      agentId: null,
      poruke: [p("u-privatni", "Pozdrav, je li stan još dostupan? Mogu li ga pogledati ove sedmice?", "2026-12-02T16:20:00.000Z")],
      procitano: { "u-privatni": "2026-12-02T16:20:00.000Z" },
      kreiran: "2026-12-02T16:20:00.000Z",
    });
  const kuca = iz(oglas("Kuća s okućnicom"), "dvoriste");
  if (kuca)
    r.push({
      ...kuca,
      id: "r-demo-2",
      kupacId: "u-institucija",
      kupacIme: "Mirza Halilović",
      kupacKontakt: "institucija@demo.kvadrator",
      agentId: "u-agent",
      poruke: [
        p("u-institucija", "Zanima me da li je cijena kuće pregovarljiva i da li je uknjižena.", "2026-11-30T09:05:00.000Z"),
        p("u-agent", "Dobar dan, kuća je uknjižena 1/1, a o cijeni možemo razgovarati nakon razgledanja. Odgovara li vam subota u 11 sati?", "2026-11-30T11:40:00.000Z"),
      ],
      procitano: { "u-institucija": "2026-11-30T09:05:00.000Z", "u-agent": "2026-11-30T11:40:00.000Z" },
      kreiran: "2026-11-30T09:05:00.000Z",
    });
  const garsonjera = iz(oglas("Garsonjera za najam"), "soba");
  if (garsonjera)
    r.push({
      ...garsonjera,
      id: "r-demo-3",
      kupacId: null,
      kupacIme: "Posjetilac",
      kupacKontakt: "061 555 012",
      agentId: null,
      poruke: [p(null, "Može li cijena malo niže?", "2026-12-01T19:10:00.000Z")],
      procitano: {},
      kreiran: "2026-12-01T19:10:00.000Z",
    });
  const grbavica = iz(oglas("Dvosoban stan, Grbavica"), "stan-blagovaonica");
  if (grbavica)
    r.push({
      ...grbavica,
      id: "r-demo-4",
      kupacId: "u-institucija",
      kupacIme: "Mirza Halilović",
      kupacKontakt: "institucija@demo.kvadrator",
      agentId: null,
      poruke: [p("u-institucija", "Pošaljite mi više fotografija kupatila i kuhinje, molim.", "2026-12-02T08:30:00.000Z")],
      procitano: { "u-institucija": "2026-12-02T08:30:00.000Z" },
      kreiran: "2026-12-02T08:30:00.000Z",
    });
  return r.filter((x): x is Razgovor => !!x).sort((a, c) => (zadnja(c) > zadnja(a) ? 1 : -1));
}

const zadnja = (r: Razgovor) => r.poruke[r.poruke.length - 1]?.datum ?? r.kreiran;

/** Svi razgovori, najnoviji (po zadnjoj poruci) prvi. */
export const razgovori = (b: Baza): Razgovor[] => b.razgovori ?? demoRazgovori(b);

function izmijeniRazgovore(fn: (lista: Razgovor[], b: Baza) => void) {
  izmijeni((b) => {
    b.razgovori ??= demoRazgovori(b);
    fn(b.razgovori, b);
    b.razgovori.sort((a, c) => (zadnja(c) > zadnja(a) ? 1 : -1));
  });
}

export type NoviUpit = Pick<Razgovor, "oglas" | "oglasId" | "vlasnikId" | "firmaId" | "kupacId" | "kupacIme" | "kupacKontakt"> & { tekst: string };

/**
 * Upit s oglasa. Prijavljeni kupac koji već ima razgovor o istom oglasu nastavlja taj razgovor.
 * U pravoj verziji oglašivač dobija i obavijest e-mailom.
 */
export function posaljiUpit(u: NoviUpit): Rezultat<Razgovor> {
  const tekst = u.tekst.trim();
  if (!tekst) return greska("Upišite poruku.");
  if (!u.kupacId && !u.kupacKontakt.trim()) return greska("Upišite broj telefona ili e-mail da vam se oglašivač može javiti.");
  const b = baza();
  if (u.kupacId) {
    const ja = b.korisnici.find((k) => k.id === u.kupacId);
    if (u.kupacId === u.vlasnikId || (u.firmaId && ja?.firmaId === u.firmaId)) return greska("Ovo je oglas vaše firme ili vaš oglas, pa mu ne možete poslati upit.");
  }
  const datum = sada();
  const poruka: PorukaRazgovora = { id: `p-${id()}`, od: u.kupacId, tekst, datum };
  let rez: Razgovor | null = null;
  izmijeniRazgovore((lista) => {
    const postojeci = u.kupacId ? lista.find((r) => r.kupacId === u.kupacId && r.oglas.slug === u.oglas.slug) : undefined;
    if (postojeci) {
      postojeci.poruke.push(poruka);
      postojeci.procitano[u.kupacId!] = datum;
      if (postojeci.arhiviran) postojeci.arhiviran = {};
      rez = postojeci;
      return;
    }
    const { tekst: _t, ...podaci } = u;
    void _t;
    const r: Razgovor = { ...podaci, kupacKontakt: u.kupacKontakt.trim(), id: `r-${id()}`, agentId: null, poruke: [poruka], procitano: u.kupacId ? { [u.kupacId]: datum } : {}, kreiran: datum };
    lista.push(r);
    rez = r;
  });
  return { ok: true, data: rez! };
}

/** Nova poruka u postojećem razgovoru (kupac ili oglašivač i njegov tim). */
export function odgovoriURazgovoru(razgovorId: string, korisnikId: string, tekst: string): Rezultat<null> {
  const t = tekst.trim();
  if (!t) return greska("Upišite poruku.");
  izmijeniRazgovore((lista) => {
    const r = lista.find((x) => x.id === razgovorId);
    if (!r) return;
    const datum = sada();
    r.poruke.push({ id: `p-${id()}`, od: korisnikId, tekst: t, datum });
    r.procitano[korisnikId] = datum;
    if (r.arhiviran) r.arhiviran = {};
  });
  return { ok: true, data: null };
}

export function oznaciProcitano(razgovorId: string, korisnikId: string) {
  const r = razgovori(baza()).find((x) => x.id === razgovorId);
  if (!r || (r.procitano[korisnikId] ?? "") >= zadnja(r)) return;
  izmijeniRazgovore((lista) => {
    const x = lista.find((y) => y.id === razgovorId);
    if (x) x.procitano[korisnikId] = zadnja(x);
  });
}

/** Dodjela upita članu tima firme (null = bez agenta). */
export function dodijeliUpit(razgovorId: string, agentId: string | null) {
  izmijeniRazgovore((lista) => {
    const r = lista.find((x) => x.id === razgovorId);
    if (r) r.agentId = agentId;
  });
}

/** Upit posjetioca bez naloga: oglašivač označi da mu se javio telefonom ili e-mailom. */
export function oznaciOdgovorenVani(razgovorId: string, da: boolean) {
  izmijeniRazgovore((lista) => {
    const r = lista.find((x) => x.id === razgovorId);
    if (r) r.odgovorenVani = da ? sada() : null;
  });
}

/** Arhiviranje razgovora samo za jednog korisnika (nova poruka ga vraća u inbox). */
export function arhivirajRazgovor(razgovorId: string, korisnikId: string, da: boolean) {
  izmijeniRazgovore((lista) => {
    const r = lista.find((x) => x.id === razgovorId);
    if (r) r.arhiviran = { ...r.arhiviran, [korisnikId]: da };
  });
}

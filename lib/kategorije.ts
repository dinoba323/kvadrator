import type { CategoryId } from "./categories";
import type { PhotoKey } from "./photos";

/** Oglas na landing stranici kategorije (ilustrativni primjeri, isti oblik kao stan na /stanovi). */
export type Ponuda = {
  slug: string;
  title: string;
  /** "Grad, naselje" */
  loc: string;
  vrsta: string;
  tip: string;
  /** površina u m² (za filter i sortiranje) */
  m2: number;
  /** prikaz površine kad m² nije prirodna mjera, npr. "2,4 ha" */
  povrsina?: string;
  sobe?: number;
  price: string;
  oldPrice?: string;
  /** prije koliko dana je oglas objavljen */
  dana: number;
  pogodnosti: string[];
  photos: PhotoKey[];
  /** regija i mjesto iz tabele lokacija (puni ih stranica prema državi) */
  regija?: string;
  mjesto?: string;
  /** istaknuti datum na kartici, npr. "Licitacija 28.10.2026." (javne prodaje) */
  datum?: string;
};

/** Postavka landing stranice jedne kategorije: adresa, naslov, filteri i primjeri oglasa. */
export type KategorijaStranica = {
  id: CategoryId;
  /** adresa bez oznake tržišta, npr. "kuce" za /kuce */
  path: string;
  naslov: string;
  opis: string;
  /** naziv filtera tipa, npr. "Tip kuće" */
  tipNaziv: string;
  tipovi: string[];
  pogodnosti: string[];
  /** filter broja soba (kuće, odmor, sobe za studente nemaju smisla svuda) */
  sobe?: boolean;
  items: Ponuda[];
};

type Red = [title: string, loc: string, vrsta: string, tip: string, m2: number, price: string, dana: number, pogodnosti: string[], photos: PhotoKey[], extra?: Partial<Ponuda>];

/**
 * Primjeri vode na postojeće primjere oglasa te kategorije (detaljna stranica), dok ne stignu pravi oglasi.
 * Lokacije su iz tabele u lib/trzista.ts, pa se za druge države premještaju u njihove gradove.
 */
const napravi = (slugovi: string[], redovi: Red[]): Ponuda[] =>
  redovi.map(([title, loc, vrsta, tip, m2, price, dana, pogodnosti, photos, extra], i) => ({
    slug: slugovi[i % slugovi.length],
    title,
    loc,
    vrsta,
    tip,
    m2,
    price,
    dana,
    pogodnosti,
    photos,
    ...extra,
  }));

export const KATEGORIJE: KategorijaStranica[] = [
  {
    id: "kuce",
    path: "kuce",
    naslov: "Kuće",
    opis: "Kuće za prodaju i najam: samostojeće, u nizu, vile i montažne kuće.",
    tipNaziv: "Tip kuće",
    tipovi: ["Samostojeća", "Dvojna", "U nizu", "Vila", "Montažna", "Seoska / kamena"],
    pogodnosti: ["Okućnica", "Garaža", "Bazen", "Terasa", "Centralno grijanje", "Legalizirano"],
    sobe: true,
    items: napravi(["kv-2026-005132", "kv-2026-005133"], [
      ["Samostojeća kuća s okućnicom i garažom", "Sarajevo, Butmir", "Prodaja", "Samostojeća", 185, "495.000 KM", 2, ["Okućnica", "Garaža", "Centralno grijanje", "Legalizirano"], ["bijele-kuce", "dvoriste", "kuhinja"], { sobe: 4, oldPrice: "520.000 KM" }],
      ["Kuća s baštom, za najam", "Sarajevo, Butmir", "Najam", "Samostojeća", 185, "2.200 KM/mj.", 5, ["Okućnica", "Terasa", "Centralno grijanje"], ["ulaz-kuca", "dvoriste", "spavaca"], { sobe: 4 }],
      ["Kuća u nizu, tri etaže", "Sarajevo, Dobrinja", "Prodaja", "U nizu", 140, "349.000 KM", 9, ["Garaža", "Terasa", "Legalizirano"], ["komsije", "stepenice", "kuhinja"], { sobe: 3 }],
      ["Kamena kuća s dvorištem", "Čapljina, Počitelj", "Prodaja", "Seoska / kamena", 120, "210.000 KM", 14, ["Okućnica", "Terasa"], ["stari-grad", "dvoriste", "spavaca"], { sobe: 3 }],
      ["Montažna kuća na velikoj parceli", "Hadžići, Pazarić", "Prodaja", "Montažna", 96, "179.000 KM", 20, ["Okućnica", "Legalizirano"], ["montazna-kuca", "dvoriste", "kuhinja"], { sobe: 3 }],
      ["Vila s bazenom i pogledom na grad", "Sarajevo, Bistrik", "Prodaja", "Vila", 320, "1.150.000 KM", 26, ["Bazen", "Garaža", "Terasa", "Okućnica", "Legalizirano"], ["hero", "glavna", "kupaonica"], { sobe: 5 }],
      ["Dvojna kuća blizu škole", "Tuzla, Kula", "Prodaja", "Dvojna", 150, "268.000 KM", 33, ["Okućnica", "Centralno grijanje"], ["ulaz-kuca", "kuhinja", "kupatilo"], { sobe: 4 }],
      ["Kuća s terasom i pogledom", "Sarajevo, Sedrenik", "Prodaja", "Samostojeća", 170, "315.000 KM", 41, ["Terasa", "Garaža", "Centralno grijanje"], ["bijele-kuce", "stepenice", "spavaca"], { sobe: 4, oldPrice: "339.000 KM" }],
      ["Kuća na selu s velikom okućnicom", "Kiseljak", "Prodaja", "Seoska / kamena", 130, "185.000 KM", 52, ["Okućnica"], ["polje", "dvoriste", "kuhinja"], { sobe: 3 }],
      ["Stara kamena kuća za renoviranje", "Mostar, Blagaj", "Prodaja", "Seoska / kamena", 90, "98.000 KM", 64, ["Okućnica"], ["stari-grad", "vrata", "stepenice"], { sobe: 2 }],
      ["Kuća s uređenim prizemljem", "Vogošća", "Najam", "Samostojeća", 150, "1.600 KM/mj.", 7, ["Okućnica", "Garaža", "Centralno grijanje"], ["komsije", "kuhinja", "kupaonica2"], { sobe: 4 }],
      ["Porodična kuća u mirnoj ulici", "Banja Luka, Borik", "Prodaja", "Samostojeća", 210, "389.000 KM", 85, ["Okućnica", "Garaža", "Terasa", "Centralno grijanje", "Legalizirano"], ["bijele-kuce", "dvoriste", "kupatilo"], { sobe: 5 }],
    ]),
  },
  {
    id: "zemljista",
    path: "zemljista",
    naslov: "Zemljišta",
    opis: "Građevinska, poljoprivredna i turistička zemljišta za prodaju i zakup.",
    tipNaziv: "Vrsta zemljišta",
    tipovi: ["Građevinsko", "Poljoprivredno", "Šumsko", "Turističko", "Industrijsko", "Vinograd / maslinik"],
    pogodnosti: ["Građevinska dozvola", "Ravan teren", "Struja i voda", "Asfaltni pristup", "Pogled"],
    items: napravi(["kv-2026-003390", "kv-2026-003391"], [
      ["Građevinsko zemljište s dozvolom", "Vogošća, Ugorsko", "Prodaja", "Građevinsko", 1250, "187.500 KM", 3, ["Građevinska dozvola", "Struja i voda", "Asfaltni pristup"], ["zemljiste", "brezuljci", "polje"]],
      ["Zemljište u zakup", "Vogošća, Ugorsko", "Zakup", "Građevinsko", 1250, "400 KM/mj.", 6, ["Ravan teren", "Asfaltni pristup"], ["zemljiste", "polje", "brezuljci2"]],
      ["Poljoprivredno zemljište u polju", "Livno, Livanjsko polje", "Prodaja", "Poljoprivredno", 24000, "61.000 KM", 11, ["Ravan teren"], ["polje", "dolina", "brezuljci"], { povrsina: "2,4 ha" }],
      ["Vikend parcela s pogledom", "Trnovo, Bjelašnica", "Prodaja", "Turističko", 900, "48.000 KM", 15, ["Pogled", "Struja i voda"], ["brezuljci2", "dolina", "zemljiste"]],
      ["Plac blizu mora", "Neum, Klek", "Prodaja", "Građevinsko", 600, "156.000 KM", 19, ["Pogled", "Struja i voda", "Asfaltni pristup"], ["plaza", "zemljiste", "brezuljci"]],
      ["Parcela za kuću, sve komunalije", "Sarajevo, Butmir", "Prodaja", "Građevinsko", 700, "132.000 KM", 24, ["Građevinska dozvola", "Struja i voda", "Asfaltni pristup", "Ravan teren"], ["zemljiste", "polje", "brezuljci2"]],
      ["Parcela uz šumu, za vikendicu", "Pale", "Prodaja", "Šumsko", 1100, "39.000 KM", 30, ["Pogled"], ["dolina", "brezuljci", "zemljiste"]],
      ["Vinograd na sunčanoj padini", "Mostar, Blagaj", "Prodaja", "Vinograd / maslinik", 5200, "118.000 KM", 37, ["Pogled", "Asfaltni pristup"], ["vinograd", "brezuljci2", "dolina"]],
      ["Građevinska parcela u naselju", "Mostar", "Prodaja", "Građevinsko", 650, "118.000 KM", 44, ["Struja i voda", "Asfaltni pristup", "Ravan teren"], ["zemljiste", "polje", "brezuljci"]],
      ["Industrijsko zemljište uz magistralu", "Visoko", "Prodaja", "Industrijsko", 8500, "425.000 KM", 58, ["Ravan teren", "Struja i voda", "Asfaltni pristup"], ["polje", "zemljiste", "dolina"], { povrsina: "8.500 m²" }],
      ["Turističko zemljište blizu staza", "Pale, Jahorina", "Prodaja", "Turističko", 1800, "260.000 KM", 72, ["Pogled", "Građevinska dozvola", "Struja i voda"], ["brezuljci", "dolina", "zemljiste"]],
    ]),
  },
  {
    id: "odmor",
    path: "za-odmor",
    naslov: "Apartmani i kuće za odmor",
    opis: "Vikendice, apartmani i kuće za odmor na moru i planini, za prodaju i najam po noći.",
    tipNaziv: "Tip objekta",
    tipovi: ["Apartman", "Vikendica", "Kuća za odmor", "Brvnara / A-frame", "Planinska koliba"],
    pogodnosti: ["Uz more", "Ski-in / ski-out", "Bazen", "Kamin", "Parking", "Ljubimci dozvoljeni"],
    sobe: true,
    items: napravi(["kv-2026-006021", "kv-2026-006022"], [
      ["Brvnara s jacuzzijem 300 m od ski-staze", "Pale, Jahorina", "Prodaja", "Brvnara / A-frame", 85, "330.000 KM", 2, ["Ski-in / ski-out", "Kamin", "Parking"], ["glavna", "spavaca", "kupaonica"], { sobe: 2 }],
      ["Brvnara s jacuzzijem, najam po noći", "Pale, Jahorina", "Najam po noći", "Brvnara / A-frame", 85, "240 KM/noć", 4, ["Ski-in / ski-out", "Kamin", "Parking", "Ljubimci dozvoljeni"], ["glavna", "kuhinja", "spavaca"], { sobe: 2 }],
      ["Apartman 50 m od plaže", "Neum, Moluni", "Prodaja", "Apartman", 54, "198.000 KM", 8, ["Uz more", "Parking"], ["plaza", "spavaca", "kupaonica2"], { sobe: 1, oldPrice: "210.000 KM" }],
      ["Apartman s terasom na moru", "Neum, Klek", "Najam po noći", "Apartman", 46, "120 KM/noć", 10, ["Uz more", "Parking"], ["plaza", "kuhinja", "spavaca"], { sobe: 1 }],
      ["Vikendica uz rijeku", "Konjic", "Prodaja", "Vikendica", 70, "125.000 KM", 16, ["Kamin", "Parking", "Ljubimci dozvoljeni"], ["dolina", "dvoriste", "kuhinja"], { sobe: 2 }],
      ["Kuća za odmor s bazenom", "Trebinje", "Prodaja", "Kuća za odmor", 140, "385.000 KM", 21, ["Bazen", "Parking"], ["hero", "dvoriste", "kupaonica"], { sobe: 3 }],
      ["Planinska koliba na Bjelašnici", "Trnovo, Bjelašnica", "Prodaja", "Planinska koliba", 60, "155.000 KM", 29, ["Ski-in / ski-out", "Kamin"], ["brezuljci", "spavaca", "kuhinja"], { sobe: 2 }],
      ["Apartman uz stazu na Vlašiću", "Travnik, Vlašić", "Najam po noći", "Apartman", 42, "110 KM/noć", 34, ["Ski-in / ski-out", "Parking"], ["brezuljci2", "spavaca", "kupaonica2"], { sobe: 1 }],
      ["Vikendica s voćnjakom", "Kupres", "Prodaja", "Vikendica", 65, "89.000 KM", 46, ["Kamin", "Parking", "Ljubimci dozvoljeni"], ["polje", "dvoriste", "spavaca"], { sobe: 2 }],
      ["Kuća za odmor blizu mora", "Neum", "Najam po noći", "Kuća za odmor", 110, "260 KM/noć", 55, ["Uz more", "Bazen", "Parking"], ["plaza", "dvoriste", "kuhinja"], { sobe: 3 }],
    ]),
  },
  {
    id: "poslovni",
    path: "poslovni-prostori",
    naslov: "Poslovni prostori i objekti",
    opis: "Uredi, lokali, skladišta i ugostiteljski objekti za prodaju i zakup.",
    tipNaziv: "Vrsta prostora",
    tipovi: ["Ured", "Lokal", "Skladište / hala", "Ugostiteljski objekt", "Poslovna zgrada"],
    pogodnosti: ["Izlog", "Pješačka zona", "Parking", "Rampa", "Klima uređaj", "Lift"],
    items: napravi(["kv-2026-002741", "kv-2026-002742"], [
      ["Uredski prostor u poslovnoj zgradi", "Sarajevo, Marijin Dvor", "Prodaja", "Ured", 145, "580.000 KM", 2, ["Parking", "Klima uređaj", "Lift"], ["poslovni", "stan-dnevni", "stepenice"]],
      ["Lokal s izlogom u pješačkoj zoni", "Sarajevo, Ferhadija", "Zakup", "Lokal", 70, "3.200 KM/mj.", 5, ["Izlog", "Pješačka zona", "Klima uređaj"], ["izlozi", "trg", "stari-grad"]],
      ["Kafić na trgu, spreman za rad", "Banja Luka, Centar", "Zakup", "Ugostiteljski objekt", 95, "2.800 KM/mj.", 9, ["Pješačka zona", "Klima uređaj"], ["trg", "izlozi", "stari-grad"]],
      ["Mali lokal u starom gradu", "Sarajevo, Kovači", "Zakup", "Lokal", 48, "1.900 KM/mj.", 12, ["Izlog", "Pješačka zona"], ["stari-grad", "izlozi", "vrata"]],
      ["Skladište s rampom za kamione", "Sarajevo, Rajlovac", "Prodaja", "Skladište / hala", 1400, "1.200.000 KM", 17, ["Rampa", "Parking"], ["poslovni", "polje", "stepenice"], { povrsina: "1.400 m²" }],
      ["Kancelarija s dvije prostorije", "Sarajevo, Skenderija", "Zakup", "Ured", 55, "1.400 KM/mj.", 22, ["Klima uređaj", "Lift"], ["poslovni", "stan-police", "vrata"]],
      ["Prostor za sastanke i radionice", "Sarajevo, Grbavica", "Prodaja", "Ured", 68, "198.000 KM", 27, ["Parking", "Klima uređaj"], ["stan-dnevni", "poslovni", "stepenice"]],
      ["Restoran s baštom u starom gradu", "Mostar, Stari grad", "Prodaja", "Ugostiteljski objekt", 210, "690.000 KM", 38, ["Pješačka zona", "Klima uređaj"], ["stari-grad", "trg", "kuhinja"]],
      ["Poslovna zgrada s parkingom", "Zenica", "Prodaja", "Poslovna zgrada", 820, "1.450.000 KM", 49, ["Parking", "Lift", "Klima uređaj"], ["baner-zgrada", "poslovni", "stepenice"]],
      ["Prodavnica u starom dijelu grada", "Sarajevo, Baščaršija", "Zakup", "Lokal", 40, "2.400 KM/mj.", 61, ["Izlog", "Pješačka zona"], ["izlozi", "stari-grad", "vrata"]],
    ]),
  },
  {
    id: "turisticki",
    path: "turisticki-smjestaj",
    naslov: "Turistički smještaj",
    opis: "Hoteli, hosteli, pansioni i apartmanski kompleksi, s licencom ili kao objekt.",
    tipNaziv: "Vrsta objekta",
    tipovi: ["Hotel", "Hostel", "Pansion", "Apartmanski kompleks", "Kamp"],
    pogodnosti: ["S licencom", "Prodaja poslovanja", "Bazen / spa", "Restoran", "Parking"],
    items: napravi(["kv-2026-001508", "kv-2026-001509"], [
      ["Hotel s 24 sobe u starom gradu", "Mostar, Stari grad", "Prodaja", "Hotel", 1100, "3.900.000 KM", 4, ["S licencom", "Prodaja poslovanja", "Restoran"], ["stari-grad", "spavaca", "kupaonica"], { povrsina: "1.100 m²" }],
      ["Hostel blizu Baščaršije", "Sarajevo, Baščaršija", "Prodaja", "Hostel", 320, "890.000 KM", 8, ["S licencom", "Prodaja poslovanja"], ["stari-grad", "soba", "kupaonica2"]],
      ["Pansion s osam soba uz rijeku", "Konjic", "Prodaja", "Pansion", 420, "760.000 KM", 13, ["S licencom", "Restoran", "Parking"], ["dolina", "spavaca", "kuhinja"]],
      ["Apartmanski kompleks uz more", "Neum, Moluni", "Prodaja", "Apartmanski kompleks", 680, "1.850.000 KM", 19, ["S licencom", "Bazen / spa", "Parking"], ["plaza", "spavaca", "kupaonica"]],
      ["Hotel na skijalištu", "Pale, Jahorina", "Prodaja", "Hotel", 1500, "4.600.000 KM", 26, ["S licencom", "Bazen / spa", "Restoran", "Parking"], ["brezuljci", "glavna", "spavaca"], { povrsina: "1.500 m²" }],
      ["Kamp uz rijeku s bungalovima", "Konjic", "Zakup", "Kamp", 12000, "3.500 KM/mj.", 33, ["Prodaja poslovanja", "Parking"], ["dolina", "polje", "brezuljci2"], { povrsina: "1,2 ha" }],
      ["Pansion u blizini Vrela Bosne", "Ilidža", "Prodaja", "Pansion", 360, "640.000 KM", 42, ["S licencom", "Parking"], ["dvoriste", "spavaca", "kupaonica2"]],
      ["Mali hotel na Bjelašnici", "Trnovo, Bjelašnica", "Prodaja", "Hotel", 900, "2.300.000 KM", 57, ["S licencom", "Restoran", "Bazen / spa"], ["brezuljci2", "glavna", "kupaonica"]],
    ]),
  },
  {
    // stan na dan: kratki najam po noći; nema vlastitu kategoriju oglasa, pa se veže uz kategoriju za odmor (red „Putuješ?" na naslovnoj)
    id: "odmor",
    path: "stan-na-dan",
    naslov: "Stan na dan",
    opis: "Stanovi i apartmani za kratki najam po noći, u gradu i na putovanju.",
    tipNaziv: "Tip smještaja",
    tipovi: ["Garsonijera", "Jednosoban stan", "Dvosoban stan", "Trosoban stan", "Apartman"],
    pogodnosti: ["Parking", "Wi-Fi", "Klima uređaj", "Samostalni check-in", "Ljubimci dozvoljeni"],
    sobe: true,
    items: napravi(["kv-2026-004818", "kv-2026-004817"], [
      ["Garsonijera u srcu Baščaršije", "Sarajevo, Baščaršija", "Najam po noći", "Garsonijera", 28, "70 KM/noć", 1, ["Wi-Fi", "Klima uređaj", "Samostalni check-in"], ["soba", "stan-police", "kupaonica2"], { sobe: 1 }],
      ["Dvosoban stan s balkonom, Marijin Dvor", "Sarajevo, Marijin Dvor", "Najam po noći", "Dvosoban stan", 56, "110 KM/noć", 2, ["Parking", "Wi-Fi", "Klima uređaj"], ["stan-dnevni", "stan-balkon", "kupatilo"], { sobe: 2 }],
      ["Apartman s pogledom na Stari most", "Mostar, Stari grad", "Najam po noći", "Apartman", 42, "120 KM/noć", 3, ["Wi-Fi", "Klima uređaj", "Samostalni check-in"], ["stari-grad", "spavaca", "kupaonica"], { sobe: 1 }],
      ["Jednosoban stan blizu centra", "Banja Luka, Centar", "Najam po noći", "Jednosoban stan", 38, "65 KM/noć", 5, ["Parking", "Wi-Fi", "Ljubimci dozvoljeni"], ["stan-boravak", "spavaca", "kuhinja"], { sobe: 1 }],
      ["Trosoban stan za porodicu", "Sarajevo, Grbavica", "Najam po noći", "Trosoban stan", 78, "150 KM/noć", 8, ["Parking", "Wi-Fi", "Klima uređaj", "Ljubimci dozvoljeni"], ["stan-trpezarija", "stan-dnevni", "kupatilo"], { sobe: 3 }],
      ["Moderan stan u centru Tuzle", "Tuzla", "Najam po noći", "Dvosoban stan", 52, "80 KM/noć", 12, ["Wi-Fi", "Klima uređaj", "Samostalni check-in"], ["stan-dnevni", "kuhinja", "spavaca"], { sobe: 2 }],
      ["Apartman 50 m od plaže", "Neum", "Najam po noći", "Apartman", 45, "130 KM/noć", 17, ["Parking", "Wi-Fi", "Klima uređaj"], ["plaza", "spavaca", "kuhinja"], { sobe: 1 }],
    ]),
  },
  {
    id: "investicione",
    path: "investicije",
    naslov: "Investicione nekretnine",
    opis: "Izdani stanovi i poslovni prostori, projekti u izgradnji i zemljišta za razvoj.",
    tipNaziv: "Vrsta investicije",
    tipovi: ["Izdani stan", "Izdani poslovni prostor", "Projekt u izgradnji", "Zemljište za razvoj", "Portfelj"],
    pogodnosti: ["S zakupcem", "Prinos od 6%", "Projekt s dozvolom", "Ulaganje do 200.000 KM"],
    items: napravi(["kv-2026-007344"], [
      ["Izdani dvosoban stan s ugovorom na 3 godine", "Sarajevo, Grbavica", "Prodaja", "Izdani stan", 58, "198.000 KM", 3, ["S zakupcem", "Prinos od 6%", "Ulaganje do 200.000 KM"], ["stan-dnevni", "stan-balkon", "kupatilo"]],
      ["Lokal s dugoročnim zakupcem", "Sarajevo, Ferhadija", "Prodaja", "Izdani poslovni prostor", 75, "420.000 KM", 7, ["S zakupcem", "Prinos od 6%"], ["izlozi", "trg", "stari-grad"]],
      ["Projekt stambene zgrade s dozvolom", "Sarajevo, Otoka", "Prodaja", "Projekt u izgradnji", 3200, "1.900.000 KM", 12, ["Projekt s dozvolom"], ["novogradnja", "baner-zgrada", "zemljiste"], { povrsina: "3.200 m²" }],
      ["Zemljište za stambeno naselje", "Sarajevo, Butmir", "Prodaja", "Zemljište za razvoj", 15000, "2.250.000 KM", 18, ["Projekt s dozvolom"], ["zemljiste", "polje", "brezuljci"], { povrsina: "1,5 ha" }],
      ["Portfelj od četiri izdana stana", "Banja Luka, Centar", "Prodaja", "Portfelj", 240, "760.000 KM", 25, ["S zakupcem", "Prinos od 6%"], ["stan-trpezarija", "stan-dnevni", "stan-boravak"]],
      ["Izdana garsonjera blizu Kampusa", "Sarajevo, Koševo", "Prodaja", "Izdani stan", 30, "118.000 KM", 31, ["S zakupcem", "Ulaganje do 200.000 KM"], ["soba", "stan-police", "kupaonica2"]],
      ["Ured iznajmljen banci", "Tuzla", "Prodaja", "Izdani poslovni prostor", 160, "540.000 KM", 46, ["S zakupcem", "Prinos od 6%"], ["poslovni", "stepenice", "stan-dnevni"]],
    ]),
  },
  {
    id: "garaze",
    path: "garaze",
    naslov: "Garaže",
    opis: "Garaže, garažna i parkirna mjesta za prodaju i najam.",
    tipNaziv: "Vrsta",
    tipovi: ["Samostalna garaža", "Garažno mjesto u zgradi", "Otvoreno parkirno mjesto", "Boks"],
    pogodnosti: ["Punionica za EV", "Video nadzor", "Daljinski ulaz", "Pristup 24/7"],
    items: napravi(["kv-2026-008106", "kv-2026-008107"], [
      ["Garažno mjesto u novoj zgradi", "Sarajevo, Grbavica", "Prodaja", "Garažno mjesto u zgradi", 14, "32.000 KM", 2, ["Video nadzor", "Daljinski ulaz", "Pristup 24/7"], ["garaza", "stepenice", "vrata"]],
      ["Garažno mjesto za najam", "Sarajevo, Grbavica", "Najam", "Garažno mjesto u zgradi", 14, "120 KM/mj.", 4, ["Video nadzor", "Daljinski ulaz"], ["garaza", "vrata", "stepenice"]],
      ["Samostalna garaža uz kuću", "Sarajevo, Čengić Vila", "Prodaja", "Samostalna garaža", 18, "28.000 KM", 9, ["Daljinski ulaz"], ["fico", "garaza", "dvoriste"]],
      ["Garaža s punionicom za električni auto", "Sarajevo, Marijin Dvor", "Prodaja", "Garažno mjesto u zgradi", 15, "45.000 KM", 14, ["Punionica za EV", "Video nadzor", "Pristup 24/7"], ["garaza", "stepenice", "vrata"], { oldPrice: "49.000 KM" }],
      ["Parkirno mjesto u dvorištu", "Mostar, Rondo", "Najam", "Otvoreno parkirno mjesto", 12, "70 KM/mj.", 21, ["Pristup 24/7"], ["dvoriste", "fico", "garaza"]],
      ["Boks za stvari u podrumu", "Sarajevo, Hrasno", "Prodaja", "Boks", 6, "9.000 KM", 28, ["Daljinski ulaz"], ["stepenice", "vrata", "garaza"]],
      ["Dvije garaže u nizu", "Banja Luka, Borik", "Prodaja", "Samostalna garaža", 36, "52.000 KM", 40, ["Daljinski ulaz", "Video nadzor"], ["fico", "garaza", "komsije"]],
    ]),
  },
  {
    id: "sobe",
    path: "sobe",
    naslov: "Sobe",
    opis: "Sobe za studente i radnike, s režijama ili bez, u stanovima i domovima.",
    tipNaziv: "Vrsta sobe",
    tipovi: ["Jednokrevetna", "Dvokrevetna", "S privatnim kupatilom", "Studentski dom"],
    pogodnosti: ["Režije uključene", "Blizu fakulteta", "Namješteno", "Prijava prebivališta", "Internet"],
    items: napravi(["kv-2026-009457"], [
      ["Namještena soba u trosobnom stanu, 10 minuta od Kampusa", "Sarajevo, Koševo", "Najam", "Jednokrevetna", 14, "380 KM/mj.", 1, ["Režije uključene", "Blizu fakulteta", "Namješteno", "Internet"], ["soba", "stan-police", "kupaonica2"]],
      ["Dvokrevetna soba za studentice", "Sarajevo, Bjelave", "Najam", "Dvokrevetna", 18, "260 KM/mj.", 3, ["Blizu fakulteta", "Namješteno", "Internet"], ["soba", "spavaca", "kupatilo"]],
      ["Soba s privatnim kupatilom", "Sarajevo, Marijin Dvor", "Najam", "S privatnim kupatilom", 16, "520 KM/mj.", 6, ["Režije uključene", "Namješteno", "Prijava prebivališta", "Internet"], ["spavaca", "kupaonica", "stan-police"]],
      ["Soba u studentskom domu", "Mostar, Centar", "Najam", "Studentski dom", 12, "210 KM/mj.", 10, ["Režije uključene", "Blizu fakulteta", "Internet"], ["soba", "stepenice", "kupaonica2"]],
      ["Mirna soba blizu tramvaja", "Sarajevo, Otoka", "Najam", "Jednokrevetna", 13, "330 KM/mj.", 15, ["Namješteno", "Internet"], ["soba", "stan-ulaz", "kupatilo"]],
      ["Soba za radnike, režije uključene", "Zenica", "Najam", "Dvokrevetna", 20, "300 KM/mj.", 22, ["Režije uključene", "Namješteno", "Prijava prebivališta"], ["spavaca", "kuhinja", "kupatilo"]],
      ["Jednokrevetna soba s balkonom", "Banja Luka, Borik", "Najam", "Jednokrevetna", 15, "350 KM/mj.", 29, ["Namješteno", "Internet", "Blizu fakulteta"], ["soba", "stan-balkon", "kupaonica2"]],
    ]),
  },
  {
    id: "ostalo",
    path: "ostalo",
    naslov: "Ostalo",
    opis: "Pomoćni i višenamjenski objekti, podrumi, tavani i druge nekretnine.",
    tipNaziv: "Vrsta",
    tipovi: ["Pomoćni objekt", "Višenamjenski objekt", "Građevinska cjelina", "Podrum / tavan"],
    pogodnosti: ["S parcelom", "Moguća promjena namjene", "Priključci"],
    items: napravi(["kv-2026-004102", "kv-2026-004103"], [
      ["Višenamjenski objekt uz magistralu", "Visoko", "Prodaja", "Višenamjenski objekt", 380, "420.000 KM", 5, ["S parcelom", "Moguća promjena namjene", "Priključci"], ["poslovni", "polje", "stepenice"]],
      ["Pomoćni objekt s radionicom", "Kiseljak", "Prodaja", "Pomoćni objekt", 60, "45.000 KM", 12, ["S parcelom", "Priključci"], ["dvoriste", "vrata", "garaza"]],
      ["Tavan za adaptaciju u stan", "Sarajevo, Bistrik", "Prodaja", "Podrum / tavan", 70, "85.000 KM", 19, ["Moguća promjena namjene"], ["stepenice", "stari-grad", "vrata"]],
      ["Stara mlinica s parcelom", "Mostar, Blagaj", "Prodaja", "Građevinska cjelina", 140, "160.000 KM", 31, ["S parcelom", "Moguća promjena namjene"], ["stari-grad", "dolina", "dvoriste"]],
      ["Podrum za skladište ili radionicu", "Sarajevo, Hrasno", "Najam", "Podrum / tavan", 45, "350 KM/mj.", 44, ["Priključci"], ["stepenice", "vrata", "poslovni"]],
      ["Bivši zadružni dom za prenamjenu", "Tešanj", "Prodaja", "Višenamjenski objekt", 520, "310.000 KM", 60, ["S parcelom", "Moguća promjena namjene", "Priključci"], ["komsije", "polje", "stepenice"]],
    ]),
  },
];

export const getKategorija = (path: string) => KATEGORIJE.find((k) => k.path === path);
/** Adresa po kategoriji oglasa je prva stranica te kategorije (stan na dan dijeli kategoriju sa stranicom za odmor). */
export const KATEGORIJA_PATH: Partial<Record<CategoryId, string>> = Object.fromEntries([...KATEGORIJE].reverse().map((k) => [k.id, `/${k.path}`]));

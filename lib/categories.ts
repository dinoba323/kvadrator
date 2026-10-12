export type CategoryId =
  | "stanovi"
  | "kuce"
  | "zemljista"
  | "odmor"
  | "poslovni"
  | "turisticki"
  | "investicione"
  | "luksuzne"
  | "garaze"
  | "sobe"
  | "ostalo";

export type Category = {
  id: CategoryId;
  label: string;
  /** Labela polja za tip u pretrazi. */
  type: string;
  types: string[];
  /** Labela polja za površinu. */
  area: string;
  /** Brzi filteri. */
  chips: string[];
};

export const CATS: Category[] = [
  { id: "stanovi", label: "Stanovi", type: "Tip stana", types: ["Svi tipovi", "Garsonijera", "Jednosobni", "Dvosobni", "Trosobni", "Četverosobni i veći", "Penthouse"], area: "Površina od", chips: ["Novogradnja", "Namješteno", "Lift", "Parking", "Balkon"] },
  { id: "kuce", label: "Kuće", type: "Tip kuće", types: ["Sve kuće", "Samostojeća", "Dvojna", "U nizu", "Vila", "Montažna", "Seoska / kamena"], area: "Stambena površina od", chips: ["Bazen", "Garaža", "Okućnica", "Montažna", "Legalizirano"] },
  { id: "zemljista", label: "Zemljišta", type: "Vrsta zemljišta", types: ["Sva zemljišta", "Građevinsko", "Poljoprivredno", "Šumsko", "Turističko", "Industrijsko", "Vinograd / maslinik"], area: "Površina parcele od", chips: ["Građevinska dozvola", "Ravan teren", "Struja i voda", "Uz more", "Asfaltni pristup"] },
  { id: "odmor", label: "Apartmani i kuće za odmor", type: "Tip objekta", types: ["Svi objekti", "Apartman", "Vikendica", "Kuća za odmor", "Brvnara / A-frame", "Planinska koliba"], area: "Površina od", chips: ["Uz more", "Ski-in / ski-out", "Bazen", "Dozvola za najam", "Ljubimci"] },
  { id: "poslovni", label: "Poslovni prostori i objekti", type: "Vrsta prostora", types: ["Svi prostori", "Ured", "Lokal", "Skladište / hala", "Ugostiteljski objekt", "Poslovna zgrada"], area: "Površina od", chips: ["Izlog", "Pješačka zona", "Parking", "Rampa", "Klima"] },
  { id: "turisticki", label: "Turistički smještaj", type: "Vrsta objekta", types: ["Svi objekti", "Hotel", "Hostel", "Pansion", "Apartmanski kompleks", "Kamp"], area: "Površina objekta od", chips: ["S licencom", "Prodaja poslovanja", "Bazen / spa", "Prvi red do mora"] },
  { id: "investicione", label: "Investicione nekretnine", type: "Vrsta investicije", types: ["Sve investicije", "Izdani stan", "Izdani poslovni prostor", "Projekt u izgradnji", "Zemljište za razvoj", "Portfelj"], area: "Površina od", chips: ["Prinos od 6%", "S zakupcem", "Projekti", "Ulaganje do 100.000 €"] },
  { id: "luksuzne", label: "Luksuzne nekretnine", type: "Vrsta nekretnine", types: ["Sve", "Vila", "Penthouse", "Rezidencija", "Imanje", "Chalet"], area: "Površina od", chips: ["Infinity bazen", "Privatna plaža", "Vez za jahtu", "Spa", "Panorama"] },
  { id: "garaze", label: "Garaže", type: "Vrsta", types: ["Sve", "Samostalna garaža", "Garažno mjesto u zgradi", "Otvoreno parkirno mjesto", "Boks"], area: "Površina od", chips: ["Punionica za EV", "Video nadzor", "Daljinski ulaz", "Pristup 24/7"] },
  { id: "sobe", label: "Sobe", type: "Vrsta sobe", types: ["Sve sobe", "Jednokrevetna", "Dvokrevetna", "S privatnom kupaonicom", "Studentski dom"], area: "Površina od", chips: ["Režije uključene", "Blizu fakulteta", "Namješteno", "Prijava prebivališta"] },
  { id: "ostalo", label: "Ostalo", type: "Vrsta", types: ["Sve", "Pomoćni objekt", "Višenamjenski objekt", "Građevinska cjelina", "Podrum / tavan"], area: "Površina od", chips: ["S parcelom", "Moguća promjena namjene", "Priključci"] },
];

export const getCategory = (id: CategoryId) => CATS.find((c) => c.id === id)!;

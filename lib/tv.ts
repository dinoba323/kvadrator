import type { PhotoKey } from "./photos";

/** Epizoda Kvadrator TV-a. `short` su kratki vertikalni videi (do 60 s) za mreže. */
export type Epizoda = {
  slug: string;
  title: string;
  tag: string;
  dur: string;
  photo: PhotoKey;
  date: string;
  desc: string[];
  chapters?: { t: string; label: string }[];
  /** YouTube ID kada video bude objavljen; dok ga nema, prikazuje se naslovna slika. */
  youtube?: string;
  /** Oglas uz video (šifra oglasa). */
  oglas?: string;
  short?: boolean;
};

export const TV_TAGS = ["Video ture", "Znanje", "Montažne kuće", "Novogradnja", "Kvartovi", "Savjeti"] as const;

export const EPIZODE: Epizoda[] = [
  {
    slug: "brvnara-na-jahorini",
    title: "Brvnara na Jahorini: obilazak od podruma do galerije",
    tag: "Video ture",
    dur: "14:20",
    photo: "dolina",
    date: "12.10.2026.",
    desc: [
      "Obilazimo brvnaru 300 metara od ski-staze: dnevni boravak s kaminom, galerija s dvije spavaće sobe i terasa s jacuzzijem.",
      "Pričamo s vlasnikom o troškovima održavanja, popunjenosti tokom sezone i šta kupac dobija uz objekat.",
    ],
    chapters: [
      { t: "0:00", label: "Uvod i lokacija" },
      { t: "1:45", label: "Prizemlje i kamin" },
      { t: "5:10", label: "Galerija i spavaće sobe" },
      { t: "8:30", label: "Terasa i jacuzzi" },
      { t: "11:20", label: "Troškovi i prihod od najma" },
    ],
    oglas: "kv-2026-006021",
  },
  {
    slug: "zk-izvadak-za-pet-minuta",
    title: "Kako pročitati ZK izvadak u pet minuta",
    tag: "Znanje",
    dur: "09:05",
    photo: "stepenice",
    date: "8.10.2026.",
    desc: [
      "ZK izvadak ima tri lista: A list opisuje nekretninu, B list kaže ko je vlasnik, a C list pokazuje terete poput hipoteke.",
      "Na primjeru pravog izvatka pokazujemo šta provjeriti prije kapare i kada zvati advokata.",
    ],
    chapters: [
      { t: "0:00", label: "Zašto je izvadak važan" },
      { t: "1:20", label: "A list: nekretnina" },
      { t: "3:40", label: "B list: vlasnici" },
      { t: "5:50", label: "C list: tereti" },
      { t: "7:45", label: "Šta prije kapare" },
    ],
  },
  {
    slug: "montazna-kuca-od-narudzbe-do-useljenja",
    title: "Montažna kuća od narudžbe do useljenja",
    tag: "Montažne kuće",
    dur: "18:40",
    photo: "brezuljci",
    date: "3.10.2026.",
    desc: [
      "Pratimo montažnu kuću od 120 m² od potpisa ugovora do predaje ključeva: temeljna ploča, montaža, instalacije i završni radovi.",
      "Koliko traje, šta ulazi u cijenu po kvadratu i gdje kupci najčešće doplaćuju.",
    ],
    chapters: [
      { t: "0:00", label: "Ugovor i projekt" },
      { t: "3:15", label: "Temeljna ploča" },
      { t: "7:40", label: "Montaža u dva dana" },
      { t: "12:05", label: "Instalacije i fasada" },
      { t: "16:10", label: "Ključ u ruke" },
    ],
  },
  {
    slug: "sta-pitati-investitora-prije-kapare",
    title: "Šta pitati investitora prije kapare",
    tag: "Novogradnja",
    dur: "11:12",
    photo: "stan-blagovaonica",
    date: "28.9.2026.",
    desc: [
      "Deset pitanja koja svaki kupac stana u izgradnji treba postaviti: dozvole, rok useljenja, garancije, etažiranje i šta ako kasni gradnja.",
    ],
  },
  {
    slug: "vila-uz-more-sta-ulazi-u-cijenu",
    title: "Vila uz more: šta sve ulazi u cijenu",
    tag: "Video ture",
    dur: "07:58",
    photo: "plaza",
    date: "22.9.2026.",
    desc: ["Obilazak vile u prvom redu do mora: bazen, privatni pristup plaži, vez za brod i šta od toga zaista podiže cijenu."],
    oglas: "kv-2026-000912",
  },
  {
    slug: "grbavica-parking-skole-tramvaj",
    title: "Grbavica: parking, škole i tramvaj",
    tag: "Kvartovi",
    dur: "06:30",
    photo: "fico",
    date: "17.9.2026.",
    desc: ["Kako se živi na Grbavici: parking, škole i vrtići, tramvaj i cijene stanova po kvadratu u odnosu na susjedna naselja."],
  },
  {
    slug: "stara-gradnja-ili-novogradnja",
    title: "Stara gradnja ili novogradnja: šta se više isplati",
    tag: "Savjeti",
    dur: "10:15",
    photo: "stan-ulaz",
    date: "12.9.2026.",
    desc: ["Poredimo dva stana iste cijene: debeli zidovi i bolja lokacija naspram lifta, garaže i niskih računa."],
  },
  {
    slug: "kupovina-iz-dijaspore",
    title: "Kupujete stan iz dijaspore? Sve korak po korak",
    tag: "Savjeti",
    dur: "12:40",
    photo: "trg",
    date: "5.9.2026.",
    desc: ["Punomoć, ovjere, plaćanje i uknjižba kada niste u zemlji, i kako prepoznati prevaru prije nego pošaljete novac."],
  },
  {
    slug: "stan-s-balkonom-na-grbavici",
    title: "Trosoban stan s balkonom: obilazak za 10 minuta",
    tag: "Video ture",
    dur: "10:02",
    photo: "stan-balkon",
    date: "1.9.2026.",
    desc: ["Obilazak trosobnog stana na četvrtom spratu: renoviran 2022, garažno mjesto, balkon okrenut jugu."],
    oglas: "kv-2026-004817",
  },
  {
    slug: "stari-grad-zivot-u-carsiji",
    title: "Stari Grad: kako je živjeti u čaršiji",
    tag: "Kvartovi",
    dur: "08:20",
    photo: "stari-grad",
    date: "26.8.2026.",
    desc: ["Turisti, buka, parking i cijene: šta trebate znati prije nego kupite ili iznajmite stan u starom dijelu grada."],
  },

  // kratki videi (do 60 s)
  { slug: "koliko-kosta-kupovina-200000", title: "Koliko zaista košta kupovina od 200.000 KM", tag: "Znanje", dur: "0:36", photo: "trpez", date: "18.10.2026.", short: true,
    desc: ["Porez na promet, agencija, notar, uknjižba i procjena: skoro 17.000 KM više nego što piše u oglasu."] },
  { slug: "5-stvari-prije-kupovine", title: "5 stvari prije kupovine stana", tag: "Znanje", dur: "0:30", photo: "vrata", date: "16.10.2026.", short: true,
    desc: ["Vlasnički list, tereti, etažiranje, upotrebna dozvola i održavanje zgrade."] },
  { slug: "crvene-zastavice-u-oglasu", title: "Crvene zastavice u oglasu", tag: "Savjeti", dur: "0:30", photo: "kuhinja", date: "14.10.2026.", short: true,
    desc: ["Preširok ugao kamere, „hitno“, cijena na upit i oglas bez tlocrta."] },
  { slug: "pogodi-cijenu-grbavica", title: "Pogodi cijenu: stan na Grbavici", tag: "Video ture", dur: "0:30", photo: "stan-dnevni", date: "12.10.2026.", short: true,
    desc: ["20 sekundi obilaska, a onda otkrivamo cijenu. Koliko ste bili blizu?"] },
  { slug: "neto-ili-bruto", title: "Neto ili bruto kvadratura?", tag: "Znanje", dur: "0:30", photo: "soba", date: "10.10.2026.", short: true,
    desc: ["Zašto se stan „smanji“ kada ga izmjerite."] },
  { slug: "najam-ili-kupovina", title: "Najam ili kupovina?", tag: "Savjeti", dur: "0:30", photo: "stan-boravak", date: "8.10.2026.", short: true,
    desc: ["Kirija naspram rate kredita na deset godina."] },
  { slug: "energetski-razred", title: "Šta znači energetski razred A do G", tag: "Znanje", dur: "0:30", photo: "stan-police", date: "6.10.2026.", short: true,
    desc: ["Što je slovo bliže A, manji su računi zimi."] },
  { slug: "stan-skuplji-na-fotografijama", title: "Kako stan izgleda skuplji na fotografijama", tag: "Savjeti", dur: "0:30", photo: "spavaca", date: "4.10.2026.", short: true,
    desc: ["Svjetlo, red i pravi ugao: savjeti za oglašivače."] },
];

export const getEpizoda = (slug: string) => EPIZODE.find((e) => e.slug === slug);

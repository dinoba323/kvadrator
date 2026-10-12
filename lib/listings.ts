import type { CategoryId } from "./categories";
import type { PhotoKey } from "./photos";

/** Šifra (slug) oglasa za stan koji ima vlastitu stranicu. */
export const DEMO_OGLAS_ID = "kv-2026-004817";
export const DEMO_OGLAS_NAJAM_ID = "kv-2026-004818";

export type Transaction = "prodaja" | "najam";

/** Izdvojeni oglasi na početnoj (redizajn). */
export type FeaturedListing = {
  cat: CategoryId;
  photo: PhotoKey;
  badge: string;
  price: string;
  alt: string;
  title: string;
  loc: string;
  facts: string;
  href?: string;
};

export const FEATURED: FeaturedListing[] = [
  { cat: "stanovi", photo: "glavna", badge: "Stan · prodaja", price: "147.800 €", alt: "≈ 289.000 KM", title: "Trosoban stan s balkonom i garažnim mjestom", loc: "Hrasno, Novo Sarajevo", facts: "78 m² · 3 sobe · 4. kat · lift", href: `/oglas/${DEMO_OGLAS_ID}` },
  { cat: "kuce", photo: "vrata", badge: "Kuća · prodaja", price: "285.000 €", alt: "≈ 557.400 KM", title: "Samostojeća kuća s uređenom okućnicom", loc: "Ilidža, Sarajevo", facts: "165 m² · parcela 620 m² · 2 etaže" },
  { cat: "luksuzne", photo: "hero", badge: "Luksuzno", price: "Cijena na upit", alt: "", title: "Penthouse s krovnom terasom i panoramom grada", loc: "Centar, Sarajevo", facts: "210 m² · terasa 120 m² · 3 spavaće" },
  { cat: "zemljista", photo: "zemljiste", badge: "Zemljište", price: "54.000 €", alt: "≈ 105.600 KM", title: "Građevinsko zemljište, ravan teren, sve komunalije", loc: "Vogošća, Sarajevo", facts: "820 m² · građevinsko · građ. dozvola" },
  { cat: "poslovni", photo: "poslovni", badge: "Poslovni · najam", price: "1.200 €/mj.", alt: "", title: "Uredski prostor u centru, uređen i klimatiziran", loc: "Centar, Sarajevo", facts: "85 m² · 2. kat · parking" },
  { cat: "odmor", photo: "spavaca", badge: "Odmor", price: "96.000 €", alt: "≈ 187.800 KM", title: "Apartman na planini, ski-in / ski-out", loc: "Jahorina", facts: "54 m² · 4 gosta · dozvola za najam" },
  { cat: "garaze", photo: "garaza", badge: "Garaža", price: "18.000 €", alt: "≈ 35.200 KM", title: "Garažno mjesto u podzemnoj garaži s punionicom", loc: "Ilidža, Sarajevo", facts: "14 m² · razina -1 · video nadzor" },
  { cat: "sobe", photo: "kuhinja", badge: "Soba · najam", price: "220 €/mj.", alt: "", title: "Soba blizu fakulteta, režije uključene", loc: "Bistrik, Sarajevo", facts: "14 m² · zajednička kuhinja · 2 cimera" },
];

/** Deset izmišljenih oglasa nad kojima radi demo pametne pretrage. */
export type DemoAd = {
  cat: CategoryId;
  tx: Transaction;
  photo: PhotoKey;
  title: string;
  city: string;
  hood: string;
  price: number;
  area: number;
  rooms: number;
  floor: number;
  f: string[];
  tags: string[];
  href?: string;
};

export const AD: DemoAd[] = [
  { cat: "stanovi", tx: "prodaja", photo: "glavna", title: "Trosoban stan s balkonom i garažnim mjestom", city: "Novo Sarajevo", hood: "Hrasno", price: 147800, area: 78, rooms: 3, floor: 4, f: ["balkon", "lift", "garaža", "tramvaj"], tags: ["svijetlo", "mirno"], href: `/oglas/${DEMO_OGLAS_ID}` },
  { cat: "stanovi", tx: "prodaja", photo: "kuhinja", title: "Trosoban stan u novogradnji, 2. kat", city: "Ilidža", hood: "Stup", price: 139000, area: 72, rooms: 3, floor: 2, f: ["balkon", "lift", "parking", "novogradnja"], tags: ["novo", "park", "mirno"] },
  { cat: "stanovi", tx: "prodaja", photo: "spavaca", title: "Trosoban stan u centru, renoviran", city: "Centar", hood: "Sarajevo", price: 168000, area: 84, rooms: 3, floor: 3, f: ["balkon", "lift", "tramvaj"], tags: ["centar", "renovirano"] },
  { cat: "stanovi", tx: "prodaja", photo: "trpez", title: "Dvosoban stan s lođom", city: "Novi Grad", hood: "Sarajevo", price: 118000, area: 58, rooms: 2, floor: 0, f: ["lodja", "parking"], tags: ["mirno"] },
  { cat: "stanovi", tx: "najam", photo: "vrata", title: "Namješten dvosoban stan", city: "Centar", hood: "Sarajevo", price: 650, area: 55, rooms: 2, floor: 2, f: ["namješteno", "klima", "tramvaj", "lift"], tags: ["centar"] },
  { cat: "kuce", tx: "prodaja", photo: "vrata", title: "Samostojeća kuća s uređenom okućnicom", city: "Ilidža", hood: "Sarajevo", price: 285000, area: 165, rooms: 5, floor: 0, f: ["garaža", "okućnica", "parking"], tags: ["mirno", "vrt", "obitelj"] },
  { cat: "odmor", tx: "prodaja", photo: "spavaca", title: "Apartman ski-in / ski-out", city: "Jahorina", hood: "Pale", price: 96000, area: 54, rooms: 2, floor: 1, f: ["ski", "parking", "balkon"], tags: ["planina", "ski"] },
  { cat: "zemljista", tx: "prodaja", photo: "zemljiste", title: "Građevinsko zemljište, ravan teren", city: "Vogošća", hood: "Sarajevo", price: 54000, area: 820, rooms: 0, floor: 0, f: ["struja", "voda", "građevinska dozvola"], tags: ["ravno", "mirno"] },
  { cat: "poslovni", tx: "najam", photo: "poslovni", title: "Uredski prostor, uređen i klimatiziran", city: "Centar", hood: "Sarajevo", price: 1200, area: 85, rooms: 0, floor: 2, f: ["klima", "parking", "lift"], tags: ["centar"] },
  { cat: "sobe", tx: "najam", photo: "kuhinja", title: "Soba blizu fakulteta, režije uključene", city: "Bistrik", hood: "Sarajevo", price: 220, area: 14, rooms: 1, floor: 1, f: ["namješteno", "fakultet", "režije"], tags: ["student"] },
];

/** Izdvojeni stanovi na prvoj verziji početne (Main). */
export type V1Listing = {
  photo: PhotoKey;
  photoAlt: string;
  bg: "sky" | "ice";
  badge: string;
  price: string;
  title: string;
  loc: string;
  facts: string[];
  href: string;
};

export const V1_FEATURED: V1Listing[] = [
  { photo: "glavna", photoAlt: "Dnevni boravak", bg: "sky", badge: "Sniženo −5%", price: "289.000 KM", title: "Trosoban stan s balkonom i garažom", loc: "Novo Sarajevo, Sarajevo", facts: ["78 m²", "3 sobe", "4. kat"], href: `/oglas/${DEMO_OGLAS_ID}` },
  { photo: "spavaca", photoAlt: "Spavaća soba", bg: "ice", badge: "Najam", price: "450 KM/mj.", title: "Namještena garsonijera u centru", loc: "Centar, Sarajevo", facts: ["28 m²", "1 soba", "2. kat"], href: "#" },
  { photo: "kuhinja", photoAlt: "Kuhinja", bg: "sky", badge: "Novogradnja", price: "238.500 KM", title: "Dvosoban stan u novogradnji", loc: "Ilidža, Sarajevo", facts: ["62 m²", "2 sobe", "3. kat"], href: "#" },
  { photo: "trpez", photoAlt: "Dnevni boravak s trpezarijom", bg: "ice", badge: "Privatni oglašivač", price: "168.000 KM", title: "Jednoiposoban stan, useljiv odmah", loc: "Grbavica, Sarajevo", facts: ["41 m²", "1,5 soba", "1. kat"], href: "#" },
];

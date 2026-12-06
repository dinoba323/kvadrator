import type { CategoryId } from "./categories";
import type { Transaction } from "./listings";
import { OGLASI_PO_TIPU } from "./oglasiPoTipu";
import type { PhotoKey } from "./photos";

/** Red u grupi atributa; `phase2` = atribut nije u MVP-u prema katalogu. */
export type AttrRow = { dt: string; dd: string; proposal?: boolean; phase2?: boolean };

/** Grupa atributa (accordion "Podaci o oglasu"). */
export type AttrGroup = { title: string; rows: AttrRow[]; open?: boolean; proposal?: boolean };

export type Oglas = {
  slug: string;
  code: string;
  cat: CategoryId;
  catLabel: string;
  vrsta: Transaction;
  /** Prikaz vrste oglasa, npr. "Prodaja", "Najam", "Zakup", "Najam po noći". */
  vrstaLabel: string;
  title: string;
  location: string;
  crumbCity: string;
  badges: string[];
  photos: { k: PhotoKey; alt: string }[];
  photoCount: number;
  keyFacts: { icon: "area" | "rooms" | "floor" | "year"; value: string; sub: string }[];
  description: string[];
  groups: AttrGroup[];
  attrCount: number;
  price: { main: string; sub: string; old?: string; discount?: string; pin: string };
  advertiser: { name: string; role: string; phone: string; private: boolean };
  inquiry: string;
  published: string;
  updated: string;
  nearby: { label: string; distance: string }[];
  mapArea: string;
  mapLabels: [string, string, string];
  directions: string;
  /** "Zašto baš ova nekretnina": vlastite stavke oglasa umjesto zajedničkih za kategoriju */
  istaknuto?: { icon: string; title: string; text: string }[];
  /** uloga oglašivača ispod imena, kad nije privatna osoba ni agencija (npr. "Investitor") */
  uloga?: string;
};

/** Primjer oglasa za svaki tip nekretnine (generisano iz kataloga atributa u docs/atributi). */
export const OGLASI: Oglas[] = OGLASI_PO_TIPU;

export const getOglas = (slug: string) => OGLASI.find((o) => o.slug === slug.toLowerCase());

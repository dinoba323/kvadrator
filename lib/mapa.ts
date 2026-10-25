import type { PhotoKey } from "./photos";

/**
 * Približne koordinate kvartova iz primjera oglasa (centar kvarta, ne tačna adresa).
 * Pravi oglasi bi imali svoje koordinate; do tada pretraga na mapi koristi ovu tabelu.
 */
export const LOKACIJE: Record<string, [number, number]> = {
  "Butmir, Ilidža": [43.8226, 18.336],
  "Grbavica, Novo Sarajevo, Sarajevo": [43.8513, 18.3906],
  "Hrasno, Novo Sarajevo, Sarajevo": [43.8468, 18.379],
  "Jahorina – Poljice, Pale": [43.7383, 18.565],
  "Koševsko brdo, Centar, Sarajevo": [43.868, 18.403],
  "Marijin Dvor, Centar, Sarajevo": [43.8563, 18.405],
  "Moluni, Neum": [42.925, 17.615],
  "Rakovica, Ilidža": [43.817, 18.285],
  "Stari grad, Mostar": [43.3375, 17.815],
  "Ugorsko, Vogošća": [43.91, 18.35],
};

/** Oglas na mapi: podaci za karticu u listi i za oznaku s cijenom. */
export type MapListing = {
  slug: string;
  title: string;
  loc: string;
  price: string;
  area: string;
  vrsta: string;
  photo: PhotoKey;
  lat: number;
  lng: number;
};

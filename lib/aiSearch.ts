/**
 * Demo "pametne pretrage": upit tumače jednostavna pravila u pregledniku nad
 * deset primjera oglasa (lib/listings.ts → AD). U pravom sustavu to radi jezički
 * model nad stvarnom bazom oglasa.
 */
import type { CategoryId } from "./categories";
import { EUR_KM, fmt } from "./format";
import { AD, type DemoAd, type Transaction } from "./listings";

export type ParsedQuery = {
  cat?: CategoryId;
  tx: Transaction;
  rooms?: number;
  max?: number;
  minArea?: number;
  city?: string;
  f: string[];
  notGround?: boolean;
  tags: string[];
};

export type QueryChip = { k: string; v: string };

export type QueryResult = {
  a: DemoAd;
  score: number;
  why: string[];
  miss: string[];
};

const CITY = ["Novo Sarajevo", "Ilidža", "Vogošća", "Novi Grad", "Bistrik", "Hrasno", "Jahorina", "Sarajevo", "Centar", "Mostar", "Zagreb", "Beograd"];
const SARAJEVO_PARTS = ["Novo Sarajevo", "Ilidža", "Vogošća", "Novi Grad", "Bistrik", "Centar", "Hrasno"];

const FEATURES: [string, string][] = [
  ["balkon", "balkon"], ["lift", "lift"], ["parking", "parking"], ["garaž", "garaža"], ["garaz", "garaža"],
  ["klim", "klima"], ["namješten", "namješteno"], ["namjesten", "namješteno"], ["tramvaj", "tramvaj"],
  ["novogradnj", "novogradnja"], ["lođ", "lodja"], ["okućnic", "okućnica"], ["fakultet", "fakultet"],
  ["režij", "režije"], ["ski", "ski"], ["građevinsk", "građevinska dozvola"],
];

const TAGS: [string, string][] = [
  ["mirn", "mirno"], ["svijetl", "svijetlo"], ["park", "park"], ["centar", "centar"], ["obitelj", "obitelj"], ["novo", "novo"],
];

const CAT_LABEL: Partial<Record<CategoryId, string>> = {
  stanovi: "Stanovi", kuce: "Kuće", zemljista: "Zemljišta", odmor: "Apartmani i odmor",
  poslovni: "Poslovni prostori", sobe: "Sobe", garaze: "Garaže",
};

export const EXAMPLES = [
  "Trosoban stan u Sarajevu do 150.000 € s balkonom, ne u prizemlju, mirna lokacija",
  "Kuća s okućnicom i garažom u Ilidži",
  "Namješten stan za najam u centru, blizu tramvaja, do 700 €",
  "Apartman na Jahorini ski-in",
  "Soba za studenta, režije uključene, do 250 €",
];

export function parseQuery(q: string): ParsedQuery {
  const t = q.toLowerCase();
  const has = (...w: string[]) => w.some((x) => t.includes(x));
  const p: ParsedQuery = { tx: "prodaja", f: [], tags: [] };

  if (has("zemljište", "zemljiste", "parcel")) p.cat = "zemljista";
  else if (has("apartman", "vikendic", "jahorin", "bjelašnic", "ski-in", "ski in")) p.cat = "odmor";
  else if (has("kuća", "kuca", "kuću", "vila")) p.cat = "kuce";
  else if (has("ured", "lokal", "poslovn")) p.cat = "poslovni";
  else if (/(^|[^a-zčćšđž])(stan|stana|stanu|garsonier\w*|\w*soban|\w*sobni)([^a-zčćšđž]|$)/.test(t)) p.cat = "stanovi";
  else if (/(^|[^a-zčćšđž])(soba|sobu|sobe|cimer\w*)([^a-zčćšđž]|$)|student/.test(t)) p.cat = "sobe";
  else if (has("garaž", "garaz")) p.cat = "garaze";

  p.tx = has("najam", "iznajm", "zakup", "mjesečno", "/mj") || p.cat === "sobe" ? "najam" : "prodaja";

  let m = t.match(/(\d)\s*[- ]?\s*(sob|soban|sobn)/);
  if (m) p.rooms = parseInt(m[1], 10);
  else if (has("garsonier")) p.rooms = 1;
  else if (has("jednosoban")) p.rooms = 1;
  else if (has("dvosoban")) p.rooms = 2;
  else if (has("trosoban")) p.rooms = 3;
  else if (has("četverosoban", "cetverosoban")) p.rooms = 4;

  m = t.match(/(?:do|ispod|max(?:imalno)?|najviše|budžet)\s*(\d[\d.,]*)\s*(k|€|eur|km|maraka)?/);
  if (m) {
    let v = parseFloat(m[1].replace(/\./g, "").replace(",", "."));
    const u = m[2] || "";
    if (u === "k") v *= 1000;
    if (u === "km" || u === "maraka") v = Math.round(v / EUR_KM);
    if (v < 1000 && !u && p.tx === "prodaja") v *= 1000;
    p.max = v;
  }

  m = t.match(/(?:od|najmanje|min\.?)\s*(\d+)\s*(?:m2|m²|kvadrat)/);
  if (m) p.minArea = parseInt(m[1], 10);

  CITY.forEach((c) => {
    if (!p.city && t.includes(c.toLowerCase().slice(0, Math.min(5, c.length - 1)).trim())) p.city = c;
  });
  if (t.includes("sarajev") && !p.city) p.city = "Sarajevo";

  FEATURES.forEach(([needle, feat]) => {
    if (t.includes(needle) && !p.f.includes(feat)) p.f.push(feat);
  });
  if (has("ne u prizemlju", "nije prizemlje", "ne prizemlj", "iznad prizemlja")) p.notGround = true;
  TAGS.forEach(([needle, tag]) => {
    if (t.includes(needle) && !p.tags.includes(tag)) p.tags.push(tag);
  });
  return p;
}

export function runQuery(q: string): { p: ParsedQuery; chips: QueryChip[]; res: QueryResult[] } {
  const p = parseQuery(q);

  const chips: QueryChip[] = [];
  if (p.cat && CAT_LABEL[p.cat]) chips.push({ k: "Kategorija", v: CAT_LABEL[p.cat]! });
  chips.push({ k: "Ponuda", v: p.tx === "najam" ? "Najam" : "Prodaja" });
  if (p.rooms) chips.push({ k: "Sobe", v: String(p.rooms) });
  if (p.city) chips.push({ k: "Lokacija", v: p.city });
  if (p.max) chips.push({ k: "Cijena do", v: fmt(p.max) + (p.tx === "najam" ? " €/mj." : " €") });
  if (p.minArea) chips.push({ k: "Površina od", v: p.minArea + " m²" });
  p.f.forEach((x) => chips.push({ k: "Sadržaj", v: x }));
  if (p.notGround) chips.push({ k: "Kat", v: "ne prizemlje" });
  p.tags.forEach((x) => chips.push({ k: "Opis (semantika)", v: x }));

  const res: QueryResult[] = [];
  AD.forEach((a) => {
    if (p.cat && a.cat !== p.cat) return;
    if (a.tx !== p.tx) return;
    let score = 50;
    const why: string[] = [];
    const miss: string[] = [];
    if (p.city) {
      if (a.city === p.city || a.hood === p.city) {
        score += 12;
        why.push("lokacija " + p.city);
      } else if (p.city === "Sarajevo" && SARAJEVO_PARTS.includes(a.city)) {
        score += 8;
      } else {
        score -= 20;
        miss.push("druga lokacija");
      }
    }
    if (p.rooms) {
      if (a.rooms === p.rooms) {
        score += 12;
        why.push(p.rooms + " sobe");
      } else {
        score -= 12;
        miss.push(a.rooms + " sobe umjesto " + p.rooms);
      }
    }
    if (p.max) {
      if (a.price <= p.max) {
        score += 12;
        why.push("cijena u budžetu");
      } else if (a.price <= p.max * 1.12) {
        score -= 6;
        miss.push("cijena " + Math.round((a.price / p.max - 1) * 100) + "% iznad budžeta");
      } else {
        score -= 30;
        miss.push("iznad budžeta");
      }
    }
    if (p.minArea) {
      if (a.area >= p.minArea) {
        score += 6;
        why.push("površina " + a.area + " m²");
      } else {
        score -= 10;
        miss.push("manja površina");
      }
    }
    p.f.forEach((x) => {
      if (a.f.includes(x)) {
        score += 5;
        why.push(x);
      } else {
        score -= 7;
        miss.push("nema: " + x);
      }
    });
    if (p.notGround) {
      if (a.floor >= 1) {
        score += 4;
        why.push("nije prizemlje");
      } else {
        score -= 12;
        miss.push("prizemlje");
      }
    }
    p.tags.forEach((x) => {
      if (a.tags.includes(x)) {
        score += 3;
        why.push("opis: " + x);
      }
    });
    if (score < 38) return;
    res.push({ a, score: Math.min(99, score), why, miss });
  });
  res.sort((x, y) => y.score - x.score);
  return { p, chips, res: res.slice(0, 6) };
}

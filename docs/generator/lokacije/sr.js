// Iz wikiteksta "Municipalities and cities of Serbia" (en.wikipedia) izvlači opštine i gradove po okruzima -> sr.json
// (bez Kosova i Metohije); Beograd sa 17 gradskih opština.
const fs = require("fs");
const OKRUG = {
  Bor: "Borski okrug", "Braničevo": "Braničevski okrug", Jablanica: "Jablanički okrug", Kolubara: "Kolubarski okrug", "Mačva": "Mačvanski okrug",
  Moravica: "Moravički okrug", "Nišava": "Nišavski okrug", "Pčinja": "Pčinjski okrug", Pirot: "Pirotski okrug", Podunavlje: "Podunavski okrug",
  Pomoravlje: "Pomoravski okrug", Rasina: "Rasinski okrug", "Raška": "Raški okrug", "Šumadija": "Šumadijski okrug", Toplica: "Toplički okrug",
  "Zaječar": "Zaječarski okrug", Zlatibor: "Zlatiborski okrug", "North Bačka": "Severnobački okrug", "Central Banat": "Srednjobanatski okrug",
  "North Banat": "Severnobanatski okrug", "South Banat": "Južnobanatski okrug", "West Bačka": "Zapadnobački okrug", "South Bačka": "Južnobački okrug",
  Srem: "Sremski okrug",
};
const okrug = (en) => {
  const k = en.replace(/\|.*$/, "").replace(/ District$/, "").trim();
  if (!OKRUG[k]) throw new Error("nepoznat okrug: " + en);
  return OKRUG[k];
};
const naziv = (link) => {
  const [t, d] = link.split("|");
  return (d ?? t.replace(/\s*\(.*\)$/, "").replace(/,.*$/, "")).trim();
};

const w = require("./rs.json").parse.wikitext["*"];
const opstine = w.slice(w.indexOf("===List of municipalities==="), w.indexOf("==Cities=="));
const gradovi = w.slice(w.indexOf("===List of cities==="), w.indexOf("==Municipalities of Kosovo=="));
const out = {};
const add = (o, n, v) => (out[o] ??= []).push([n, v]);

for (const m of opstine.matchAll(/\|\|\s*\[\[([^\]]+)\]\]\s*\|\|\s*\[\[([^\]]+ District)\]\]/g)) add(okrug(m[2]), naziv(m[1]), "opština");
for (const m of gradovi.matchAll(/(?:rowspan="?\d+"?\|)?\[\[([^\]]+)\]\]\s*\|\|\s*(?:rowspan="?\d+"?\|)?\s*\[\[([^\]]+ District)\]\]/g)) add(okrug(m[2]), naziv(m[1]), "grad");
// Beograd: gradske opštine iz tabele gradova (redovi poslije "Belgrade")
const bg = gradovi.slice(gradovi.indexOf("[[Belgrade]]"));
const BG_OPSTINE = [...bg.matchAll(/\|\|?\s*\[\[([^\]]+)\]\]\s*\|\|\s*[\d,.]+/g)].map((m) => naziv(m[1]));

let g = 0, o = 0;
for (const [k, l] of Object.entries(out)) {
  const gg = l.filter((x) => x[1] === "grad").length;
  g += gg; o += l.length - gg;
  console.log(k.padEnd(26), "gradova", gg, "opština", l.length - gg);
}
console.log("UKUPNO gradova", g, "opština", o, "| Beograd gradskih opština", BG_OPSTINE.length, BG_OPSTINE.join(", "));
fs.writeFileSync("sr.json", JSON.stringify({ okruzi: out, beograd: BG_OPSTINE }, null, 1));

// Iz wikiteksta (en.wikipedia) izvlači gradove i općine Hrvatske po županijama -> hr.json
const fs = require("fs");
const ZUP = [
  ["Zagreb County", "Zagrebačka županija"], ["Krapina-Zagorje", "Krapinsko-zagorska županija"], ["Sisak-Moslavina", "Sisačko-moslavačka županija"],
  ["Karlovac", "Karlovačka županija"], ["Varaždin", "Varaždinska županija"], ["Koprivnica-Križevci", "Koprivničko-križevačka županija"],
  ["Bjelovar-Bilogora", "Bjelovarsko-bilogorska županija"], ["Primorje-Gorski Kotar", "Primorsko-goranska županija"], ["Lika-Senj", "Ličko-senjska županija"],
  ["Virovitica-Podravina", "Virovitičko-podravska županija"], ["Požega-Slavonia", "Požeško-slavonska županija"], ["Brod-Posavina", "Brodsko-posavska županija"],
  ["Zadar", "Zadarska županija"], ["Osijek-Baranja", "Osječko-baranjska županija"], ["Šibenik-Knin", "Šibensko-kninska županija"],
  ["Vukovar-S", "Vukovarsko-srijemska županija"], ["Split-Dalmatia", "Splitsko-dalmatinska županija"], ["Istria", "Istarska županija"],
  ["Dubrovnik-Neretva", "Dubrovačko-neretvanska županija"], ["Međimurje", "Međimurska županija"], ["Zagreb", "Grad Zagreb"],
];
const zup = (en) => {
  const hit = ZUP.find(([k]) => en.replace(/^City of /, "").startsWith(k));
  if (!hit) throw new Error("nepoznata županija: " + en);
  return hit[1];
};
const naziv = (link) => {
  const [t, d] = link.split("|");
  return (d ?? t.replace(/\s*\(.*\)$/, "").replace(/,.*$/, "")).trim();
};

const out = {};
const add = (z, n, vrsta) => ((out[z] ??= []).push([n, vrsta]));

// općine: ====X County==== pa * [[...]]
const mun = require("./Municipalities_of_Croatia.json").parse.wikitext["*"];
let cur = null;
for (const line of mun.split("==See also==")[0].split("\n")) {
  const h = line.match(/^====\s*(.+?)\s*====\s*$/);
  if (h) { cur = zup(h[1]); continue; }
  const b = line.match(/^\*\s*\[\[([^\]]+)\]\]/);
  if (b && cur) add(cur, naziv(b[1]), "općina");
}
// gradovi: tabela |[[Grad]] ¤||{{flag|Županija}}
const cit = require("./List_of_cities_and_towns_in_Croatia.json").parse.wikitext["*"];
for (const m of cit.matchAll(/^\|\s*\[\[([^\]]+)\]\][^|]*\|\|\s*\{\{flag\|([^}|]+)/gm)) add(zup(m[2].trim()), naziv(m[1]), "grad");

// gradovi koje regex na tabeli en.wikipedije ne uhvati (provjereno s hr.wikipedia: 128 gradova)
for (const [z, n] of [
  ["Primorsko-goranska županija", "Čabar"], ["Međimurska županija", "Čakovec"], ["Bjelovarsko-bilogorska županija", "Čazma"],
  ["Osječko-baranjska županija", "Đakovo"], ["Koprivničko-križevačka županija", "Đurđevac"], ["Ličko-senjska županija", "Otočac"],
  ["Šibensko-kninska županija", "Šibenik"], ["Vukovarsko-srijemska županija", "Županja"],
])
  if (!out[z].some((x) => x[0] === n)) add(z, n, "grad");
// hrvatski pravopis naziva (prema hr.wikipedia)
const HRV = { "Zlatar-Bistrica": "Zlatar Bistrica", "Dubrovačko Primorje": "Dubrovačko primorje", "Župa Dubrovačka": "Župa dubrovačka", Vinodol: "Vinodolska općina", "Otok Dalmatinski": "Otok" };
for (const l of Object.values(out)) for (const x of l) x[0] = HRV[x[0]] ?? x[0];

const tot = { grad: 0, općina: 0 };
for (const [z, l] of Object.entries(out)) {
  const g = l.filter((x) => x[1] === "grad").length;
  tot.grad += g; tot.općina += l.length - g;
  console.log(z.padEnd(36), "gradova", g, "općina", l.length - g);
}
console.log("UKUPNO", tot);
fs.writeFileSync("hr.json", JSON.stringify(out, null, 1));

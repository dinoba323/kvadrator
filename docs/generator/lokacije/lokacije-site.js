// Iz lokacije-site.json (piše ga lokacije.js) pravi lib/lokacijeData.ts za sajt.
// Pokretanje: node lokacije-site.js <putanja do lib/lokacijeData.ts>
const fs = require("fs");
const path = require("path");
const OUT = process.argv[2];
const d = require(path.join(__dirname, "lokacije-site.json"));
const M = { "Bosna i Hercegovina": "ba", Hrvatska: "hr", Srbija: "rs", "Crna Gora": "me" };
const MARKETS = ["ba", "hr", "rs", "me"];

const regije = Object.fromEntries(MARKETS.map((m) => [m, []]));
for (const [drz, ent, reg, mj] of d.rows) {
  const m = M[drz];
  let r = regije[m].find((x) => x[0] === reg);
  if (!r) regije[m].push((r = [reg, ent, []]));
  r[2].push(mj);
}
const naselja = Object.fromEntries(MARKETS.map((m) => [m, []]));
for (const [drz, reg, opc, n] of d.naselja) naselja[M[drz]].push([n, reg, opc]);

const j = (v) => JSON.stringify(v);
const blok = (obj) => MARKETS.map((m) => `  ${m}: [\n${obj[m].map((r) => `    ${j(r)},`).join("\n")}\n  ],`).join("\n");
const ts = `// Generisano iz tabele lokacija (docs/lokacije-bih.xlsx, generator u docs/generator/lokacije/) — ne uređivati ručno.
import type { Market } from "./i18n";

/**
 * Regije i mjesta po državi (tržištu), istim redom kao u tabeli:
 * [regija (kanton / regija / županija / region), entitet ili distrikt (samo BiH), gradovi / općine / mjesta].
 */
export const LOKACIJE_DATA: Record<Market, [regija: string, entitet: string, mjesta: string[]][]> = {
${blok(regije)}
};

/** Veća naselja i dijelovi gradova: [naselje, regija, grad / općina kojem pripada]. */
export const NASELJA_DATA: Record<Market, [naselje: string, regija: string, mjesto: string][]> = {
${blok(naselja)}
};
`;
fs.writeFileSync(OUT, ts);
console.log(MARKETS.map((m) => `${m}: ${regije[m].length} regija, ${regije[m].reduce((a, r) => a + r[2].length, 0)} mjesta, ${naselja[m].length} naselja`).join("; "));

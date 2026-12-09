/**
 * Pravi lib/granice.json: granice država (BiH, Hrvatska, Srbija, Crna Gora), kantona BiH i županija Hrvatske za mapu oglasa.
 *
 * Izvor: OpenStreetMap (ODbL, © OpenStreetMap), oblici relacija s https://polygons.openstreetmap.fr
 * (get_geojson.py?id=<relacija>&params=0), svi iz istog izvora da se zajedničke granice poklapaju:
 *   <folder>/BIH-OSM.geojson, HRV-OSM, SRB-OSM, MNE-OSM (države), <folder>/kantoni/<relacija>.geojson i <folder>/zupanije/<relacija>.geojson.
 * Pokretanje: node scripts/napravi-granice.mjs <folder s .geojson datotekama>
 *
 * Crtaju se samo kopnene granice (vidi naMoru). Linije se pojednostavljuju (Douglas-Peucker, oko 100 m) i koordinate zaokružuju na 4 decimale,
 * jer se granice crtaju samo do zuma 10. Za svaki kanton i županiju se računa tačka za naziv (unutar oblika, na kopnu).
 */
import fs from "node:fs";
import path from "node:path";

const izvor = process.argv[2];
if (!izvor) throw new Error("Navedite folder s .geojson datotekama");
const ucitaj = (ime) => JSON.parse(fs.readFileSync(path.join(izvor, `${ime}.geojson`), "utf8"));
/** Geometrija iz GeoJSON datoteke (polygons.openstreetmap.fr daje samu geometriju, bez features). */
const geometrija = (j) => (j.features ? j.features[0].geometry : j);

const TOLERANCIJA = 0.001; // stepeni, oko 100 m (na zumu 10 je piksel oko 110 m), pa se zajednička granica dvije države ne razilazi

/** Douglas-Peucker nad nizom [lng, lat]. */
function pojednostavi(t, tol) {
  if (t.length < 3) return t;
  const zadrzi = new Uint8Array(t.length);
  zadrzi[0] = zadrzi[t.length - 1] = 1;
  const stek = [[0, t.length - 1]];
  while (stek.length) {
    const [a, b] = stek.pop();
    let max = 0;
    let idx = -1;
    const [ax, ay] = t[a];
    const [bx, by] = t[b];
    const dx = bx - ax;
    const dy = by - ay;
    const d2 = dx * dx + dy * dy;
    for (let i = a + 1; i < b; i++) {
      const [px, py] = t[i];
      let u = d2 ? ((px - ax) * dx + (py - ay) * dy) / d2 : 0;
      u = Math.max(0, Math.min(1, u));
      const ex = ax + u * dx - px;
      const ey = ay + u * dy - py;
      const d = ex * ex + ey * ey;
      if (d > max) {
        max = d;
        idx = i;
      }
    }
    if (idx >= 0 && max > tol * tol) {
      zadrzi[idx] = 1;
      stek.push([a, idx], [idx, b]);
    }
  }
  return t.filter((_, i) => zadrzi[i]);
}

/** Vanjski prstenovi poligona (rupe se ne crtaju), kao [lat, lng] zaokruženo na 4 decimale. */
function prstenovi(geom) {
  const poligoni = geom.type === "Polygon" ? [geom.coordinates] : geom.coordinates;
  return poligoni
    .map((p) => pojednostavi(p[0], TOLERANCIJA))
    .filter((r) => r.length >= 4)
    .map((r) => r.map(([lng, lat]) => [+lat.toFixed(4), +lng.toFixed(4)]));
}

/*
 * Samo kopnene granice: OSM granice država idu i morem (teritorijalne vode), a te dijelove ne crtamo.
 * Kopno su oblici geoBoundaries ADM0 (<folder>/BIH-ADM0.geojson, HRV-, SRB-, MNE-), koji prate obalu.
 * Dio granice dalje od 0,75 km izvan kopna je more: kopnene granice se od tih oblika razilaze najviše
 * oko 0,6 km, a morske granice su od obale udaljene najmanje oko 0,9 km (granica teritorijalnih voda oko 22 km).
 */
const MORE_KM = 0.75;
const KOS = Math.cos((44 * Math.PI) / 180);
const kopno = ["BIH", "HRV", "SRB", "MNE"].flatMap((iso) => {
  const g = geometrija(ucitaj(`${iso}-ADM0`));
  return (g.type === "Polygon" ? [g.coordinates] : g.coordinates).map((p) => p[0]);
});
/** Ivice kopna u mreži od 0,1°, da se udaljenost ne računa do svih ivica. */
const mreza = new Map();
const celija = (x, y) => `${Math.floor(x * 10)},${Math.floor(y * 10)}`;
for (const r of kopno)
  for (let i = 1; i < r.length; i++) {
    const [a, b] = [r[i - 1], r[i]];
    for (let x = Math.floor(Math.min(a[0], b[0]) * 10); x <= Math.floor(Math.max(a[0], b[0]) * 10); x++)
      for (let y = Math.floor(Math.min(a[1], b[1]) * 10); y <= Math.floor(Math.max(a[1], b[1]) * 10); y++) {
        const k = `${x},${y}`;
        if (!mreza.has(k)) mreza.set(k, []);
        mreza.get(k).push([a, b]);
      }
  }
function naKopnu([x, y]) {
  return kopno.some((r) => {
    let u = false;
    for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
      const [xi, yi] = r[i];
      const [xj, yj] = r[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) u = !u;
    }
    return u;
  });
}
/** Ćelija bez ijedne ivice kopna je cijela na kopnu ili cijela na moru: rezultat se pamti po ćeliji (inače je naKopnu prespor). */
const celijaNaKopnu = new Map();
function naKopnuBrzo(p) {
  const k = celija(p[0], p[1]);
  if (mreza.has(k)) return naKopnu(p);
  if (!celijaNaKopnu.has(k)) celijaNaKopnu.set(k, naKopnu(p));
  return celijaNaKopnu.get(k);
}
/** Udaljenost tačke [lng, lat] do obale u km (gleda ivice u susjednim ćelijama; dalje od oko 8 km je Infinity). */
function doObaleKm(p) {
  const [x, y] = p;
  const [cx, cy] = celija(x, y).split(",").map(Number);
  let min = Infinity;
  for (let i = cx - 1; i <= cx + 1; i++)
    for (let j = cy - 1; j <= cy + 1; j++)
      for (const [[ax, ay], [bx, by]] of mreza.get(`${i},${j}`) ?? []) {
        const dx = (bx - ax) * KOS;
        const dy = by - ay;
        const px = (x - ax) * KOS;
        const py = y - ay;
        const d2 = dx * dx + dy * dy;
        const t = d2 ? Math.max(0, Math.min(1, (px * dx + py * dy) / d2)) : 0;
        min = Math.min(min, Math.hypot(px - t * dx, py - t * dy) * 111);
      }
  return min;
}
/** Je li tačka [lng, lat] više od MORE_KM izvan kopna: blizu obale nije more, dalje od nje odlučuje je li na kopnu. */
const naMoru = (p) => doObaleKm(p) > MORE_KM && !naKopnuBrzo(p);

/** Kopneni dijelovi vanjskih prstenova kao linije [lat, lng] (dio na moru prekida liniju). */
function kopneneLinije(geom) {
  const poligoni = geom.type === "Polygon" ? [geom.coordinates] : geom.coordinates;
  const linije = [];
  for (const p of poligoni) {
    const r = p[0].slice(0, -1); // zatvoren prsten: zadnja tačka je ista kao prva
    const n = r.length;
    const more = r.map(naMoru);
    const morskaIvica = (i) => more[i] || more[(i + 1) % n] || naMoru([(r[i][0] + r[(i + 1) % n][0]) / 2, (r[i][1] + r[(i + 1) % n][1]) / 2]);
    const ivice = Array.from({ length: n }, (_, i) => morskaIvica(i));
    // počni od ivice na moru, da se kopnena linija ne prekine na početku prstena
    const start = ivice.indexOf(true);
    if (start < 0) {
      linije.push([...r, r[0]]);
      continue;
    }
    let tekuca = null;
    for (let k = 1; k <= n; k++) {
      const i = (start + k) % n;
      if (ivice[i]) {
        if (tekuca) linije.push(tekuca);
        tekuca = null;
      } else {
        if (!tekuca) tekuca = [r[i]];
        tekuca.push(r[(i + 1) % n]);
      }
    }
    if (tekuca) linije.push(tekuca);
  }
  // komadići kraći od 3 km s morem na oba kraja su morska granica blizu obale (npr. u zaljevu kod Neuma)
  const duzinaKm = (l) => l.slice(1).reduce((s, [x, y], i) => s + Math.hypot((x - l[i][0]) * KOS, y - l[i][1]) * 111, 0);
  return linije
    .filter((l) => duzinaKm(l) >= 3 || (l[0][0] === l.at(-1)[0] && l[0][1] === l.at(-1)[1]))
    .map((l) => pojednostavi(l, TOLERANCIJA))
    .filter((l) => l.length >= 2)
    .map((l) => l.map(([lng, lat]) => [+lat.toFixed(4), +lng.toFixed(4)]));
}

function unutra([x, y], r) {
  let u = false;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [xi, yi] = r[i];
    const [xj, yj] = r[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) u = !u;
  }
  return u;
}

function udaljenostDoRuba([x, y], r) {
  let min = Infinity;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [ax, ay] = r[j];
    const [bx, by] = r[i];
    const dx = bx - ax;
    const dy = by - ay;
    const d2 = dx * dx + dy * dy;
    const u = d2 ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / d2)) : 0;
    min = Math.min(min, Math.hypot(ax + u * dx - x, ay + u * dy - y));
  }
  return min;
}

/**
 * Tačka za naziv: unutar najvećeg prstena, što dalje od ruba (pretraga po mreži). Uz rupe (npr. Grad Zagreb unutar
 * Zagrebačke županije) tačka je izvan njih i daleko i od njihovog ruba; s naKopnu samo na kopnu (ne u moru unutar županije)
 * i daleko od obale, pa naziv primorske županije ne padne na ostrvo.
 */
function tackaNaziva(rings, rupe = [], naKopnuTacka = null) {
  const povrsina = (r) => Math.abs(r.reduce((s, [a, b], i) => { const [c, d] = r[(i + 1) % r.length]; return s + a * d - c * b; }, 0));
  const r = [...rings].sort((a, b) => povrsina(b) - povrsina(a))[0];
  const lat = r.map((p) => p[0]);
  const lng = r.map((p) => p[1]);
  const [minLa, maxLa, minLn, maxLn] = [Math.min(...lat), Math.max(...lat), Math.min(...lng), Math.max(...lng)];
  let best = [r[0], -1];
  const N = 60;
  for (let i = 0; i <= N; i++)
    for (let j = 0; j <= N; j++) {
      const p = [minLa + ((maxLa - minLa) * i) / N, minLn + ((maxLn - minLn) * j) / N];
      if (!unutra(p, r) || rupe.some((h) => unutra(p, h))) continue;
      if (naKopnuTacka && !naKopnuTacka([p[1], p[0]])) continue;
      const obala = naKopnuTacka ? doObaleKm([p[1], p[0]]) / 111 : Infinity;
      const d = Math.min(udaljenostDoRuba(p, r), obala, ...rupe.map((h) => udaljenostDoRuba(p, h)));
      if (d > best[1]) best = [p, d];
    }
  return best[0].map((v) => +v.toFixed(4));
}

/** Kantoni, Brčko distrikt i Republika Srpska: relacija u OpenStreetMapu → naziv na bosanskom. */
const KANTONI = {
  2528155: "Zeničko-dobojski kanton",
  2528143: "Brčko distrikt",
  2528150: "Posavski kanton",
  2528145: "Republika Srpska",
  2528146: "Bosansko-podrinjski kanton Goražde",
  2528149: "Hercegovačko-neretvanski kanton",
  2528152: "Tuzlanski kanton",
  2528154: "Zapadnohercegovački kanton",
  2528153: "Unsko-sanski kanton",
  2528147: "Kanton 10",
  2528148: "Srednjobosanski kanton",
  2528151: "Kanton Sarajevo",
};

/** [iso, naziv, ručna tačka naziva]: kod Hrvatske izračunata tačka pada na Zagreb, pa je naziv pomjeren u Slavoniju. */
const DRZAVE = [
  ["BIH", "Bosna i Hercegovina"],
  ["HRV", "Hrvatska", [45.45, 17.05]],
  ["SRB", "Srbija"],
  ["MNE", "Crna Gora"],
];

const drzave = DRZAVE.map(([iso, naziv, tacka]) => {
  const geom = geometrija(ucitaj(`${iso}-OSM`));
  return { naziv, linije: kopneneLinije(geom), tacka: tacka ?? tackaNaziva(prstenovi(geom)) };
});

const kantoni = Object.entries(KANTONI).map(([id, naziv]) => {
  const geom = geometrija(ucitaj(`kantoni/${id}`));
  return { naziv, linije: kopneneLinije(geom), tacka: tackaNaziva(prstenovi(geom)) };
});

/** Županije Hrvatske i Grad Zagreb: relacija u OpenStreetMapu → naziv (bez naziva za Grad Zagreb, tu je naziv grada). */
const ZUPANIJE = {
  226241: "Zagrebačka županija",
  226223: "Krapinsko-zagorska županija",
  224139: "Sisačko-moslavačka županija",
  226271: "Karlovačka županija",
  226210: "Varaždinska županija",
  226209: "Koprivničko-križevačka županija",
  224165: "Bjelovarsko-bilogorska županija",
  226452: "Primorsko-goranska županija",
  226465: "Ličko-senjska županija",
  222869: "Virovitičko-podravska županija",
  222870: "Požeško-slavonska županija",
  222861: "Brodsko-posavska županija",
  226726: "Zadarska županija",
  222646: "Osječko-baranjska županija",
  226741: "Šibensko-kninska županija",
  222649: "Vukovarsko-srijemska županija",
  226749: "Splitsko-dalmatinska županija",
  226351: "Istarska županija",
  226750: "Dubrovačko-neretvanska županija",
  226224: "Grad Zagreb",
};
/** Unutrašnji prstenovi (rupe) kao [lat, lng], za tačku naziva. */
const rupeOblika = (geom) =>
  (geom.type === "Polygon" ? [geom.coordinates] : geom.coordinates).flatMap((p) => p.slice(1)).map((r) => r.map(([lng, lat]) => [lat, lng]));
const zupanije = Object.entries(ZUPANIJE).map(([id, naziv]) => {
  const geom = geometrija(ucitaj(`zupanije/${id}`));
  const linije = kopneneLinije(geom);
  if (naziv === "Grad Zagreb") return { naziv, linije };
  return { naziv, linije, tacka: tackaNaziva(prstenovi(geom), rupeOblika(geom), naKopnuBrzo) };
});

const izlaz = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..", "lib", "granice.json");
fs.writeFileSync(izlaz, JSON.stringify({ drzave, kantoni, zupanije }));
const tacaka = [...drzave, ...kantoni, ...zupanije].reduce((s, x) => s + x.linije.reduce((a, l) => a + l.length, 0), 0);
console.log(`${izlaz}: ${drzave.length} država, ${kantoni.length} kantona, ${zupanije.length} županija, ${tacaka} tačaka, ${(fs.statSync(izlaz).size / 1024).toFixed(0)} KB`);

// Generiše docs/lokacije-bih.xlsx i lokacije-site.json (za lib/lokacijeData.ts): gradovi i općine BiH, Hrvatske, Srbije i Crne Gore po regijama, plus veća naselja.
const ExcelJS = require("exceljs");
const fs = require("fs");
const OUT = process.argv[2];

const DRZAVA = "Bosna i Hercegovina";
const HR = "Hrvatska";
// Hrvatska: { županija: [[naziv, "grad" | "općina"], ...] }, iz hr.js (en/hr.wikipedia, 128 gradova i 428 općina)
const HRV = require("./hr.json");
// gradske četvrti Grada Zagreba; Novi Zagreb i Trešnjevka su spojeni (istok/zapad, sjever/jug), pa ih je 15
const ZG_CETVRTI = [
  "Brezovica", "Črnomerec", "Donja Dubrava", "Donji grad", "Gornja Dubrava", "Gornji grad – Medveščak", "Maksimir", "Novi Zagreb", "Peščenica – Žitnjak", "Podsljeme", "Podsused – Vrapče", "Sesvete", "Stenjevec", "Trešnjevka", "Trnje",
];
const G = "grad";
const O = "općina";

// FBiH: kantoni po službenom redoslijedu (1–10); [naziv, status, napomena]
const FBIH = [
  ["1", "Unsko-sanski kanton", [["Bihać", G], ["Bosanska Krupa", O], ["Bosanski Petrovac", O], ["Bužim", O], ["Cazin", G], ["Ključ", O], ["Sanski Most", O], ["Velika Kladuša", O]]],
  ["2", "Posavska županija", [["Domaljevac-Šamac", O], ["Odžak", O], ["Orašje", O]]],
  ["3", "Tuzlanski kanton", [["Banovići", O], ["Čelić", O], ["Doboj Istok", O], ["Gračanica", G], ["Gradačac", G], ["Kalesija", O], ["Kladanj", O], ["Lukavac", O], ["Sapna", O], ["Srebrenik", O], ["Teočak", O], ["Tuzla", G], ["Živinice", G]]],
  ["4", "Zeničko-dobojski kanton", [["Breza", O], ["Doboj Jug", O], ["Kakanj", O], ["Maglaj", O], ["Olovo", O], ["Tešanj", O], ["Usora", O], ["Vareš", O], ["Visoko", G], ["Zavidovići", O], ["Zenica", G], ["Žepče", O]]],
  ["5", "Bosansko-podrinjski kanton", [["Foča-Ustikolina", O], ["Goražde", G], ["Pale-Prača", O]]],
  ["6", "Srednjobosanski kanton", [["Bugojno", O], ["Busovača", O], ["Dobretići", O], ["Donji Vakuf", O], ["Fojnica", O], ["Gornji Vakuf-Uskoplje", O], ["Jajce", O], ["Kiseljak", O], ["Kreševo", O], ["Novi Travnik", O], ["Travnik", O], ["Vitez", O]]],
  ["7", "Hercegovačko-neretvanski kanton", [["Čapljina", O], ["Čitluk", O], ["Jablanica", O], ["Konjic", O], ["Mostar", G], ["Neum", O], ["Prozor-Rama", O], ["Ravno", O], ["Stolac", O]]],
  ["8", "Zapadnohercegovačka županija", [["Grude", O], ["Ljubuški", O], ["Posušje", O], ["Široki Brijeg", G]]],
  ["9", "Kanton Sarajevo", [
    ["Centar", O, "dio Grada Sarajeva"], ["Novi Grad", O, "dio Grada Sarajeva"], ["Novo Sarajevo", O, "dio Grada Sarajeva"], ["Stari Grad", O, "dio Grada Sarajeva"],
    ["Hadžići", O], ["Ilidža", O], ["Ilijaš", O], ["Trnovo", O], ["Vogošća", O],
  ]],
  ["10", "Hercegbosanska županija", [["Bosansko Grahovo", O], ["Drvar", O], ["Glamoč", O], ["Kupres", O], ["Livno", G], ["Tomislavgrad", O]]],
];

// RS nema kantone; regije su nezvanične, po regionalnim centrima
const RS = [
  ["Banjalučka regija", [["Banja Luka", G], ["Čelinac", O], ["Gradiška", G], ["Istočni Drvar", O], ["Jezero", O], ["Kneževo", O], ["Kotor Varoš", O], ["Kupres", O, "Kupres (RS)"], ["Laktaši", O], ["Mrkonjić Grad", O], ["Petrovac", O], ["Prnjavor", O], ["Ribnik", O], ["Srbac", O], ["Šipovo", O]]],
  ["Prijedorska regija", [["Kostajnica", O], ["Kozarska Dubica", O], ["Krupa na Uni", O], ["Novi Grad", O], ["Oštra Luka", O], ["Prijedor", G]]],
  ["Dobojska regija", [["Brod", O], ["Derventa", O], ["Doboj", G], ["Donji Žabar", O], ["Modriča", O], ["Pelagićevo", O], ["Petrovo", O], ["Stanari", O], ["Šamac", O], ["Teslić", O], ["Vukosavlje", O]]],
  ["Bijeljinska regija", [["Bijeljina", G], ["Lopare", O], ["Ugljevik", O]]],
  ["Zvornička regija", [["Bratunac", O], ["Milići", O], ["Osmaci", O], ["Srebrenica", O], ["Šekovići", O], ["Vlasenica", O], ["Zvornik", G]]],
  ["Sarajevsko-romanijska regija", [
    ["Istočna Ilidža", O, "dio Grada Istočno Sarajevo"], ["Istočno Novo Sarajevo", O, "dio Grada Istočno Sarajevo"], ["Istočni Stari Grad", O, "dio Grada Istočno Sarajevo"],
    ["Pale", O, "dio Grada Istočno Sarajevo"], ["Sokolac", O, "dio Grada Istočno Sarajevo"], ["Trnovo", O, "Trnovo (RS); dio Grada Istočno Sarajevo"],
    ["Han Pijesak", O], ["Rogatica", O],
  ]],
  ["Fočanska regija", [["Čajniče", O], ["Foča", O], ["Kalinovik", O], ["Novo Goražde", O], ["Rudo", O], ["Višegrad", O]]],
  ["Trebinjska regija", [["Berkovići", O], ["Bileća", O], ["Gacko", O], ["Istočni Mostar", O], ["Ljubinje", O], ["Nevesinje", O], ["Trebinje", G]]],
];

// veća naselja, dijelovi gradova i turistička mjesta: [entitet, kanton/regija, grad/općina, naselje, tip]
const NASELJA = [
  ["FBiH", "Kanton Sarajevo", "Centar", ["Marijin Dvor", "Koševo", "Koševsko Brdo", "Ciglane", "Bjelave", "Mejtaš", "Skenderija", "Ferhadija", "Poljine"]],
  ["FBiH", "Kanton Sarajevo", "Stari Grad", ["Baščaršija", "Bistrik", "Vratnik", "Kovači", "Sedrenik"]],
  ["FBiH", "Kanton Sarajevo", "Novo Sarajevo", ["Grbavica", "Hrasno", "Čengić Vila", "Kovačići", "Pofalići", "Velešići"]],
  ["FBiH", "Kanton Sarajevo", "Novi Grad", ["Alipašino Polje", "Dobrinja", "Otoka", "Švrakino Selo", "Buća Potok", "Saraj Polje", "Rajlovac", "Mojmilo"]],
  ["FBiH", "Kanton Sarajevo", "Ilidža", ["Butmir", "Hrasnica", "Sokolović Kolonija", "Stup", "Otes", "Blažuj", "Rakovica"]],
  ["FBiH", "Kanton Sarajevo", "Vogošća", ["Ugorsko", "Semizovac"]],
  ["FBiH", "Kanton Sarajevo", "Hadžići", ["Pazarić", "Tarčin"]],
  ["FBiH", "Kanton Sarajevo", "Trnovo", [["Bjelašnica", "turističko mjesto"]]],
  ["FBiH", "Kanton Sarajevo", "Ilijaš", ["Podlugovi"]],
  ["FBiH", "Tuzlanski kanton", "Tuzla", ["Slatina", "Stupine", "Sjenjak", "Kreka"]],
  ["FBiH", "Hercegovačko-neretvanski kanton", "Mostar", ["Bijeli Brijeg", "Cim", "Zahum", "Rodoč", "Rondo", ["Blagaj", "turističko mjesto"]]],
  ["FBiH", "Hercegovačko-neretvanski kanton", "Čitluk", [["Međugorje", "turističko mjesto"]]],
  ["FBiH", "Hercegovačko-neretvanski kanton", "Konjic", [["Boračko jezero", "turističko mjesto"]]],
  ["FBiH", "Hercegovačko-neretvanski kanton", "Prozor-Rama", [["Ramsko jezero", "turističko mjesto"]]],
  ["FBiH", "Hercegovačko-neretvanski kanton", "Stolac", [["Počitelj", "turističko mjesto"]]],
  ["FBiH", "Srednjobosanski kanton", "Travnik", [["Vlašić", "turističko mjesto"]]],
  ["FBiH", "Hercegbosanska županija", "Livno", ["Livanjsko polje"]],
  ["FBiH", "Hercegbosanska županija", "Kupres", [["Kupres – skijalište", "turističko mjesto"]]],
  ["FBiH", "Hercegovačko-neretvanski kanton", "Neum", [["Klek", "turističko mjesto"], "Moluni"]],
  ["RS", "Banjalučka regija", "Banja Luka", ["Centar", "Borik", "Starčevica", "Lauš", "Obilićevo", "Lazarevo", "Paprikovac"]],
  ["RS", "Sarajevsko-romanijska regija", "Pale", [["Jahorina", "turističko mjesto"]]],
  ["RS", "Sarajevsko-romanijska regija", "Istočno Novo Sarajevo", ["Lukavica"]],
  ["RS", "Fočanska regija", "Višegrad", [["Andrićgrad", "turističko mjesto"]]],
  ["RS", "Banjalučka regija", "Laktaši", [["Slatina (banja)", "turističko mjesto"]]],
  ["RS", "Dobojska regija", "Teslić", [["Banja Vrućica", "turističko mjesto"]]],
];

const rows = [];
for (const [, kanton, list] of [...FBIH].sort((a, b) => a[1].localeCompare(b[1], "bs")))
  for (const [naziv] of [...list].sort((a, b) => a[0].localeCompare(b[0], "bs")))
    rows.push([DRZAVA, "Federacija BiH", kanton, naziv]);
for (const [regija, list] of RS)
  for (const [naziv] of [...list].sort((a, b) => a[0].localeCompare(b[0], "bs")))
    rows.push([DRZAVA, "Republika Srpska", regija, naziv]);
rows.push([DRZAVA, "Brčko distrikt BiH", "Brčko distrikt", "Brčko"]);
// Hrvatska nema entitete: županije abecedno, gradovi i općine unutar županije abecedno
// županije abecedno, a Grad Zagreb (kao županija nazvan samo "Zagreb") na kraju
const ZAGREB = "Grad Zagreb";
const zupNaziv = (z) => (z === ZAGREB ? "Zagreb" : z);
for (const z of Object.keys(HRV).sort((a, b) => (a === ZAGREB) - (b === ZAGREB) || a.localeCompare(b, "hr")))
  for (const [naziv] of [...HRV[z]].sort((a, b) => a[0].localeCompare(b[0], "hr"))) {
    rows.push([HR, "", zupNaziv(z), naziv]);
    // Grad Zagreb: odmah ispod grada njegove gradske četvrti, abecedno
    if (naziv === "Zagreb") for (const c of [...ZG_CETVRTI].sort((a, b) => a.localeCompare(b, "hr"))) rows.push([HR, "", zupNaziv(z), c]);
  }

// Crna Gora: 25 opština u tri statistička regiona; regioni abecedno, opštine unutar regiona abecedno
const ME = "Crna Gora";
const ME_REGIONI = [
  ["Primorski region", ["Bar", "Budva", "Herceg Novi", "Kotor", "Tivat", "Ulcinj"]],
  ["Sjeverni region", ["Andrijevica", "Berane", "Bijelo Polje", "Gusinje", "Kolašin", "Mojkovac", "Petnjica", "Plav", "Plužine", "Pljevlja", "Rožaje", "Šavnik", "Žabljak"]],
  ["Središnji region", ["Cetinje", "Danilovgrad", "Nikšić", "Podgorica", "Tuzi", "Zeta"]],
];
for (const [reg, list] of [...ME_REGIONI].sort((a, b) => a[0].localeCompare(b[0], "sr")))
  for (const naziv of [...list].sort((a, b) => a.localeCompare(b, "sr"))) rows.push([ME, "", reg, naziv]);
// veća mjesta u Crnoj Gori: [region, opština, [naziv | [naziv, vrsta]]]
const T = "turističko mjesto";
const ME_MJESTA = [
  ["Primorski region", "Bar", [["Sutomore", T], ["Šušanj", T], ["Dobra Voda", T], ["Virpazar", T]]],
  ["Primorski region", "Budva", [["Bečići", T], ["Rafailovići", T], ["Pržno", T], ["Sveti Stefan", T], ["Petrovac na Moru", T]]],
  ["Primorski region", "Herceg Novi", [["Igalo", T], "Meljine", "Zelenika", ["Kumbor", T], ["Đenović", T], ["Baošići", T], "Bijela"]],
  ["Primorski region", "Kotor", ["Dobrota", ["Prčanj", T], ["Perast", T], "Risan", "Stoliv", "Stari grad"]],
  ["Primorski region", "Tivat", ["Donja Lastva", "Radovići", "Krašići"]],
  ["Primorski region", "Ulcinj", ["Štoj", ["Ada Bojana", T]]],
  ["Sjeverni region", "Kolašin", [["Bjelasica", T]]],
  ["Sjeverni region", "Žabljak", [["Durmitor", T]]],
  ["Središnji region", "Podgorica", ["Centar", "Zabjelo", "Konik", "Stari Aerodrom", "Tološi", "Preko Morače", "Pobrežje", "Masline", "Blok 5", "Blok 9", "Gorica", "Momišići", "Stara Varoš", "Drač", "Kruševac", "Ljubović", "Vrela Ribnička", "Zagorič", "City kvart", "Donja Gorica", "Ćemovsko polje"]],
  ["Središnji region", "Zeta", ["Golubovci", "Mataguži", "Botun", "Cijevna"]],
  ["Središnji region", "Tuzi", ["Dinoša"]],
  ["Središnji region", "Danilovgrad", ["Spuž"]],
  ["Središnji region", "Nikšić", ["Rastoci", "Nikšićko polje"]],
  ["Sjeverni region", "Bijelo Polje", ["Nikoljac"]],
  ["Primorski region", "Kotor", ["Škaljari"]],
];

// veća mjesta u Hrvatskoj: [županija (kako stoji u tabeli), grad / općina ili četvrt, [naziv | [naziv, vrsta]]]
const HR_MJESTA = [
  ["Zagreb", "Trešnjevka", ["Knežija", "Srednjaci", "Rudeš", "Ljubljanica"]],
  ["Zagreb", "Novi Zagreb", ["Siget", "Utrina", "Travno", "Lučko"]],
  ["Zagreb", "Donji grad", ["Cvjetni trg", "Ribnjak", "Martićeva", "Ilica"]],
  ["Zagreb", "Gornji grad – Medveščak", ["Dolac", "Kaptol", "Tkalčićeva", "Tuškanac", "Šalata", "Medveščak", "Pantovčak"]],
  ["Zagreb", "Maksimir", ["Remete"]],
  ["Zagreb", "Sesvete", ["Jelkovec", "Dumovec", "Sesvetski Kraljevec"]],
  ["Zagreb", "Podsljeme", ["Gračani", ["Sljeme", "turističko mjesto"]]],
  ["Zagrebačka županija", "Zaprešić", ["Lužnica"]],
  ["Zagrebačka županija", "Samobor", ["Bregana"]],
  ["Primorsko-goranska županija", "Čavle", [["Platak", "turističko mjesto"]]],
  ["Primorsko-goranska županija", "Rijeka", ["Trsat"]],
  ["Splitsko-dalmatinska županija", "Split", ["Varoš", "Bačvice", "Žrnovnica"]],
  ["Splitsko-dalmatinska županija", "Baška Voda", [["Promajna", "turističko mjesto"], ["Krvavica", "turističko mjesto"]]],
  ["Osječko-baranjska županija", "Osijek", ["Tvrđa"]],
];

// Srbija (bez Kosova i Metohije): statistički region -> okrug -> grad / opština; iz sr.js (en.wikipedia),
// 27 gradova i 117 opština u 24 okruga, plus Beograd sa 17 gradskih opština
const SR = "Srbija";
const SRB = require("./sr.json");
const SR_REGION = {
  "Vojvodina": ["Južnobački okrug", "Južnobanatski okrug", "Severnobački okrug", "Severnobanatski okrug", "Srednjobanatski okrug", "Sremski okrug", "Zapadnobački okrug"],
  "Šumadija i Zapadna Srbija": ["Kolubarski okrug", "Mačvanski okrug", "Moravički okrug", "Pomoravski okrug", "Rasinski okrug", "Raški okrug", "Šumadijski okrug", "Zlatiborski okrug"],
  "Južna i Istočna Srbija": ["Borski okrug", "Braničevski okrug", "Jablanički okrug", "Nišavski okrug", "Pčinjski okrug", "Pirotski okrug", "Podunavski okrug", "Toplički okrug", "Zaječarski okrug"],
};
const srSort = (a, b) => a.localeCompare(b, "sr");
// regioni i okruzi abecedno, gradovi i opštine u okrugu abecedno; Beograd (kao Zagreb) na kraju
// bez okruga: kao kod Hrvatske i Crne Gore, region je u koloni C, a gradovi i opštine regiona abecedno
for (const reg of Object.keys(SR_REGION).sort(srSort))
  for (const naziv of SR_REGION[reg].flatMap((ok) => SRB.okruzi[ok].map((x) => x[0])).sort(srSort)) rows.push([SR, "", reg, naziv]);
rows.push([SR, "", "Beograd", "Beograd"]);
for (const o of [...SRB.beograd].sort(srSort)) rows.push([SR, "", "Beograd", o]);
// veća mjesta u Srbiji: [region, okrug, grad / opština, [naziv | [naziv, vrsta]]]
const SR_MJESTA = [
  ["Južna i Istočna Srbija", "Nišavski okrug", "Niš", ["Medijana", "Palilula", "Pantelej", "Crveni Krst", ["Niška Banja", T]]],
  ["Južna i Istočna Srbija", "Pčinjski okrug", "Vranje", [["Vranjska Banja", T]]],
  ["Južna i Istočna Srbija", "Braničevski okrug", "Požarevac", ["Kostolac"]],
  ["Šumadija i Zapadna Srbija", "Zlatiborski okrug", "Užice", ["Sevojno"]],
  ["Šumadija i Zapadna Srbija", "Zlatiborski okrug", "Čajetina", [["Zlatibor", T]]],
  ["Šumadija i Zapadna Srbija", "Zlatiborski okrug", "Bajina Bašta", [["Tara", T]]],
  ["Šumadija i Zapadna Srbija", "Raški okrug", "Raška", [["Kopaonik", T]]],
  ["Vojvodina", "Južnobački okrug", "Novi Sad", ["Petrovaradin", "Sremska Kamenica", "Liman", "Detelinara", "Grbavica", "Novo Naselje"]],
  ["Vojvodina", "Severnobački okrug", "Subotica", [["Palić", T]]],
  ["Beograd", "Beograd", "Vračar", ["Neimar", "Krunski venac", "Čubura", "Kalenić", "Slavija"]],
  ["Beograd", "Beograd", "Stari Grad", ["Terazije", "Dorćol", "Kosančićev venac", "Zeleni venac", "Skadarlija", "Knez Mihailova"]],
  ["Beograd", "Beograd", "Savski Venac", ["Senjak", "Topčider"]],
  ["Beograd", "Beograd", "Čukarica", ["Košutnjak"]],
  ["Beograd", "Beograd", "Novi Beograd", ["Blok 45", "Blok 70", "Bežanijska kosa", "Ledine"]],
  ["Beograd", "Beograd", "Zemun", ["Zemun polje", "Galenika", "Altina", "Batajnica"]],
  ["Beograd", "Beograd", "Zvezdara", ["Mirijevo", "Crveni krst"]],
  ["Beograd", "Beograd", "Voždovac", ["Ripanj"]],
  ["Beograd", "Beograd", "Obrenovac", ["Zabrežje"]],
  ["Šumadija i Zapadna Srbija", "Zlatiborski okrug", "Čajetina", [["Palisad", T]]],
];

const FONT = { name: "Arial", size: 10 };
const HEAD = { name: "Arial", size: 10, bold: true, color: { argb: "FFFFFFFF" } };
const NAVY = "FF003366";
const BAND = { FBiH: "FFEAF4FB", RS: "FFFDF9EF", BD: "FFF1F1F1", HR: "FFFDEFF0", ME: "FFEEF7EE", SR: "FFF4F0FA" };

const wb = new ExcelJS.Workbook();
wb.creator = "Kvadrator";
wb.calcProperties.fullCalcOnLoad = true;

function header(ws, cols) {
  ws.columns = cols.map(([h, w]) => ({ header: h, width: w }));
  const r = ws.getRow(1);
  r.font = HEAD;
  r.height = 20;
  r.eachCell((c) => {
    c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: NAVY } };
    c.alignment = { vertical: "middle" };
  });
  ws.views = [{ state: "frozen", ySplit: 1 }];
  ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: cols.length } };
}
function band(row, entitet, drzava = DRZAVA) {
  const k = drzava === HR ? "HR" : drzava === ME ? "ME" : drzava === SR ? "SR" : entitet.startsWith("Federacija") || entitet === "FBiH" ? "FBiH" : entitet.startsWith("Republika") || entitet === "RS" ? "RS" : "BD";
  row.eachCell({ includeEmpty: true }, (c) => {
    c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: BAND[k] } };
    c.font = FONT;
    c.border = { bottom: { style: "hair", color: { argb: "FFD0D7DE" } } };
  });
}

// 1. gradovi i općine
const ws = wb.addWorksheet("Gradovi i općine");
header(ws, [["Država", 22], ["Entitet / distrikt", 22], ["Kanton / regija / županija", 38], ["Grad / općina", 26]]);
rows.forEach((r) => band(ws.addRow(r), r[1], r[0]));

// 2. veća naselja
const wn = wb.addWorksheet("Veća naselja");
header(wn, [["Država", 22], ["Entitet / distrikt", 22], ["Kanton / regija / županija", 38], ["Grad / općina", 26], ["Naselje / dio grada", 28], ["Vrsta", 20]]);
for (const [e, kr, opc, list] of NASELJA)
  for (const n of list) {
    const [naziv, vrsta] = Array.isArray(n) ? n : [n, "naselje / dio grada"];
    const ent = e === "FBiH" ? "Federacija BiH" : "Republika Srpska";
    band(wn.addRow([DRZAVA, ent, kr, opc, naziv, vrsta]), ent);
  }
for (const [reg, opc, list] of ME_MJESTA)
  for (const n of list) {
    const [naziv, vrsta] = Array.isArray(n) ? n : [n, "naselje / dio grada"];
    band(wn.addRow([ME, "", reg, opc, naziv, vrsta]), "", ME);
  }
for (const [zup, opc, list] of HR_MJESTA)
  for (const n of list) {
    const [naziv, vrsta] = Array.isArray(n) ? n : [n, "naselje / dio grada"];
    band(wn.addRow([HR, "", zup, opc, naziv, vrsta]), "", HR);
  }
for (const [reg, ok, opc, list] of SR_MJESTA)
  for (const n of list) {
    const [naziv, vrsta] = Array.isArray(n) ? n : [n, "naselje / dio grada"];
    band(wn.addRow([SR, "", reg, opc, naziv, vrsta]), "", SR);
  }

// 3. sažetak: broj jedinica po kantonu / regiji (formule)
const wsum = wb.addWorksheet("Sažetak");
header(wsum, [["Država", 22], ["Entitet / distrikt", 22], ["Kanton / regija / županija", 38], ["Gradova i općina", 16]]);
const groups = [...new Map(rows.map((r) => [r[0] + "|" + r[2], r])).values()];
groups.forEach(([drz, ent, kr], i) => {
  const n = i + 2;
  band(wsum.addRow([drz, ent, kr, { formula: `COUNTIFS('Gradovi i općine'!$A:$A,$A${n},'Gradovi i općine'!$C:$C,$C${n})` }]), ent, drz);
});
const last = groups.length + 1;
for (const d of [DRZAVA, HR, ME, SR])
  wsum.addRow([`Ukupno ${d}`, "", "", { formula: `SUMIF($A$2:$A${last},"${d}",$D$2:$D${last})` }]).font = { ...FONT, bold: true };
wsum.addRow([]);
const notes = [
  "Napomene:",
  "• FBiH: kantoni su poredani abecedno, a gradovi i općine unutar kantona također abecedno.",
  "• RS nema kantone; regije su nezvanične, grupisane po regionalnim centrima, radi lakšeg filtriranja na sajtu.",
  "• Kupres i Trnovo postoje u oba entiteta, pa se pojavljuju i u FBiH i u RS.",
  "• Hrvatska: 21 županija, 128 gradova i 428 općina; županije su poredane abecedno, a Grad Zagreb je pod nazivom „Zagreb“ na kraju liste; jedinice unutar županija su abecedno. Izvor: hr.wikipedia.org i en.wikipedia.org (popisi gradova i općina).",
  "• Zagreb: uz sam grad navedeno je i 15 gradskih četvrti (Novi Zagreb i Trešnjevka bez podjele na istok/zapad i sjever/jug) kao mjesta za lokaciju nekretnine, pa je u zbiru Hrvatske 15 redova više od broja gradova i općina.",
  "• Crna Gora: 25 opština (uključujući Glavni grad Podgoricu i Prijestonicu Cetinje) u tri statistička regiona (Primorski, Sjeverni, Središnji); regioni i opštine abecedno.",
  "• Srbija (bez Kosova i Metohije): 27 gradova i 117 opština u tri statistička regiona (bez podjele na okruge) i Beograd; Beograd je na kraju liste, uz 17 gradskih opština kao mjesta za lokaciju. Regioni i opštine abecedno. Izvor: en.wikipedia.org (Municipalities and cities of Serbia).",
  "• List „Veća naselja“ je početni izbor dijelova gradova i turističkih mjesta; dopunjava se po potrebi.",
];
for (const t of notes) wsum.addRow([t]).font = { ...FONT, bold: t === "Napomene:" };

// podaci za sajt (lib/lokacijeData.ts): jedinice po državi i regiji, naselja -> grad / općina
const naseljaSite = [];
for (const [e, kr, opc, list] of NASELJA) for (const n of list) naseljaSite.push([DRZAVA, kr, opc, Array.isArray(n) ? n[0] : n]);
for (const [zup, opc, list] of HR_MJESTA) for (const n of list) naseljaSite.push([HR, zup, opc, Array.isArray(n) ? n[0] : n]);
for (const [reg, opc, list] of ME_MJESTA) for (const n of list) naseljaSite.push([ME, reg, opc, Array.isArray(n) ? n[0] : n]);
for (const [reg, , opc, list] of SR_MJESTA) for (const n of list) naseljaSite.push([SR, reg, opc, Array.isArray(n) ? n[0] : n]);
fs.writeFileSync(require("path").join(__dirname, "lokacije-site.json"), JSON.stringify({ rows, naselja: naseljaSite }));
wb.xlsx.writeFile(OUT).then(() => console.log("OK", rows.length, "jedinica,", wn.rowCount - 1, "naselja"));

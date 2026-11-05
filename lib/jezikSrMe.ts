// Ručno održavani rječnici (BS_HR se generiše iz docs/generator/jezik.py i ne uređuje se ručno).
// Ključ je bosanski oblik riječi kako se pojavljuje na sajtu; zamjena čuva veliko početno slovo izvornog teksta.

/** Zamjene malim početnim slovom (veliko slovo dodaje `tr` samo ako ga ima izvorni tekst). */
const malo = (pairs: [string, string][]): [string, string][] => pairs.map(([a, b]) => [a, b[0].toLowerCase() + b.slice(1)]);

/** Bosanski -> srpski (ekavica, latinica), za posjetioce iz Srbije. Fraze prije pojedinačnih riječi. */
export const BS_SR: [string, string][] = malo([
  ["svake sedmice", "svake nedelje"], ["ovu sedmicu", "ovu nedelju"], ["Uredski prostor", "Kancelarijski prostor"],
  // Srbija nema more: pogodnosti i filteri govore o jezeru (kao i demo oglasi u lib/trzista.ts)
  ["uz more", "uz jezero"], ["pogled na more", "pogled na jezero"], ["prvi red do mora", "prvi red do jezera"],
  ["sedmično", "nedeljno"], ["sedmica", "nedelja"], ["sedmice", "nedelje"], ["sedmici", "nedelji"], ["sedmicu", "nedelju"],
  ["tjedan", "nedelja"], ["tjedna", "nedelje"], ["tjednu", "nedelji"], ["tjedno", "nedeljno"],
  ["Spašeno", "Sačuvano"], ["spašeno", "sačuvano"], ["Uredski", "Kancelarijski"], ["uredski", "kancelarijski"],
  ["općina", "opština"], ["općine", "opštine"], ["općini", "opštini"], ["Objekt", "Objekat"], ["objekt", "objekat"],
  ["historija", "istorija"], ["historije", "istorije"], ["povijest", "istorija"], ["povijesti", "istorije"],
  ["uvjeti", "uslovi"], ["uvjet", "uslov"], ["uvjeta", "uslova"], ["tijekom", "tokom"], ["protuvrijednost", "protivvrednost"],
  ["mj.", "mes."], ["mjesec", "mesec"], ["mjeseca", "meseca"], ["mjeseci", "meseci"], ["mjesečno", "mesečno"], ["mjesečne", "mesečne"], ["mjesečni", "mesečni"],
  ["mjesto", "mesto"], ["mjesta", "mesta"], ["mjestu", "mestu"], ["mjestom", "mestom"], ["umjesto", "umesto"],
  ["cijena", "cena"], ["cijene", "cene"], ["cijenu", "cenu"], ["cijeni", "ceni"], ["cijenom", "cenom"], ["cijenama", "cenama"],
  ["cijela", "cela"], ["cijele", "cele"], ["cijelu", "celu"], ["cijeli", "celi"], ["cijelog", "celog"], ["cijeloj", "celoj"], ["cjelina", "celina"],
  ["prije", "pre"], ["poslije", "posle"], ["gdje", "gde"], ["ovdje", "ovde"], ["drugdje", "drugde"], ["uvijek", "uvek"], ["vrijeme", "vreme"],
  ["dvije", "dve"], ["lijevo", "levo"], ["lijevi", "levi"],
  ["bijela", "bela"], ["bijele", "bele"], ["bijeli", "beli"], ["bijelom", "belom"], ["bijeloj", "beloj"], ["bijelim", "belim"],
  ["svijetao", "svetao"], ["svijetlo", "svetlo"], ["svijetla", "svetla"], ["svijetli", "svetli"], ["svijetloplava", "svetloplava"], ["svijetloplavoj", "svetloplavoj"],
  ["rasvjeta", "rasveta"], ["rasvjetom", "rasvetom"], ["sjenka", "senka"],
  ["promjena", "promena"], ["promjene", "promene"], ["promjeni", "promeni"], ["zamjena", "zamena"], ["mijenja", "menja"], ["mijenjate", "menjate"],
  ["namjena", "namena"], ["namjene", "namene"], ["Višenamjenski", "Višenamenski"], ["Namijenjeno", "Namenjeno"],
  ["namješten", "namešten"],
  ["namještena", "nameštena"], ["namješteno", "namešteno"], ["Namještenost", "Nameštenost"], ["Nenamješteno", "Nenamešteno"],
  ["namještaj", "nameštaj"], ["namještajem", "nameštajem"], ["smještaj", "smeštaj"], ["smještajnih", "smeštajnih"], ["mješovito", "mešovito"],
  ["primjer", "primer"], ["primjera", "primera"], ["primjeri", "primeri"], ["primjeru", "primeru"], ["primjenjivo", "primenjivo"],
  ["savjeti", "saveti"], ["zvjezdice", "zvezdice"], ["rješenje", "rešenje"], ["rješenjem", "rešenjem"], ["rječnik", "rečnik"],
  ["posjedovni", "posedovni"], ["pješačkoj", "pešačkoj"], ["pješice", "pešice"],
  ["ljeto", "leto"], ["ljetna", "letnja"], ["ljetnom", "letnjem"],
  ["sljedeća", "sledeća"], ["sljedeći", "sledeći"], ["sljedeće", "sledeće"], ["redoslijed", "redosled"],
  ["prosječni", "prosečni"], ["prosječna", "prosečna"], ["procjena", "procena"],
  ["provjeriti", "proveriti"], ["provjeren", "proveren"], ["provjera", "provera"], ["ovjere", "overe"],
  ["prijevoz", "prevoz"], ["prijevoza", "prevoza"], ["prijevozu", "prevozu"], ["prijelom", "prelom"], ["prijedlog", "predlog"],
  ["posljednji", "poslednji"], ["posljednje", "poslednje"], ["posljednjem", "poslednjem"],
  ["djelomično", "delimično"], ["cjelokupno", "celokupno"], ["djelatnost", "delatnost"], ["dio", "deo"], ["dijela", "dela"], ["dijelu", "delu"], ["dijelova", "delova"],
  ["dijele", "dele"], ["dijeli", "deli"], ["Podijeli", "Podeli"],
  ["umjereno", "umereno"], ["ponedjeljak", "ponedeljak"], ["susjedna", "susedna"], ["stijena", "stena"], ["stijene", "stene"], ["stijenom", "stenom"],
  ["smije", "sme"], ["smijete", "smete"], ["posjetioci", "posetioci"], ["posjetioca", "posetioca"], ["posjetioce", "posetioce"], ["Posjete", "Posete"],
  ["pomjerite", "pomerite"], ["pomjeraju", "pomeraju"], ["pomjera", "pomera"], ["Pomjeranje", "Pomeranje"],
  ["obezbjeđenje", "obezbeđenje"], ["izmjerite", "izmerite"], ["izmiješane", "izmešane"], ["vidjeti", "videti"], ["živjeti", "živeti"],
  ["Omjer", "Odnos"], ["Rijetka", "Retka"], ["zalijevanjem", "zalivanjem"], ["Jučer", "Juče"], ["Četverosoban", "Četvorosoban"],
  ["grijanje", "grejanje"], ["grijanja", "grejanja"], ["grijanjem", "grejanjem"], ["grijanim", "grejanim"], ["grijani", "grejani"],
]);

/** Bosanski -> crnogorski (ijekavica), za posjetioce iz Crne Gore: samo riječi koje se razlikuju. */
export const BS_ME: [string, string][] = malo([
  ["svake sedmice", "svake nedjelje"], ["ovu sedmicu", "ovu nedjelju"], ["Uredski prostor", "Kancelarijski prostor"],
  ["sedmično", "nedjeljno"], ["sedmica", "nedjelja"], ["sedmice", "nedjelje"], ["sedmici", "nedjelji"], ["sedmicu", "nedjelju"],
  ["tjedan", "nedjelja"], ["tjedna", "nedjelje"], ["tjednu", "nedjelji"], ["tjedno", "nedjeljno"],
  ["Spašeno", "Sačuvano"], ["spašeno", "sačuvano"], ["Uredski", "Kancelarijski"], ["uredski", "kancelarijski"],
  ["općina", "opština"], ["općine", "opštine"], ["općini", "opštini"], ["Objekt", "Objekat"], ["objekt", "objekat"],
  ["historija", "istorija"], ["historije", "istorije"], ["povijest", "istorija"], ["povijesti", "istorije"],
  ["uvjeti", "uslovi"], ["uvjet", "uslov"], ["uvjeta", "uslova"], ["tijekom", "tokom"], ["protuvrijednost", "protivvrijednost"],
  ["Jučer", "Juče"],
]);

/** Dopune hrvatskog rječnika za riječi iz novijih dijelova sajta. */
export const BS_HR_DOPUNA: [string, string][] = [["Spašeno", "Spremljeno"], ["spašeno", "spremljeno"]];

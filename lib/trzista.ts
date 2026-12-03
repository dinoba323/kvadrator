import type { Zemlja } from "./i18n";

/**
 * Demo oglasi po državama. Svi primjeri oglasa su iz BiH; dok ne stignu pravi oglasi iz Hrvatske, Srbije i
 * Crne Gore, primjeri se za ta tržišta "premještaju": mjesta, kvartovi, rijeke i znamenitosti iz BiH
 * zamijene se odgovarajućim mjestima u toj državi (gradski kvart -> gradski kvart, planina -> planina, more -> more).
 * Pravi oglasi neće prolaziti kroz ovu tabelu, nego će se filtrirati po državi.
 *
 * Kolone: [BiH, Hrvatska, Srbija, Crna Gora]; padežni oblici su zasebni redovi.
 * Zamjena je osjetljiva na velika slova ("Stari Grad" u Sarajevu i "Stari grad" u Mostaru su različita mjesta).
 */
const MJESTA: [string, string, string, string][] = [
  // država i rijeke
  ["Bosna i Hercegovina", "Hrvatska", "Srbija", "Crna Gora"],
  ["Bosnu i Hercegovinu", "Hrvatsku", "Srbiju", "Crnu Goru"],
  ["Vrelo Bosne", "Maksimir", "Ada Ciganlija", "Gorica"],
  ["Zmaja od Bosne", "Vukovarska", "Bulevar kralja Aleksandra", "Bulevar Svetog Petra Cetinjskog"],
  ["Bosne", "Save", "Dunava", "Morače"],
  ["Bosnu", "Savu", "Dunav", "Moraču"],
  ["Miljacka", "Sava", "Sava", "Morača"],
  ["Miljacku", "Savu", "Savu", "Moraču"],
  ["Neretva", "more", "Dunav", "zaliv"],
  ["Neretvu", "more", "Dunav", "zaliv"],
  ["Neretvom", "morem", "Dunavom", "zalivom"],
  // Sarajevo i okolina
  ["Kanton Sarajevo", "Grad Zagreb", "Grad Beograd", "Glavni grad Podgorica"],
  ["Sarajevo", "Zagreb", "Beograd", "Podgorica"],
  ["Sarajeva", "Zagreba", "Beograda", "Podgorice"],
  ["Sarajevu", "Zagrebu", "Beogradu", "Podgorici"],
  ["Novo Sarajevo", "Trešnjevka", "Vračar", "Preko Morače"],
  ["Novi Grad", "Novi Zagreb", "Novi Beograd", "Tološi"],
  ["Stari Grad", "Gornji grad – Medveščak", "Savski venac", "Stara Varoš"],
  ["Starom Gradu", "Gornjem gradu", "Savskom vencu", "Staroj Varoši"],
  ["Centar", "Donji grad", "Stari grad", "Centar"],
  ["Marijin Dvor", "Cvjetni trg", "Terazije", "Blok 5"],
  ["Marijin Dvoru", "Cvjetnom trgu", "Terazijama", "Bloku 5"],
  ["Koševsko brdo", "Šalata", "Senjak", "Gorica"],
  ["Koševskom brdu", "Šalati", "Senjaku", "Gorici"],
  ["Koševo", "Ribnjak", "Dorćol", "Zabjelo"],
  ["Bjelave", "Tuškanac", "Kosančićev venac", "Momišići"],
  ["Bjelavama", "Tuškancu", "Kosančićevom vencu", "Momišićima"],
  ["Ciglane", "Medveščak", "Zeleni venac", "Masline"],
  ["Skenderija", "Martićeva", "Slavija", "Pobrežje"],
  ["Ferhadija", "Ilica", "Knez Mihailova", "Njegoševa"],
  ["Baščaršija", "Dolac", "Skadarlija", "Stara Varoš"],
  ["Bistrik", "Pantovčak", "Topčider", "Drač"],
  ["Kovači", "Tkalčićeva", "Kalenić", "Kruševac"],
  ["Sedrenik", "Remete", "Košutnjak", "Ljubović"],
  ["Hrasno", "Knežija", "Neimar", "Stari Aerodrom"],
  ["Grbavica", "Srednjaci", "Krunski venac", "Blok 9"],
  ["Grbavici", "Srednjacima", "Krunskom vencu", "Bloku 9"],
  ["Čengić Vila", "Rudeš", "Čubura", "Konik"],
  ["Velešići", "Ljubljanica", "Crveni krst", "Vrela Ribnička"],
  ["Otoka", "Siget", "Blok 45", "Zagorič"],
  ["Mojmilo", "Utrina", "Bežanijska kosa", "City kvart"],
  ["Dobrinja", "Travno", "Blok 70", "Donja Gorica"],
  ["Rajlovac", "Lučko", "Ledine", "Cijevna"],
  ["Ilidža", "Sesvete", "Zemun", "Zeta"],
  ["Ilidže", "Sesveta", "Zemuna", "Zete"],
  ["Ilidži", "Sesvetama", "Zemunu", "Zeti"],
  ["Butmirska cesta", "Sesvetska cesta", "Batajnički drum", "Cetinjski put"],
  ["Butmir", "Sesvetski Kraljevec", "Zemun polje", "Golubovci"],
  ["Stup", "Jelkovec", "Galenika", "Mataguži"],
  ["Stupu", "Jelkovcu", "Galenici", "Matagužima"],
  ["Rakovica", "Dumovec", "Altina", "Botun"],
  ["Vogošća", "Zaprešić", "Zvezdara", "Tuzi"],
  ["Vogošće", "Zaprešića", "Zvezdare", "Tuzi"],
  ["Ugorsko", "Lužnica", "Mirijevo", "Dinoša"],
  ["Hadžići", "Samobor", "Obrenovac", "Danilovgrad"],
  ["Pazarić", "Bregana", "Zabrežje", "Spuž"],
  ["Poljine", "Gračani", "Ripanj", "Ćemovsko polje"],
  ["Vijećnica", "Katedrala", "Skupština", "Sahat-kula"],
  ["Vijećnice", "Katedrale", "Skupštine", "Sahat-kule"],
  ["Vijećnicu", "Katedralu", "Skupštinu", "Sahat-kulu"],
  ["Trebević", "Medvednicu", "Avalu", "Goricu"],
  // planine
  ["Pale", "Čavle", "Čajetina", "Kolašin"],
  ["Jahorina", "Platak", "Zlatibor", "Bjelasica"],
  ["Jahorine", "Platka", "Zlatibora", "Bjelasice"],
  ["Jahorini", "Platku", "Zlatiboru", "Bjelasici"],
  ["Poljice", "Snježnik", "Palisad", "Jezerine"],
  ["Bjelašnica", "Sljeme", "Kopaonik", "Durmitor"],
  ["Trnovo", "Podsljeme", "Raška", "Žabljak"],
  ["Vlašić", "Bjelolasica", "Divčibare", "Sinjajevina"],
  ["Vlašiću", "Bjelolasici", "Divčibarama", "Sinjajevini"],
  ["Kupres", "Gospić", "Sjenica", "Andrijevica"],
  // more (Srbija: jezera i Dunav)
  ["Neum", "Baška Voda", "Veliko Gradište", "Budva"],
  ["Neuma", "Baške Vode", "Velikog Gradišta", "Budve"],
  ["Neumu", "Baškoj Vodi", "Velikom Gradištu", "Budvi"],
  ["Moluni", "Promajna", "Srebrno jezero", "Bečići"],
  ["Klek", "Krvavica", "Golubac", "Rafailovići"],
  ["more", "more", "jezero", "more"],
  ["mora", "mora", "jezera", "mora"],
  ["moru", "moru", "jezeru", "moru"],
  ["morem", "morem", "jezerom", "morem"],
  // Hercegovina
  ["Mostar", "Split", "Novi Sad", "Kotor"],
  ["Mostara", "Splita", "Novog Sada", "Kotora"],
  ["Mostaru", "Splitu", "Novom Sadu", "Kotoru"],
  ["Stari grad", "Varoš", "Petrovaradin", "Stari grad"],
  ["Stari most", "Riva", "Petrovaradinska tvrđava", "Kotorske zidine"],
  ["Rondo", "Bačvice", "Liman", "Škaljari"],
  ["Rondou", "Bačvicama", "Limanu", "Škaljarima"],
  ["Blagaj", "Žrnovnica", "Sremski Karlovci", "Perast"],
  ["Počitelj", "Okrug", "Irig", "Donja Lastva"],
  ["Čapljina", "Trogir", "Sremska Mitrovica", "Tivat"],
  ["Trebinje", "Dubrovnik", "Vršac", "Herceg Novi"],
  ["Livanjsko polje", "Sinjsko polje", "Somborski salaši", "Nikšićko polje"],
  ["Livno", "Sinj", "Sombor", "Plužine"],
  // ostali gradovi
  ["Banja Luka", "Rijeka", "Niš", "Nikšić"],
  ["Banja Luke", "Rijeke", "Niša", "Nikšića"],
  ["Banjoj Luci", "Rijeci", "Nišu", "Nikšiću"],
  ["Borik", "Trsat", "Pantelej", "Rastoci"],
  ["Tuzla", "Osijek", "Subotica", "Bijelo Polje"],
  ["Tuzli", "Osijeku", "Subotici", "Bijelom Polju"],
  ["Kula", "Tvrđa", "Palić", "Nikoljac"],
  ["Zenica", "Sisak", "Kragujevac", "Pljevlja"],
  ["Konjic", "Karlovac", "Kraljevo", "Plav"],
  ["Tešanj", "Varaždin", "Čačak", "Rožaje"],
  ["Travnik", "Bjelovar", "Kruševac", "Mojkovac"],
  ["Visoko", "Velika Gorica", "Smederevo", "Cetinje"],
  ["Visoka", "Velike Gorice", "Smedereva", "Cetinja"],
  ["Kiseljak", "Jastrebarsko", "Valjevo", "Berane"],
];

const KOLONA: Record<Exclude<Zemlja, "ba">, 1 | 2 | 3> = { hr: 1, rs: 2, me: 3 };
const L_ = "a-zA-ZčćžšđČĆŽŠĐ0-9";
const ESC = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const KLJUCEVI = [...MJESTA].sort((a, b) => b[0].length - a[0].length);
// bez zastavice "i": velika slova razlikuju mjesta (Stari Grad / Stari grad)
const RX = new RegExp(`(?<![${L_}])(${KLJUCEVI.map(([bs]) => ESC(bs)).join("|")})(?![${L_}])`, "g");
const TABELA = new Map(MJESTA.map((r) => [r[0], r]));

/** Mjesta iz BiH u tekstu zamijeni mjestima iz države tržišta (za BiH vraća tekst nepromijenjen). */
export function premjesti(m: Zemlja, s: string): string {
  if (m === "ba") return s;
  const k = KOLONA[m];
  return s.replace(RX, (w) => TABELA.get(w)?.[k] ?? w);
}

/** Koordinate premještenih kvartova za pretragu na mapi: [BiH lokacija] -> [lat, lng] po tržištu. */
export const KOORDINATE: Record<Exclude<Zemlja, "ba">, Record<string, [number, number]>> = {
  hr: {
    "Butmir, Ilidža": [45.8547, 16.1366],
    "Grbavica, Novo Sarajevo, Sarajevo": [45.7951, 15.9416],
    "Hrasno, Novo Sarajevo, Sarajevo": [45.7958, 15.9483],
    "Jahorina – Poljice, Pale": [45.3684, 14.5651],
    "Koševsko brdo, Centar, Sarajevo": [45.8187, 15.9875],
    "Marijin Dvor, Centar, Sarajevo": [45.8113, 15.9737],
    "Moluni, Neum": [43.3504, 16.9752],
    "Rakovica, Ilidža": [45.8635, 16.1078],
    "Stari grad, Mostar": [43.5106, 16.4352],
    "Ugorsko, Vogošća": [45.8676, 15.7365],
  },
  rs: {
    "Butmir, Ilidža": [44.8661, 20.3473],
    "Grbavica, Novo Sarajevo, Sarajevo": [44.7969, 20.4747],
    "Hrasno, Novo Sarajevo, Sarajevo": [44.7926, 20.4681],
    "Jahorina – Poljice, Pale": [43.7195, 19.6929],
    "Koševsko brdo, Centar, Sarajevo": [44.7838, 20.4479],
    "Marijin Dvor, Centar, Sarajevo": [44.8132, 20.4609],
    "Moluni, Neum": [44.7756, 21.4945],
    "Rakovica, Ilidža": [44.8571, 20.3743],
    "Stari grad, Mostar": [45.2517, 19.8619],
    "Ugorsko, Vogošća": [44.8133, 20.5306],
  },
  me: {
    "Butmir, Ilidža": [42.3264, 19.2416],
    "Grbavica, Novo Sarajevo, Sarajevo": [42.4416, 19.2445],
    "Hrasno, Novo Sarajevo, Sarajevo": [42.4351, 19.2433],
    "Jahorina – Poljice, Pale": [42.8574, 19.5547],
    "Koševsko brdo, Centar, Sarajevo": [42.4466, 19.2501],
    "Marijin Dvor, Centar, Sarajevo": [42.4411, 19.2575],
    "Moluni, Neum": [42.2855, 18.8698],
    "Rakovica, Ilidža": [42.3436, 19.2071],
    "Stari grad, Mostar": [42.4247, 18.7712],
    "Ugorsko, Vogošća": [42.3586, 19.3523],
  },
};

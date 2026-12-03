/**
 * Ključevi fotografija. Prostorije su fotografije iz Claude Design platna i Dropboxa
 * (public/photos); zemljište, poslovni prostor i garaža imaju i SVG ilustracije iz dizajna.
 */
export type PhotoKey =
  | "hero"
  | "glavna"
  | "spavaca"
  | "kuhinja"
  | "trpez"
  | "vrata"
  | "kupaonica"
  | "zemljiste"
  | "poslovni"
  | "garaza"
  | "stan-boravak"
  | "stan-blagovaonica"
  | "stan-ulaz"
  | "soba"
  | "kupaonica2"
  | "brezuljci"
  | "dolina"
  | "vinograd"
  | "izlozi"
  | "fico"
  | "stepenice"
  | "komsije"
  | "bijele-kuce"
  | "dvoriste"
  | "plaza"
  | "polje"
  | "brezuljci2"
  | "ulaz-kuca"
  | "stari-grad"
  | "trg"
  | "stan-trpezarija"
  | "stan-police"
  | "stan-dnevni"
  | "stan-balkon"
  | "kupatilo"
  | "novogradnja"
  | "montazna-kuca"
  | "licitacija"
  | "kartica-novogradnja"
  | "kartica-montazne-kuce"
  | "kartica-javne-prodaje"
  | "baner-zgrada";

export const PHOTO_SRC: Partial<Record<PhotoKey, string>> = {
  hero: "/photos/hero.jpg",
  glavna: "/photos/glavna.jpg",
  spavaca: "/photos/spavaca.jpg",
  kuhinja: "/photos/kuhinja.jpg",
  trpez: "/photos/trpez.jpg",
  vrata: "/photos/vrata.jpg",
  kupaonica: "/photos/kupaonica.jpg",
  // Dropbox (CHALK Studio, Svastara/Haris web), dodano za novu početnu
  "stan-boravak": "/photos/stan-boravak.jpg",
  "stan-blagovaonica": "/photos/stan-blagovaonica.jpg",
  "stan-ulaz": "/photos/stan-ulaz.jpg",
  "soba": "/photos/soba.jpg",
  "kupaonica2": "/photos/kupaonica2.jpg",
  "brezuljci": "/photos/brezuljci.jpg",
  "dolina": "/photos/dolina.jpg",
  "vinograd": "/photos/vinograd.jpg",
  "izlozi": "/photos/izlozi.jpg",
  "fico": "/photos/fico.jpg",
  "stepenice": "/photos/stepenice.jpg",
  "komsije": "/photos/komsije.jpg",
  "bijele-kuce": "/photos/bijele-kuce.jpg",
  "dvoriste": "/photos/dvoriste.jpg",
  "plaza": "/photos/plaza.jpg",
  "polje": "/photos/polje.jpg",
  "brezuljci2": "/photos/brezuljci2.jpg",
  "ulaz-kuca": "/photos/ulaz-kuca.jpg",
  "stari-grad": "/photos/stari-grad.jpg",
  "trg": "/photos/trg.jpg",
  "stan-trpezarija": "/photos/stan-trpezarija.jpg",
  "stan-police": "/photos/stan-police.jpg",
  "stan-dnevni": "/photos/stan-dnevni.jpg",
  "stan-balkon": "/photos/stan-balkon.jpg",
  "kupatilo": "/photos/kupatilo.jpg",
  // Unsplash (Unsplash licenca): Marlene Céline Nordvik, Peter Jan Rijpkema, Wesley Tingey, Luke van Zyl
  "novogradnja": "/photos/novogradnja.jpg",
  "montazna-kuca": "/photos/montazna-kuca.jpg",
  "licitacija": "/photos/licitacija.jpg",
  "kartica-novogradnja": "/photos/ilustracija-novogradnja.jpg",
  "kartica-montazne-kuce": "/photos/ilustracija-montazne-kuce.jpg",
  "kartica-javne-prodaje": "/photos/ilustracija-javne-prodaje.jpg",
  "baner-zgrada": "/photos/baner-zgrada.jpg",
};

export const SVG_PHOTOS: Partial<Record<PhotoKey, string>> = {
  zemljiste:
    "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20800%20560%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22s%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239cc9e8%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23eaf4fb%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239bb56a%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236f8f4a%22/%3E%3C/linearGradient%3E%3C/defs%3E%0A%3Crect%20width%3D%22800%22%20height%3D%22560%22%20fill%3D%22url%28%23s%29%22/%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22110%22%20r%3D%2246%22%20fill%3D%22%23fff6d8%22%20opacity%3D%22.9%22/%3E%0A%3Cpath%20d%3D%22M0%20300%20L170%20210%20L300%20280%20L470%20190%20L640%20270%20L800%20220%20V360%20H0Z%22%20fill%3D%22%237d9bb3%22%20opacity%3D%22.75%22/%3E%0A%3Cpath%20d%3D%22M0%20330%20L200%20270%20L360%20320%20L560%20255%20L800%20310%20V380%20H0Z%22%20fill%3D%22%235f8266%22/%3E%0A%3Crect%20y%3D%22340%22%20width%3D%22800%22%20height%3D%22220%22%20fill%3D%22url%28%23g%29%22/%3E%0A%3Cpath%20d%3D%22M0%20420%20Q400%20380%20800%20420%20V560%20H0Z%22%20fill%3D%22%2386a65a%22/%3E%0A%3Cpath%20d%3D%22M120%20560%20L330%20380%20L690%20380%20L800%20470%20V560Z%22%20fill%3D%22%23a8c070%22%20opacity%3D%22.55%22/%3E%0A%3Cg%20stroke%3D%22%23f6f1e9%22%20stroke-width%3D%225%22%20stroke-dasharray%3D%2214%2010%22%20fill%3D%22none%22%20opacity%3D%22.9%22%3E%3Cpath%20d%3D%22M140%20520%20L330%20392%20L670%20392%20L770%20480%20Z%22/%3E%3C/g%3E%0A%3Cg%20fill%3D%22%23fff%22%3E%3Ccircle%20cx%3D%22140%22%20cy%3D%22520%22%20r%3D%227%22/%3E%3Ccircle%20cx%3D%22330%22%20cy%3D%22392%22%20r%3D%227%22/%3E%3Ccircle%20cx%3D%22670%22%20cy%3D%22392%22%20r%3D%227%22/%3E%3Ccircle%20cx%3D%22770%22%20cy%3D%22480%22%20r%3D%227%22/%3E%3C/g%3E%0A%3Cg%20fill%3D%22%234d6b3a%22%3E%3Cpath%20d%3D%22M60%20360%20l22%20-70%20l22%2070z%22/%3E%3Cpath%20d%3D%22M92%20365%20l18%20-56%20l18%2056z%22/%3E%3Cpath%20d%3D%22M720%20350%20l20%20-64%20l20%2064z%22/%3E%3C/g%3E%0A%3Crect%20x%3D%2280%22%20y%3D%22355%22%20width%3D%226%22%20height%3D%2218%22%20fill%3D%22%235b4632%22/%3E%3Crect%20x%3D%22738%22%20y%3D%22345%22%20width%3D%226%22%20height%3D%2218%22%20fill%3D%22%235b4632%22/%3E%3C/svg%3E",
  poslovni:
    "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20800%20560%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22s%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23b9d9ee%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23eaf4fb%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22gl%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%237fb4d6%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233b7aa6%22/%3E%3C/linearGradient%3E%3C/defs%3E%0A%3Crect%20width%3D%22800%22%20height%3D%22560%22%20fill%3D%22url%28%23s%29%22/%3E%0A%3Crect%20x%3D%2260%22%20y%3D%22230%22%20width%3D%22150%22%20height%3D%22330%22%20fill%3D%22%23c9d6e0%22/%3E%3Crect%20x%3D%22590%22%20y%3D%22190%22%20width%3D%22170%22%20height%3D%22370%22%20fill%3D%22%23d3dde6%22/%3E%0A%3Cpolygon%20points%3D%22190%2C120%20470%2C60%20470%2C520%20190%2C560%22%20fill%3D%22%23e9eef3%22/%3E%0A%3Cpolygon%20points%3D%22470%2C60%20640%2C120%20640%2C560%20470%2C520%22%20fill%3D%22%23c7d3de%22/%3E%0A%3Cg%20fill%3D%22url%28%23gl%29%22%3E%3Cpolygon%20points%3D%22205%2C148%20455%2C106%20455%2C142%20205%2C184%22%20opacity%3D%22.95%22/%3E%3Cpolygon%20points%3D%22205%2C206%20455%2C164%20455%2C200%20205%2C242%22%20opacity%3D%22.95%22/%3E%3Cpolygon%20points%3D%22205%2C264%20455%2C222%20455%2C258%20205%2C300%22%20opacity%3D%22.95%22/%3E%3Cpolygon%20points%3D%22205%2C322%20455%2C280%20455%2C316%20205%2C358%22%20opacity%3D%22.95%22/%3E%3Cpolygon%20points%3D%22205%2C380%20455%2C338%20455%2C374%20205%2C416%22%20opacity%3D%22.95%22/%3E%3Cpolygon%20points%3D%22205%2C438%20455%2C396%20455%2C432%20205%2C474%22%20opacity%3D%22.95%22/%3E%3Cpolygon%20points%3D%22205%2C496%20455%2C454%20455%2C490%20205%2C532%22%20opacity%3D%22.95%22/%3E%3Cpolygon%20points%3D%22485%2C92%20625%2C134%20625%2C168%20485%2C126%22%20fill%3D%22%232f6690%22%20opacity%3D%22.9%22/%3E%3Cpolygon%20points%3D%22485%2C150%20625%2C192%20625%2C226%20485%2C184%22%20fill%3D%22%232f6690%22%20opacity%3D%22.9%22/%3E%3Cpolygon%20points%3D%22485%2C208%20625%2C250%20625%2C284%20485%2C242%22%20fill%3D%22%232f6690%22%20opacity%3D%22.9%22/%3E%3Cpolygon%20points%3D%22485%2C266%20625%2C308%20625%2C342%20485%2C300%22%20fill%3D%22%232f6690%22%20opacity%3D%22.9%22/%3E%3Cpolygon%20points%3D%22485%2C324%20625%2C366%20625%2C400%20485%2C358%22%20fill%3D%22%232f6690%22%20opacity%3D%22.9%22/%3E%3Cpolygon%20points%3D%22485%2C382%20625%2C424%20625%2C458%20485%2C416%22%20fill%3D%22%232f6690%22%20opacity%3D%22.9%22/%3E%3Cpolygon%20points%3D%22485%2C440%20625%2C482%20625%2C516%20485%2C474%22%20fill%3D%22%232f6690%22%20opacity%3D%22.9%22/%3E%3C/g%3E%3Crect%20x%3D%220%22%20y%3D%22520%22%20width%3D%22800%22%20height%3D%2240%22%20fill%3D%22%238a96a1%22/%3E%3Crect%20x%3D%220%22%20y%3D%22548%22%20width%3D%22800%22%20height%3D%2212%22%20fill%3D%22%236f7b86%22/%3E%0A%3Cpolygon%20points%3D%22300%2C470%20380%2C455%20380%2C520%20300%2C535%22%20fill%3D%22%23003366%22/%3E%3Crect%20x%3D%22560%22%20y%3D%22500%22%20width%3D%22170%22%20height%3D%228%22%20fill%3D%22%23fff%22%20opacity%3D%22.7%22/%3E%3C/svg%3E",
  garaza:
    "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20800%20560%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22w%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%236f7b86%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234a5560%22/%3E%3C/linearGradient%3E%3C/defs%3E%0A%3Crect%20width%3D%22800%22%20height%3D%22560%22%20fill%3D%22url%28%23w%29%22/%3E%3Crect%20y%3D%220%22%20width%3D%22800%22%20height%3D%2270%22%20fill%3D%22%2338424c%22/%3E%0A%3Cg%20fill%3D%22%23f3f6f8%22%3E%3Crect%20x%3D%2290%22%20y%3D%2224%22%20width%3D%22150%22%20height%3D%2210%22%20rx%3D%225%22/%3E%3Crect%20x%3D%22330%22%20y%3D%2224%22%20width%3D%22150%22%20height%3D%2210%22%20rx%3D%225%22/%3E%3Crect%20x%3D%22570%22%20y%3D%2224%22%20width%3D%22150%22%20height%3D%2210%22%20rx%3D%225%22/%3E%3C/g%3E%0A%3Cpolygon%20points%3D%220%2C420%20800%2C420%20800%2C560%200%2C560%22%20fill%3D%22%232e3740%22/%3E%0A%3Cg%20stroke%3D%22%23f6c945%22%20stroke-width%3D%226%22%3E%3Cline%20x1%3D%22160%22%20y1%3D%22430%22%20x2%3D%22100%22%20y2%3D%22560%22/%3E%3Cline%20x1%3D%22400%22%20y1%3D%22430%22%20x2%3D%22400%22%20y2%3D%22560%22/%3E%3Cline%20x1%3D%22640%22%20y1%3D%22430%22%20x2%3D%22700%22%20y2%3D%22560%22/%3E%3C/g%3E%0A%3Cg%20fill%3D%22%2359656f%22%3E%3Crect%20x%3D%22120%22%20y%3D%2270%22%20width%3D%2240%22%20height%3D%22350%22/%3E%3Crect%20x%3D%22380%22%20y%3D%2270%22%20width%3D%2240%22%20height%3D%22350%22/%3E%3Crect%20x%3D%22640%22%20y%3D%2270%22%20width%3D%2240%22%20height%3D%22350%22/%3E%3C/g%3E%0A%3Crect%20x%3D%22195%22%20y%3D%22300%22%20width%3D%22170%22%20height%3D%22110%22%20rx%3D%2220%22%20fill%3D%22%231d4f7a%22/%3E%3Crect%20x%3D%22215%22%20y%3D%22270%22%20width%3D%22130%22%20height%3D%2250%22%20rx%3D%2216%22%20fill%3D%22%232b6fa6%22/%3E%3Ccircle%20cx%3D%22225%22%20cy%3D%22415%22%20r%3D%2220%22%20fill%3D%22%2314181c%22/%3E%3Ccircle%20cx%3D%22335%22%20cy%3D%22415%22%20r%3D%2220%22%20fill%3D%22%2314181c%22/%3E%0A%3Cg%3E%3Crect%20x%3D%22470%22%20y%3D%22310%22%20width%3D%2242%22%20height%3D%22100%22%20rx%3D%228%22%20fill%3D%22%233399cc%22/%3E%3Crect%20x%3D%22478%22%20y%3D%22322%22%20width%3D%2226%22%20height%3D%2230%22%20rx%3D%224%22%20fill%3D%22%23eaf4fb%22/%3E%3Cpath%20d%3D%22M512%20340%20q30%200%2030%2040%20v20%22%20stroke%3D%22%232c3e50%22%20stroke-width%3D%225%22%20fill%3D%22none%22/%3E%3C/g%3E%0A%3Ctext%20x%3D%22715%22%20y%3D%22205%22%20font-family%3D%22Arial%22%20font-weight%3D%22700%22%20font-size%3D%2260%22%20fill%3D%22%23f3f6f8%22%20opacity%3D%22.85%22%20text-anchor%3D%22middle%22%3E-1%3C/text%3E%3C/svg%3E",
};

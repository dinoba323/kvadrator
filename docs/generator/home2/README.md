# Generator nove početne (redizajn 13.10.2026.)

Jedan izvor sadržaja za dizajn-platno i za sajt.

| Datoteka | Šta radi |
| --- | --- |
| `content.py` | Sadržaj: kategorije s bojama, izdvojeni oglasi, Kvadrator TV, novogradnja, montažne kuće, javne prodaje, zanimljivosti i znanje, regije |
| `ikone.py` + `ikone_geometrija.json` | Šarene izometrijske ikone: geometrija znaka Kvadratora, lijevi zid svijetli, desni srednji, pod i krov tamni ton boje kategorije |
| `build_dc.py` | Piše `Home2.dc.html` (desktop) i `Home2-mobil.dc.html` za dizajn-platno |
| `build_ts.py` | Piše `lib/home2.ts` za sajt |

## Pokretanje

```bash
python3 docs/generator/home2/build_ts.py                 # lib/home2.ts
python3 docs/generator/home2/build_dc.py docs/sajt       # artboardi
```

## Redoslijed stranice

1. Traka pametne pretrage (demo: ključne riječi u upitu biraju kategorije izdvojenih oglasa)
2. Izdvojeni oglasi, vodoravna traka u boji kategorije
3. Šarene kategorije (klik otvara primjer oglasa u novoj kartici)
4. Pretraga s filterima
5. Kvadrator TV na žutoj traci
6. Novogradnja, montažne kuće, javne prodaje i aukcije, zanimljivosti i znanje (sve vodoravno)
7. Regije, poziv na objavu oglasa, podnožje

## Fotografije

Fotografije su iz autorovog Dropboxa (`CHALK Studio/Fotografije_Stan/Selekcija`, `Svastara/Haris web/Toscana`,
`Svastara/Haris web/andaluzija`), smanjene na 1000–1400 px i spremljene u `public/photos`. Na platnu su iste
fotografije postavljene kao resursi (`/_blob/...`, vidi `PHOTOS` u `content.py`). Projekti novogradnje, modeli
montažnih kuća i javne prodaje su ilustrativni primjeri, kao i oglasi.

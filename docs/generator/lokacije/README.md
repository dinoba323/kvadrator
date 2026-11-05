# Tabela lokacija (gradovi, općine, regije)

Izvor za `docs/lokacije-bih.xlsx` (tabela za pregled) i `lib/lokacijeData.ts` (podaci sajta: regije i mjesta
u filterima i lokacija oglasa). Obje datoteke se generišu iz istih podataka, pa se mijenja samo generator.

- `lokacije.js`: BiH i Crna Gora upisani ručno; Hrvatska i Srbija iz `hr.json` i `sr.json`; veća naselja
  i dijelovi gradova. Piše Excel tabelu i `lokacije-site.json`.
- `lokacije-site.js`: od `lokacije-site.json` pravi `lib/lokacijeData.ts`.
- `hr.js`, `sr.js`: iz wikiteksta en.wikipedije (`Municipalities_of_Croatia.json`,
  `List_of_cities_and_towns_in_Croatia.json`, `rs.json`) prave `hr.json` i `sr.json`
  (Hrvatska: 128 gradova i 428 općina; Srbija bez Kosova: 27 gradova, 117 opština i 17 gradskih opština Beograda).

Pokretanje iz ovog foldera (exceljs nije zavisnost sajta, pa se instalira samo ovdje):

```bash
npm i --no-save exceljs@4.4.0
node lokacije.js ../../lokacije-bih.xlsx
node lokacije-site.js ../../../lib/lokacijeData.ts
```

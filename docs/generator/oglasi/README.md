# Generator stranica oglasa po tipu nekretnine

Iz kataloga atributa u `docs/atributi/*.xlsx` pravi primjer oglasa za svih 11 tipova nekretnina, za sajt i za dizajn.

| Datoteka | Šta radi |
| --- | --- |
| `extract.py` | Čita list „Atributi (detalj)” iz 11 tabela i piše `atributi.json` |
| `values.py` | Primjer oglasa po tipu: naslov, lokacija, cijena, opis, fotografije i vrijednost svakog atributa |
| `resolve.py` | Spaja atribute i vrijednosti; pokrenut sam provjerava da svaki atribut ima vrijednost |
| `build_ts.py` | Piše `lib/oglasiPoTipu.ts` (stranice `/oglas/<šifra>` i popis `/oglasi`) |
| `build_dc.py` | Prva verzija artboarda (svi atributi otvoreni), zamijenjena s `build_dc2.py` |
| `build_dc2.py` | Jednostavni artboardi `Oglas-<tip>.dc.html`: cijena, 4 glavna podatka, kontakt jednim klikom, ostalo pod „Ako vas zanima još” |

## Pokretanje

```bash
cd docs/generator/oglasi
python3 extract.py                              # nakon izmjene tabela
python3 resolve.py                              # provjera: svaki atribut ima vrijednost
python3 build_ts.py ../../../lib/oglasiPoTipu.ts
python3 build_dc2.py ../../sajt                           # artboardi za platno
```

Kad tabela dobije novi atribut, `resolve.py` ga prijavi kao „NEDOSTAJE” dok mu se u `values.py` ne doda vrijednost.

## Pravila prikaza

- Atribut s „Vrijedi za: Prodaja” prikazuje se samo na oglasu za prodaju, s „Najam” samo na najmu, s „Oba” na oba.
- Sobe imaju samo najam, pa 5 atributa koji važe samo za prodaju nemaju gdje da se prikažu; investicione nekretnine imaju samo prodaju.
- Atributi kojima je u tabeli „Faza 2” označeni su na platnu oznakom „faza 2” kad se u Tweaks uključi „oznaciFazu2”.
- Fotografije su primjeri iz dizajna; zemljište, poslovni prostor, garaža i „ostalo” koriste SVG ilustracije.

"use client";

import { pocetniProjektiFirme, projektiFirme } from "@/lib/auth/demo";
import { useNalog } from "@/lib/auth/useNalog";
import { localize, zemlja } from "@/lib/i18n";
import { INVESTITORI } from "@/lib/investitori";
import { fmtCijena, sPodacimaProjekta, uOglasniku } from "@/lib/jedinice";
import { lokacijaOglasa, regijeTrzista } from "@/lib/lokacija";
import { putanjaModela, putanjaTipa } from "@/lib/tipoviKuca";
import { useTrziste } from "@/lib/useTrziste";
import { ProjektCard, type ProjektKartica } from "./ProjektCard";
import { ProjektiFilter } from "./ProjektiFilter";
import { BareRow } from "./ScrollRow";

const PROIZVODJACI = INVESTITORI.filter((i) => i.vrsta === "montazne" && i.firmaId);

/** 1 model, 2–4 modela, 5 i više modela. */
const modela = (n: number) => (n % 10 === 1 && n % 100 !== 11 ? "model" : "modela");

type TipKartica = ProjektKartica & { izdvojen: boolean; objavljen: string };

/**
 * Tipovi kuća koje proizvođači montažnih kuća vode u Alatima (Tipovi kuća), kao kartice: kartica vodi na stranicu
 * tipa, a modeli na dnu na stranice modela. Ispod naziva je proizvođač, a regija i mjesto (za filtere) su iz
 * sjedišta proizvođača. Najnoviji tipovi prvi. Prije učitavanja demo baze (i pri prerenderu) koriste se početni podaci.
 */
function useTipoviFirmi(): TipKartica[] {
  const s = useNalog();
  const m = useTrziste();
  return PROIZVODJACI.flatMap((inv) => {
    const mjesto = lokacijaOglasa(zemlja(m), inv.sjediste);
    return (s ? projektiFirme(s.baza, inv.firmaId!) : pocetniProjektiFirme(inv.firmaId!))
      .filter((p) => p.vrsta === "montazne" && !p.zavrsen && p.status !== "Povučen iz ponude")
      .flatMap((izvor): TipKartica[] => {
        const p = localize(m, izvor);
        const slike = p.galerija?.length ? p.galerija : [p.photo];
        const modeli = (p.jedinice ?? []).filter((j) => uOglasniku(j)).map((x) => sPodacimaProjekta(x, p));
        if (!modeli.length) return [];
        return [
          {
            title: p.naziv,
            loc: inv.naziv,
            ...mjesto,
            photo: p.photo,
            href: putanjaTipa(inv.slug, p),
            count: `${modeli.length} ${modela(modeli.length)} ove kuće`,
            izdvojen: !!p.izdvojen,
            objavljen: p.objavljen,
            units: modeli.map((j, i) => ({
              photo: slike[(i + 1) % slike.length],
              sobe: j.oznaka,
              m2: j.detalji.povrsina ? `${j.detalji.povrsina} m²` : "",
              price: fmtCijena(j),
              href: putanjaModela(inv.slug, p, j),
            })),
          },
        ];
      });
  }).sort((a, b) => b.objavljen.localeCompare(a.objavljen));
}

/** Red kartica tipova kuća koji se prevlači; `izdvojeni`: samo izdvojeni tip svakog proizvođača, inače izdvojeni prvi. */
export function MontazneFirmiRow({ label, href, izdvojeni = false }: { label: string; href: string; izdvojeni?: boolean }) {
  const svi = useTipoviFirmi();
  const tipovi = izdvojeni ? svi.filter((p) => p.izdvojen) : [...svi.filter((p) => p.izdvojen), ...svi.filter((p) => !p.izdvojen)];
  return (
    <BareRow label={label}>
      {tipovi.map((p) => (
        <ProjektCard key={p.href} p={p} href={href} />
      ))}
    </BareRow>
  );
}

/** Svi tipovi kuća u mreži s filterima (regija i mjesto proizvođača, površina modela). */
export function MontazneFirmiFilter({ href }: { href: string }) {
  const m = useTrziste();
  return <ProjektiFilter items={useTipoviFirmi()} regije={regijeTrzista(zemlja(m))} href={href} kind="modeli" />;
}

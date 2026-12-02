"use client";

import { usePathname } from "next/navigation";
import { isMarket, JEZICI_ZEMLJE, JEZIK_INFO, jezik, MARKET_INFO, zemlja, ZEMLJE, type Jezik } from "@/lib/i18n";
import { useTr, useTrziste } from "@/lib/useTrziste";

/** Adresa bez oznake zemlje/jezika: "/hr/tv" i "/hr-en/tv" -> "/tv" (čista adresa ostaje ista). */
function useOstatak() {
  const pathname = usePathname();
  const first = pathname.split("/")[1];
  const rest = isMarket(first) ? pathname.slice(first.length + 1) : pathname;
  return rest === "/" ? "" : rest;
}

/**
 * Izbor jezika prikaza (jezici koje zemlja nudi, JEZICI_ZEMLJE): pamti se u kolačiću `jezik`, a zemlja ostaje ista.
 * Stranica se učitava ponovo da i serverski dijelovi dođu na novom jeziku.
 */
export function promijeniJezik(j: Jezik, z: string, rest: string) {
  document.cookie = `jezik=${j}; path=/; max-age=31536000; samesite=lax`;
  // ako adresa nosi oznaku zemlje, ostaje ta zemlja; proxy.ts dodaje jezik iz kolačića
  if (isMarket(window.location.pathname.split("/")[1])) window.location.href = `/${z}${rest}`;
  else window.location.reload();
}

const SEL_VELIKI = "h-9 cursor-pointer rounded-lg border-0 bg-white px-3 text-[15px] text-navy outline-none";
const SEL_MALI = "h-9 cursor-pointer border border-sky bg-white px-2 text-[14px] text-navy outline-none";

/**
 * Izbor zemlje: otvara istu stranicu u regionalnoj verziji te zemlje (/hr/..., /rs/..., /me/...):
 * oglasi iz te zemlje i cijene u njenoj valuti. Jezik prikaza se ne mijenja. proxy.ts pamti izbor u kolačiću.
 * `compact`: kratke oznake (BiH, HR, SRB, CG) za usko zaglavlje na mobitelu; `className` zamjenjuje izgled polja.
 */
export function RegionSelect({ compact = false, id = "regija", className }: { compact?: boolean; id?: string; className?: string }) {
  const m = useTrziste();
  const t = useTr();
  const rest = useOstatak();
  return (
    <>
      <label htmlFor={id} className="sr-only">
        {t("Zemlja")}
      </label>
      <select
        id={id}
        value={zemlja(m)}
        onChange={(e) => {
          // cijela stranica se ponovo učitava, da i serverski dijelovi (oglasi, cijene) dođu za novu zemlju
          window.location.href = `/${e.target.value}${rest}`;
        }}
        className={className ?? (compact ? SEL_MALI : SEL_VELIKI)}
      >
        {ZEMLJE.map((x) => (
          <option key={x} value={x}>
            {compact ? MARKET_INFO[x].short : t(MARKET_INFO[x].country)}
          </option>
        ))}
      </select>
    </>
  );
}

/** Padajući meni jezika koje izabrana zemlja nudi (JEZICI_ZEMLJE); nazivi su na samom jeziku. */
export function JezikSelect({ id = "jezik", className = SEL_MALI }: { id?: string; className?: string }) {
  const m = useTrziste();
  const t = useTr();
  const rest = useOstatak();
  return (
    <>
      <label htmlFor={id} className="sr-only">
        {t("Jezik")}
      </label>
      <select id={id} value={jezik(m)} onChange={(e) => promijeniJezik(e.target.value as Jezik, zemlja(m), rest)} className={className}>
        {JEZICI_ZEMLJE[zemlja(m)].map((j) => (
          <option key={j} value={j} lang={JEZIK_INFO[j].html}>
            {JEZIK_INFO[j].naziv}
          </option>
        ))}
      </select>
    </>
  );
}

/** Lista jezika za meni korisnika: trenutni je označen kvačicom. */
export function JezikLista({ className }: { className: string }) {
  const m = useTrziste();
  const rest = useOstatak();
  const trenutni = jezik(m);
  return (
    <ul className="m-0 list-none p-0">
      {JEZICI_ZEMLJE[zemlja(m)].map((j) => (
        <li key={j}>
          <button
            type="button"
            lang={JEZIK_INFO[j].html}
            aria-current={j === trenutni ? "true" : undefined}
            onClick={() => j !== trenutni && promijeniJezik(j, zemlja(m), rest)}
            className={`${className} flex w-full items-center justify-between ${j === trenutni ? "font-bold" : ""}`}
          >
            {JEZIK_INFO[j].naziv}
            {j === trenutni && (
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
              </svg>
            )}
          </button>
        </li>
      ))}
    </ul>
  );
}

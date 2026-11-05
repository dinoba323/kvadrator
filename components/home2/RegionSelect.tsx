"use client";

import { useParams, usePathname } from "next/navigation";
import { isMarket, MARKET_INFO, MARKETS, type Market } from "@/lib/i18n";

/** Države u padajućem meniju zaglavlja (sve regionalne verzije sajta). */
const REGIJE: readonly Market[] = MARKETS;

/**
 * Izbor države: otvara istu stranicu u regionalnoj verziji te države (/hr/..., /rs/..., /me/...):
 * oglasi iz te države, cijene u njenoj valuti i tekst na njenom jeziku. proxy.ts pamti izbor u kolačiću.
 * `compact`: kratke oznake (BiH, HR, SRB, CG) za usko zaglavlje na mobitelu.
 */
export function RegionSelect({ compact = false, id = "regija" }: { compact?: boolean; id?: string }) {
  const { m } = useParams<{ m: string }>();
  const pathname = usePathname();
  // adresa može biti čista (/tv) ili s oznakom tržišta (/hr/tv)
  const first = pathname.split("/")[1];
  const rest = isMarket(first) ? pathname.slice(first.length + 1) : pathname;

  return (
    <>
      <label htmlFor={id} className="sr-only">
        Država
      </label>
      <select
        id={id}
        value={m}
        onChange={(e) => {
          // cijela stranica se ponovo učitava, da i serverski dijelovi (oglasi, cijene, jezik) dođu za novo tržište
          window.location.href = `/${e.target.value}${rest === "/" ? "" : rest}`;
        }}
        className={
          compact
            ? "h-9 cursor-pointer border border-sky bg-white px-2 text-[14px] text-navy outline-none"
            : "h-9 cursor-pointer rounded-lg border-0 bg-white px-3 text-[15px] text-navy outline-none"
        }
      >
        {REGIJE.map((x) => (
          <option key={x} value={x}>
            {compact ? MARKET_INFO[x].short : MARKET_INFO[x].country}
          </option>
        ))}
      </select>
    </>
  );
}

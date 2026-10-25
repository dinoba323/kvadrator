"use client";

import { useParams, usePathname } from "next/navigation";
import { isMarket, MARKET_INFO, type Market } from "@/lib/i18n";

/** Regije u padajućem meniju zaglavlja. */
const REGIJE: Market[] = ["ba", "hr", "me"];

/** Izbor regije: vodi na isto mjesto u drugom tržištu (/hr/..., /me/...), a proxy.ts pamti izbor u kolačiću. */
export function RegionSelect() {
  const { m } = useParams<{ m: string }>();
  const pathname = usePathname();
  // adresa može biti čista (/tv) ili s oznakom tržišta (/hr/tv)
  const first = pathname.split("/")[1];
  const rest = isMarket(first) ? pathname.slice(first.length + 1) : pathname;

  return (
    <>
      <label htmlFor="regija" className="sr-only">
        Regija
      </label>
      <select
        id="regija"
        value={m}
        onChange={(e) => {
          window.location.href = `/${e.target.value}${rest === "/" ? "" : rest}`;
        }}
        className="h-9 cursor-pointer rounded-lg border-0 bg-white px-3 text-[15px] text-navy outline-none"
      >
        {REGIJE.map((x) => (
          <option key={x} value={x}>
            {MARKET_INFO[x].country}
          </option>
        ))}
      </select>
    </>
  );
}

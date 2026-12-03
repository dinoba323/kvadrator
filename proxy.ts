import { NextResponse, type NextRequest } from "next/server";
import { isJezik, isMarket, isZemlja, jezik, kljuc, marketFromCountry, zemlja, type Jezik, type Zemlja } from "./lib/i18n";

const ZEMLJA = "trziste";
const JEZIK = "jezik";
const GODINA = { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" as const };

/**
 * Bira zemlju (oglasi, mjesta, valuta) i jezik prikaza, pa interno prepisuje adresu na /[m]/...,
 * gdje je [m] zemlja ("hr") ili zemlja i jezik ("hr-en"). Posjetilac vidi čistu adresu.
 * Zemlja: izbor u zaglavlju/podnožju (/hr, /ba, ...) se pamti u kolačiću > kolačić > zemlja iz Vercela > BiH.
 * Jezik: kolačić `jezik` (izbor u podnožju ili meniju korisnika) > jezik zemlje. Jezik koji zemlja ne nudi
 * (npr. bosanski u Hrvatskoj) daje jezik zemlje; kolačić ostaje, pa se vraća u zemlji koja ga nudi.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];
  const jc = request.cookies.get(JEZIK)?.value;
  const izabraniJezik: Jezik | undefined = isJezik(jc) ? jc : undefined;

  if (isMarket(first)) {
    const z = zemlja(first);
    // adresa s oznakom jezika ("/hr-en/...") je i izbor jezika
    const j = first.includes("-") ? jezik(first) : izabraniJezik;
    const k = j ? kljuc(z, j) : z;
    const res =
      k === first
        ? NextResponse.next()
        : NextResponse.rewrite(Object.assign(request.nextUrl.clone(), { pathname: `/${k}${pathname.slice(first.length + 1)}` }));
    if (request.cookies.get(ZEMLJA)?.value !== z) res.cookies.set(ZEMLJA, z, GODINA);
    if (j && j !== izabraniJezik) res.cookies.set(JEZIK, j, GODINA);
    return res;
  }

  // jezik koji zemlja ne nudi ("/hr-bs/...") -> ista stranica na jeziku zemlje ("/hr/...")
  const [z0, j0, ...ostalo] = first.split("-");
  if (isZemlja(z0) && isJezik(j0) && ostalo.length === 0) {
    return NextResponse.redirect(Object.assign(request.nextUrl.clone(), { pathname: `/${z0}${pathname.slice(first.length + 1)}` }));
  }

  const saved = request.cookies.get(ZEMLJA)?.value;
  const z: Zemlja = isZemlja(saved) ? saved : marketFromCountry(request.headers.get("x-vercel-ip-country"));
  const url = request.nextUrl.clone();
  url.pathname = `/${izabraniJezik ? kljuc(z, izabraniJezik) : z}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    // sve osim internih Next.js putanja i statičkih fajlova iz public/
    "/((?!_next/|photos/|api/|.*\\.(?:svg|jpg|jpeg|png|webp|ico|txt|xml|webmanifest)$).*)",
  ],
};

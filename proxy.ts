import { NextResponse, type NextRequest } from "next/server";
import { isMarket, marketFromCountry } from "./lib/i18n";

const COOKIE = "trziste";

/**
 * Bira tržište (jezik, valutu, redoslijed regija) i interno prepisuje adresu na /[m]/...,
 * pa posjetilac vidi čistu adresu bez oznake jezika.
 * Redoslijed: izbor iz podnožja (/hr, /ba, ...) se pamti u kolačiću > kolačić > zemlja iz Vercela > BiH.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];

  if (isMarket(first)) {
    const res = NextResponse.next();
    if (request.cookies.get(COOKIE)?.value !== first) {
      res.cookies.set(COOKIE, first, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    }
    return res;
  }

  const saved = request.cookies.get(COOKIE)?.value;
  const market = isMarket(saved) ? saved : marketFromCountry(request.headers.get("x-vercel-ip-country"));
  const url = request.nextUrl.clone();
  url.pathname = `/${market}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    // sve osim internih Next.js putanja i statičkih fajlova iz public/
    "/((?!_next/|photos/|api/|.*\\.(?:svg|jpg|jpeg|png|webp|ico|txt|xml|webmanifest)$).*)",
  ],
};

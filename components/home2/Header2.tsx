import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ChatIcon, HeartIcon } from "@/components/brand/icons";
import { AlatiDugme, KreditiZnacka, NalogMeni, NalogStavka, ObjaviDugme, PorukeIkona, SpremljeniIkona, SpremljeniStavka, TemaIzbor } from "@/components/nalog/NalogMeni";
import { RegionSelect } from "./RegionSelect";

import { T } from "@/components/T";
export const NAV = [
  { href: "/novogradnja", label: "Novogradnja" },
  { href: "/montazne-kuce", label: "Montažne kuće" },
  { href: "/javne-prodaje", label: "Aukcije" },
  { href: "/tv", label: "Kvadrator TV" },
];

/**
 * Zaglavlje nove početne: na računaru logo, regija i radnje; na mobitelu logo, objava i izbornik s menijem.
 * `centered`: na mobitelu samo centriran logo (početna, gdje su radnje u donjoj traci).
 * `sirina`: najveća širina sadržaja zaglavlja (npr. "mx-auto max-w-[1380px]" na mapi, da se poravna sa stranicom).
 */
export function Header2({ centered = false, sirina = "max-w-[1920px]" }: { centered?: boolean; sirina?: string }) {
  return (
    <header className="sticky top-0 z-20 border-b border-sky bg-white md:static md:border-b-0">
      <div className={`relative flex ${sirina} items-center gap-2.5 px-4 py-2.5 md:gap-8 md:px-8 md:py-3.5`}>
        <Link href="/" aria-label="Kvadrator – početna" className={`${centered ? "mx-auto" : "mr-auto"} flex no-underline md:ml-[50px] md:mr-0`}>
          <span className="md:hidden">
            <Logo height={30} />
          </span>
          <span className="hidden md:block">
            <Logo height={42} />
          </span>
        </Link>
        {/* na računaru je izbor države odmah desno od loga */}
        <span className="hidden md:relative md:top-1.5 md:-ml-[26px] md:mr-auto md:block">
          <RegionSelect />
        </span>
        {/* na mobitelu s centriranim logom: kratki izbor države desno */}
        {centered && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 md:hidden">
            <RegionSelect compact id="regija-mob" />
          </span>
        )}
        <span className="hidden items-center gap-2.5 md:flex">
          <PorukeIkona>
            <ChatIcon />
          </PorukeIkona>
          <SpremljeniIkona>
            <HeartIcon />
          </SpremljeniIkona>
          <KreditiZnacka />
        </span>
        <AlatiDugme className="hidden min-h-11 items-center justify-center border border-navy bg-white px-[22px] text-[15px] text-navy no-underline hover:bg-ice md:inline-flex" />
        <ObjaviDugme className={`btn-primary min-h-11 whitespace-nowrap bg-[#003366] px-3.5${centered ? " max-md:!hidden" : ""} font-normal text-sm md:px-[22px] md:text-[15px]`} />
        <span className="hidden md:flex">
          <NalogMeni />
        </span>
        {!centered && (
        <details className="relative md:hidden">
          <summary aria-label="Izbornik" className="flex h-11 w-11 cursor-pointer list-none items-center justify-center bg-ice [&::-webkit-details-marker]:hidden">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="#003366" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </summary>
          <nav aria-label="Glavna navigacija" className="absolute right-0 top-[52px] flex w-56 flex-col bg-white p-2 shadow-[0_18px_44px_rgba(0,51,102,0.2)]">
            {/* izbor države na vrhu menija */}
            <span className="px-3 py-2">
              <RegionSelect compact id="regija-meni" />
            </span>
            {NAV.map((n) => (
              <Link key={n.label} href={n.href} className="px-3 py-2.5 no-underline hover:bg-ice">
                <T>{n.label}</T>
              </Link>
            ))}
            <SpremljeniStavka className="px-3 py-2.5 no-underline hover:bg-ice" />
            <AlatiDugme className="px-3 py-2.5 no-underline hover:bg-ice" />
            <NalogStavka className="px-3 py-2.5 no-underline hover:bg-ice" />
            <TemaIzbor className="flex items-center justify-between gap-2 border-t border-line-soft px-3 pb-1 pt-2.5" />
          </nav>
        </details>
        )}
      </div>
    </header>
  );
}

import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ChatIcon, HeartIcon } from "@/components/brand/icons";
import { AlatiDugme, KreditiZnacka, NalogMeni, NalogStavka, SpremljeniIkona, SpremljeniStavka } from "@/components/nalog/NalogMeni";
import { RegionSelect } from "./RegionSelect";

import { T } from "@/components/T";
export const NAV = [
  { href: "/novogradnja", label: "Novogradnja" },
  { href: "/montazne-kuce", label: "Montažne kuće" },
  { href: "/javne-prodaje", label: "Aukcije" },
  { href: "/tv", label: "Kvadrator TV" },
];

function IconBadge({ href, label, count, children }: { href: string; label: string; count: number; children: React.ReactNode }) {
  return (
    <a href={href} aria-label={label} className="relative flex h-[42px] w-[42px] items-center justify-center">
      {children}
      <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center bg-navy text-[11px] font-bold text-white">
        {count}
      </span>
    </a>
  );
}

/**
 * Zaglavlje nove početne: na računaru logo, regija i radnje; na mobitelu logo, objava i izbornik s menijem.
 * `centered`: na mobitelu samo centriran logo (početna, gdje su radnje u donjoj traci).
 */
export function Header2({ centered = false }: { centered?: boolean }) {
  return (
    <header className="sticky top-0 z-20 border-b border-sky bg-white md:static md:border-b-0">
      <div className="relative flex max-w-[1920px] items-center gap-2.5 px-4 py-2.5 md:gap-8 md:px-8 md:py-3.5">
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
          <IconBadge href="#" label="Poruke, 1 nova" count={1}>
            <ChatIcon />
          </IconBadge>
          <SpremljeniIkona>
            <HeartIcon />
          </SpremljeniIkona>
          <KreditiZnacka />
        </span>
        <AlatiDugme className="hidden min-h-11 items-center justify-center border border-navy bg-white px-[22px] text-[15px] text-navy no-underline hover:bg-ice md:inline-flex" />
        <a href="#" className={`btn-primary min-h-11 bg-[#003366] px-3.5${centered ? " max-md:!hidden" : ""} font-normal text-sm md:px-[22px] md:text-[15px]`}>
          <T>Objavi oglas</T>
        </a>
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
          </nav>
        </details>
        )}
      </div>
    </header>
  );
}

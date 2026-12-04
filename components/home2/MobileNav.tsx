"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mark, NAVY, WHITE } from "@/components/brand/icons";
import { isMarket, tr, type Market } from "@/lib/i18n";
import { AlatiDugme, NalogStavka, SpremljeniStavka, TemaIzbor, useNeprocitane, useObjavaHref } from "@/components/nalog/NalogMeni";
import { NAV } from "./Header2";

import { T, TX } from "@/components/T";
const ikona = { viewBox: "0 0 24 24", width: 19, height: 19, fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
const stavka = "relative flex flex-1 flex-col items-center justify-end gap-0.5 pb-1.5 text-[10px] leading-none text-white no-underline";

/** Broj novih poruka ili spremljenih nekretnina u gornjem desnom uglu ikone. */
function Broj({ n }: { n: number }) {
  return <span className="absolute left-1/2 top-1 ml-1 flex h-3.5 min-w-3.5 items-center justify-center bg-navy px-0.5 text-[9px] font-bold text-white">{n}</span>;
}

/**
 * Fiksna svijetloplava traka na dnu ekrana na mobitelu (kao u aplikaciji), s bijelim ikonama:
 * Početna (znak Kvadratora), Poruke, Objavi, Spašeno i Opcije.
 * Prisutna je na svim stranicama (app/[m]/layout.tsx); "Početna" je istaknuta samo na početnoj.
 * Na računaru je nema, jer su te radnje u zaglavlju.
 */
export function MobileNav({ m }: { m: Market }) {
  const pathname = usePathname();
  const neprocitane = useNeprocitane();
  const objava = useObjavaHref();
  // početna: "/" ili "/ba", "/hr"… (adresa s oznakom tržišta)
  const dijelovi = pathname.split("/").filter(Boolean);
  const pocetna = dijelovi.length === 0 || (dijelovi.length === 1 && isMarket(dijelovi[0]));
  return (
    <>
      {/* razmak da traka ne prekrije kraj stranice */}
      <div aria-hidden="true" className="h-[calc(51px+env(safe-area-inset-bottom))] md:hidden" />
      <nav
        aria-label="Brza navigacija"
        className="fixed inset-x-0 bottom-0 z-30 flex h-[calc(51px+env(safe-area-inset-bottom))] items-stretch bg-[#3399cc] pb-[env(safe-area-inset-bottom)] text-white shadow-[0_-4px_16px_rgba(0,51,102,0.12)] md:hidden"
      >
        <Link href="/" aria-current={pocetna ? "page" : undefined} className={stavka}>
          {/* znak Kvadratora: bijeli zidovi, tamnoplavi pod */}
          <Mark height={19} width={18} colors={[WHITE, WHITE, NAVY]} />
          <span className={pocetna ? "font-bold" : undefined}><T>Početna</T></span>
        </Link>
        <Link href="/poruke" aria-label={`${tr(m, "Poruke")}${neprocitane ? `, ${neprocitane}` : ""}`} className={stavka}>
          <svg {...ikona}>
            <path d="M4 5h16v11H9l-5 4z" />
          </svg>
          {neprocitane > 0 && <Broj n={neprocitane} />}
          <T>Poruke</T>
        </Link>
        {/* objava oglasa je glavna radnja, zato je istaknuta u sredini */}
        <a href={objava} className={stavka}>
          <span className="flex h-[29px] w-[29px] items-center justify-center bg-navy text-white">
            <svg {...ikona} width={18} height={18} strokeWidth={2.4}>
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
          <T>Objavi</T>
        </a>
        <a href="#" aria-label={tr(m, "Spašeno, 3 nekretnine")} className={stavka}>
          <svg {...ikona}>
            <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z" />
          </svg>
          <Broj n={3} />
          <TX>{tr(m, "Spašeno")}</TX>
        </a>
        {/* opcije otvaraju meni prema gore: rubrike i prijava */}
        <details className="group relative flex flex-1">
          <summary className={`${stavka} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
            <svg {...ikona}>
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <T>Opcije</T>
          </summary>
          <div className="absolute bottom-[calc(100%+8px)] right-2 flex w-56 flex-col bg-white p-2 shadow-[0_-12px_36px_rgba(0,51,102,0.2)]">
            {[...NAV, { href: "/mapa", label: "Pretraga na mapi" }].map((n) => (
              <Link key={n.label} href={n.href} className="px-3 py-2.5 text-[15px] text-navy no-underline hover:bg-ice">
                <T>{n.label}</T>
              </Link>
            ))}
            <SpremljeniStavka className="px-3 py-2.5 text-[15px] text-navy no-underline hover:bg-ice" />
            <AlatiDugme className="px-3 py-2.5 text-[15px] text-navy no-underline hover:bg-ice" />
            <NalogStavka className="px-3 py-2.5 text-[15px] text-navy no-underline hover:bg-ice" />
            <TemaIzbor className="flex items-center justify-between gap-2 border-t border-line-soft px-3 pb-1 pt-2.5 text-[15px] text-navy" />
          </div>
        </details>
      </nav>
    </>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId } from "react";
import { useZatvaranjeMenija } from "@/lib/useZatvaranjeMenija";
import { odjava, spremljeniKorisnika, stanjeKredita } from "@/lib/auth/demo";
import { useNalog } from "@/lib/auth/useNalog";
import { brojNeprocitanih } from "@/lib/poruke";
import { imaAlate, jeInterni } from "@/lib/korisnici";
import { fmtKrediti, novcanik } from "@/lib/krediti";
import { JezikLista } from "@/components/home2/RegionSelect";
import { JEZIK_INFO, jezik } from "@/lib/i18n";
import { useTr, useTrziste } from "@/lib/useTrziste";
import { KorisnikAvatar } from "./KorisnikAvatar";
import { Novcic } from "./Krediti";
import { postaviTemu, useTema, type Tema } from "@/lib/tema";

/** Zaglavlje na računaru: "Prijava" ili ime prijavljenog korisnika s menijem (alati, profil, jezik, panel, odjava). */
export function NalogMeni() {
  const s = useNalog();
  const zatvaranje = useZatvaranjeMenija().props;
  const router = useRouter();
  const t = useTr();
  const m = useTrziste();
  const k = s?.korisnik;
  if (!k)
    return (
      <Link href="/prijava" className="inline-flex min-h-11 items-center px-1.5 no-underline hover:underline">
        {t("Prijava")}
      </Link>
    );
  return (
    // meni se zatvori 1 s nakon što miš ode s njega
    <details className="relative" {...zatvaranje}>
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 px-1.5 [&::-webkit-details-marker]:hidden">
        {/* profilna slika, logo firme ili zadani avatar; ime je odmah desno, pa slika nema alt tekst */}
        <KorisnikAvatar slika={k.slika} logo={s.firma?.logo?.src} ime="" velicina={32} />
        <span className="max-w-[160px] truncate">{k.ime.split(" ")[0]}</span>
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
          <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" />
        </svg>
      </summary>
      <div className="absolute right-0 top-[52px] z-30 flex w-56 flex-col bg-white p-2 shadow-[0_18px_44px_rgba(0,51,102,0.2)]">
        {imaAlate(k.sifra) && (
          <Link href="/alati" className="px-3 py-2.5 no-underline hover:bg-ice">
            {t("Alati")}
          </Link>
        )}
        <Link href="/poruke" className="px-3 py-2.5 no-underline hover:bg-ice">
          {t("Poruke")}
        </Link>
        <Link href="/moj-profil" className="px-3 py-2.5 no-underline hover:bg-ice">
          {t("Moj profil")}
        </Link>
        {/* jezik prikaza: otvara listu od pet jezika, trenutni je označen */}
        <details className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-2.5 hover:bg-ice [&::-webkit-details-marker]:hidden">
            <span>{t("Jezik")}</span>
            <span className="flex items-center gap-1 text-[14px] text-muted">
              {JEZIK_INFO[jezik(m)].naziv}
              <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" className="transition-transform group-open:rotate-180">
                <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" />
              </svg>
            </span>
          </summary>
          <div className="border-l-2 border-sky ml-3">
            <JezikLista className="border-0 bg-transparent px-3 py-2 text-left text-[15px] text-navy hover:bg-ice" />
          </div>
        </details>
        <TemaIzbor />
        {jeInterni(k.sifra) && (
          <Link href="/panel" className="px-3 py-2.5 no-underline hover:bg-ice">
            {t("Kontrolni panel")}
          </Link>
        )}
        <button
          type="button"
          className="border-0 bg-transparent px-3 py-2.5 text-left text-[16px] text-navy hover:bg-ice"
          onClick={() => {
            odjava();
            router.push("/");
          }}
        >
          {t("Odjava")}
        </button>
      </div>
    </details>
  );
}

/**
 * Izbor svijetle ili tamne teme sajta: dva dugmeta jedno do drugog, izabrano je ispunjeno.
 * U menijima s naslovom "Tema" (className za red), u podnožju bez njega (naslov je pored, kao kod jezika).
 */
export function TemaIzbor({ className = "flex items-center justify-between gap-2 px-3 py-2", naslov = true }: { className?: string; naslov?: boolean }) {
  const t = useTr();
  const tema = useTema();
  const id = useId();
  const opcije: [Tema, string][] = [
    ["svijetla", "Svijetla"],
    ["tamna", "Tamna"],
  ];
  return (
    <div className={className}>
      <span id={id} className={naslov ? undefined : "sr-only"}>
        {t("Tema")}
      </span>
      <div role="group" aria-labelledby={id} className="flex border border-sky bg-white">
        {opcije.map(([v, naziv]) => (
          <button
            key={v}
            type="button"
            aria-pressed={tema === v}
            onClick={() => postaviTemu(v)}
            className={`flex items-center gap-1 border-0 px-2 py-1 text-[13px] ${tema === v ? "bg-navy text-white" : "bg-transparent text-navy hover:bg-ice"}`}
          >
            {v === "svijetla" ? (
              <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
                <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" stroke="currentColor" strokeWidth="2" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
                <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              </svg>
            )}
            {t(naziv)}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Stavka u mobilnim menijima: "Prijava" ili "Moj profil". */
export function NalogStavka({ className }: { className: string }) {
  const k = useNalog()?.korisnik;
  const t = useTr();
  return (
    <Link href={k ? "/moj-profil" : "/prijava"} className={className}>
      {t(k ? "Moj profil" : "Prijava")}
    </Link>
  );
}

/** Link "Alati" (dugme u zaglavlju ispred "Objavi oglas" i stavka u mobilnim menijima), samo za prijavljene korisnike koji imaju alate. */
export function AlatiDugme({ className }: { className: string }) {
  const k = useNalog()?.korisnik;
  const t = useTr();
  if (!k || !imaAlate(k.sifra)) return null;
  return (
    <Link href="/alati" className={className}>
      {t("Alati")}
    </Link>
  );
}

/** Stanje kredita u zaglavlju (vodi na Alati → Krediti). */
export function KreditiZnacka() {
  const s = useNalog();
  const k = s?.korisnik;
  if (!s || !k || !imaAlate(k.sifra)) return null;
  const n = stanjeKredita(s.baza, novcanik(k));
  return (
    <Link
      href="/alati?tab=krediti"
      title="Krediti"
      aria-label={`Stanje kredita: ${fmtKrediti(n)}`}
      className="inline-flex min-h-11 items-center gap-1.5 border border-sky bg-ice px-3 text-[15px] font-bold text-navy no-underline hover:border-navy"
    >
      <Novcic size={20} />
      {n.toLocaleString("de-DE")}
    </Link>
  );
}

/** Stavka "Krediti" sa stanjem, za mobilni meni (vodi na Alati → Krediti). */
export function KreditiStavka({ className }: { className: string }) {
  const s = useNalog();
  const k = s?.korisnik;
  const t = useTr();
  if (!s || !k || !imaAlate(k.sifra)) return null;
  const n = stanjeKredita(s.baza, novcanik(k));
  return (
    <Link href="/alati?tab=krediti" className={className}>
      {t("Krediti")} ({n.toLocaleString("de-DE")})
    </Link>
  );
}

/** Srce u zaglavlju: broj spremljenih oglasa, vodi na stranicu Spremljeni oglasi. */
export function SpremljeniIkona({ children }: { children: React.ReactNode }) {
  const s = useNalog();
  const k = s?.korisnik;
  const n = s && k ? spremljeniKorisnika(s.baza, k.id).length : 0;
  const t = useTr();
  return (
    <Link href="/spremljeni" aria-label={`${t("Spremljeni oglasi")}${n ? `, ${n}` : ""}`} title={t("Spremljeni oglasi")} className="relative flex h-[42px] w-[42px] items-center justify-center">
      {children}
      {n > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center bg-navy text-[11px] font-bold text-white">{n}</span>}
    </Link>
  );
}

/** Stavka "Spremljeni oglasi" u mobilnim menijima (samo za prijavljene). */
export function SpremljeniStavka({ className }: { className: string }) {
  const s = useNalog();
  const k = s?.korisnik;
  const t = useTr();
  if (!s || !k) return null;
  const n = spremljeniKorisnika(s.baza, k.id).length;
  return (
    <Link href="/spremljeni" className={className}>
      {t("Spremljeni oglasi")}{n ? ` (${n})` : ""}
    </Link>
  );
}

/** Adresa za objavu oglasa: prijavljeni idu na obrazac u pet koraka, neregistrovani na stranicu koja objašnjava besplatnu objavu. */
export function useObjavaHref() {
  return useNalog()?.korisnik ? "/novi-oglas" : "/objavi-oglas";
}

/** Dugme za objavu u zaglavlju: neregistrovanima "Objavi besplatno oglas" (vodi na objašnjenje), prijavljenima "Objavi oglas". */
export function ObjaviDugme({ className }: { className: string }) {
  const k = useNalog()?.korisnik;
  const t = useTr();
  if (k)
    return (
      <Link href="/novi-oglas" className={className}>
        {t("Objavi oglas")}
      </Link>
    );
  return (
    <Link href="/objavi-oglas" className={className}>
      {/* na mobitelu kraće, da dugme ostane u jednom redu pored loga */}
      <span className="md:hidden">{t("Objavi besplatno")}</span>
      <span className="hidden md:inline">{t("Objavi besplatno oglas")}</span>
    </Link>
  );
}

/** Ikona poruka u zaglavlju (samo za prijavljene): broj razgovora s nepročitanim porukama, vodi na stranicu Poruke. */
export function PorukeIkona({ children }: { children: React.ReactNode }) {
  const s = useNalog();
  const k = s?.korisnik;
  const n = s && k ? brojNeprocitanih(s.baza, k) : 0;
  const t = useTr();
  if (!k) return null;
  return (
    <Link href="/poruke" aria-label={`${t("Poruke")}${n ? `, ${n} ${t("nepročitano")}` : ""}`} title={t("Poruke")} className="relative flex h-[42px] w-[42px] items-center justify-center">
      {children}
      {n > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center bg-navy text-[11px] font-bold text-white">{n}</span>}
    </Link>
  );
}

/** Broj razgovora s nepročitanim porukama prijavljenog korisnika (0 za neprijavljene). */
/** Broj spremljenih oglasa prijavljenog korisnika (0 bez prijave). */
export function useSpremljenih() {
  const s = useNalog();
  return s?.korisnik ? spremljeniKorisnika(s.baza, s.korisnik.id).length : 0;
}

export function useNeprocitane() {
  const s = useNalog();
  return s?.korisnik ? brojNeprocitanih(s.baza, s.korisnik) : 0;
}

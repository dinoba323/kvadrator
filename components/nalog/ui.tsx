"use client";

import { useEffect, useRef, useState, type InputHTMLAttributes, type ReactNode } from "react";

import Link from "next/link";
import { T } from "@/components/T";
import { useTr } from "@/lib/useTrziste";

/** Tekst na izabranom jeziku; ReactNode (npr. tekst s linkom) ostaje kako jeste. */
function useTekst() {
  const t = useTr();
  return (x: ReactNode) => (typeof x === "string" ? t(x) : x);
}

/** Naslov stranice u tankom zlatnom okviru, isti stil kao na stranicama kategorija (npr. Stanovi). */
export function NaslovStranice({ naslov, href, opis, logo, children }: { naslov: string; /** naslov vodi na javnu stranicu (npr. firme) */ href?: string; opis?: ReactNode; logo?: ReactNode; children?: ReactNode }) {
  const tx = useTekst();
  return (
    <div className="max-w-[1920px] px-4 pb-4 pt-4 md:px-8 md:pb-6 md:pt-6">
      <div className="flex flex-wrap items-center gap-3 border border-[#c9a659] bg-[#fdf9ef] px-4 py-3 shadow-[0_2px_12px_rgba(201,166,89,0.18)] md:px-6 md:py-4">
        <div className="mr-auto flex flex-wrap items-center gap-x-6 gap-y-3">
          <div>
            <h1 className="m-0 text-[24px] font-normal leading-[1.15] text-[#333333] md:text-[32px]">
              {href ? (
                <Link href={href} className="text-inherit underline-offset-4 hover:underline" title={tx("Javna stranica firme") as string}>
                  {tx(naslov)}
                </Link>
              ) : (
                tx(naslov)
              )}
            </h1>
            {opis && <div className="m-0 mt-1 text-[14px] text-muted md:text-[15px]">{tx(opis)}</div>}
          </div>
          {logo}
        </div>
        {children}
      </div>
    </div>
  );
}

/** Bijela kartica s tankim plavim okvirom (obrasci prijave, registracije, sekcije profila). */
export function Kartica({ naslov, children, className = "" }: { naslov?: string; children: ReactNode; className?: string }) {
  const tx = useTekst();
  return (
    <section className={`flex flex-col gap-4 border border-sky bg-white p-5 md:p-7 ${className}`}>
      {naslov && <h2 className="h-display m-0 text-[20px] leading-tight md:text-[22px]">{tx(naslov)}</h2>}
      {children}
    </section>
  );
}

/**
 * Popup (prozor iznad stranice), u stilu kartica profila. Koristi <dialog>: Esc i klik na × zatvaraju,
 * fokus ostaje unutar prozora. Prikazuje se dok je komponenta na stranici.
 */
export function Dijalog({ naslov, opis, zatvori, children, siroki = false }: { naslov: string; opis?: ReactNode; zatvori: () => void; children: ReactNode; /** širi prozor za duže obrasce */ siroki?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const tx = useTekst();
  useEffect(() => {
    const d = ref.current;
    // bez zatvaranja u čišćenju: close() bi pokrenuo onClose i odmah ugasio prozor (Strict Mode)
    if (d && !d.open) d.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      onClose={zatvori}
      aria-labelledby="dijalog-naslov"
      className={`m-auto max-h-[calc(100dvh-24px)] ${siroki ? "w-[min(900px,calc(100vw-24px))]" : "w-[min(640px,calc(100vw-24px))]"} border border-sky bg-white p-0 text-ink backdrop:bg-[#003366]/45`}
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-sky bg-white px-5 py-4 md:px-7">
        <div>
          <h2 id="dijalog-naslov" className="h-display m-0 text-[20px] leading-tight md:text-[22px]">
            {tx(naslov)}
          </h2>
          {opis && <p className="m-0 mt-1 text-[14px] text-muted">{tx(opis)}</p>}
        </div>
        <button type="button" onClick={zatvori} aria-label={tx("Zatvori") as string} className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-sky bg-white text-[22px] leading-none text-navy hover:bg-ice">
          ×
        </button>
      </div>
      <div className="flex flex-col gap-4 p-5 md:p-7">{children}</div>
    </dialog>
  );
}

/** Oko (lozinka se vidi) ili prekriženo oko (lozinka je skrivena). */
function Oko({ precrtano }: { precrtano: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
      {precrtano && <path d="M4 4l16 16" />}
    </svg>
  );
}

/** Polje obrasca; polje za lozinku ima dugme s okom kojim se lozinka prikazuje ili skriva. */
export function Polje({ label, id, pomoc, type, placeholder, ...rest }: { label: string; id: string; pomoc?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const [vidi, setVidi] = useState(false);
  const lozinka = type === "password";
  const t = useTr();
  const ph = placeholder ? t(placeholder) : undefined;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-bold">
        {t(label)}
      </label>
      {lozinka ? (
        <div className="relative">
          <input id={id} type={vidi ? "text" : "password"} className="field pl-3 pr-12" placeholder={ph} {...rest} />
          <button
            type="button"
            onClick={() => setVidi((v) => !v)}
            aria-label={t(vidi ? "Sakrij lozinku" : "Prikaži lozinku")}
            aria-pressed={vidi}
            aria-controls={id}
            title={t(vidi ? "Sakrij lozinku" : "Prikaži lozinku")}
            className="absolute inset-y-0 right-0 flex w-12 items-center justify-center border-0 bg-transparent text-field hover:text-navy"
          >
            <Oko precrtano={!vidi} />
          </button>
        </div>
      ) : (
        <input id={id} type={type} className="field px-3" placeholder={ph} {...rest} />
      )}
      {pomoc && <span className="text-[13px] text-muted">{t(pomoc)}</span>}
    </div>
  );
}

/** Obavještenje u boji vrste (greška, uspjeh, info); `linija={false}` bez debele linije lijevo (npr. uz polja obrasca). */
export function Poruka({ tip = "greska", linija = true, children }: { tip?: "greska" | "uspjeh" | "info"; linija?: boolean; children: ReactNode }) {
  const tx = useTekst();
  const boje = {
    greska: "border-[#c0392b] bg-[#fdf0ee] text-[#8e2a1f]",
    uspjeh: "border-[#2e8b57] bg-[#eef8f2] text-[#1e5e3a]",
    info: "border-blue bg-ice text-navy",
  }[tip];
  return (
    <p role={tip === "greska" ? "alert" : "status"} className={`m-0 ${linija ? "border-l-4" : ""} px-3 py-2.5 text-[14px] ${boje}`}>
      {tx(children)}
    </p>
  );
}

/** Napomena da je ovo demo bez prave baze. */
export function DemoNapomena({ children }: { children: ReactNode }) {
  const tx = useTekst();
  return <p className="m-0 border border-dashed border-band-line bg-band px-3 py-2 text-[13px] text-muted">{tx(children)}</p>;
}

export function Ucitavanje() {
  return <p className="m-0 px-4 py-10 text-center text-muted md:px-8"><T>Učitavanje…</T></p>;
}

export function Brava({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export function Kvacica({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/** Sekundarno dugme: bijelo s tamnoplavim okvirom. */
export const btnSek =
  "inline-flex min-h-11 items-center justify-center gap-2 border border-navy bg-white px-4 text-[15px] text-navy no-underline hover:bg-ice disabled:cursor-not-allowed disabled:opacity-50";
/** Malo dugme u tabelama. */
export const btnMalo =
  "inline-flex min-h-9 items-center justify-center border border-sky bg-white px-3 text-[14px] text-navy no-underline hover:bg-ice disabled:cursor-not-allowed disabled:opacity-50";
export const selectCls = "h-11 cursor-pointer border border-field bg-white px-2 text-[15px] text-navy";

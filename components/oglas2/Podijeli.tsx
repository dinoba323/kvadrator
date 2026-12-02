"use client";

import { useState } from "react";
import { useTr } from "@/lib/useTrziste";
import { TX } from "@/components/T";

const ikona = { viewBox: "0 0 24 24", width: 20, height: 20, "aria-hidden": true } as const;

/**
 * Dugmad za dijeljenje: Facebook, WhatsApp, Viber i kopiranje linka. Obični linkovi tih mreža
 * (bez API-ja, naloga i troškova). Bez `url` dijeli se adresa trenutne stranice.
 */
export function Podijeli({ url, tekst, naslov = "Podijeli" }: { url?: string; tekst: string; naslov?: string }) {
  const tj = useTr();
  const [kopirano, setKopirano] = useState(false);
  const adresa = () => url ?? window.location.href.split("#")[0];
  const otvori = (href: string) => window.open(href, "_blank", "noopener,width=640,height=560");
  const dugme = "flex h-11 w-11 items-center justify-center border border-sky bg-white hover:bg-ice";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-[14px] text-muted">{naslov}:</span>
      <button type="button" aria-label={tj("Podijeli na Facebooku")} title="Facebook" className={dugme} onClick={() => otvori(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(adresa())}`)}>
        <svg {...ikona}>
          <path fill="#1877F2" d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z" />
        </svg>
      </button>
      <button type="button" aria-label={tj("Podijeli na WhatsAppu")} title="WhatsApp" className={dugme} onClick={() => otvori(`https://wa.me/?text=${encodeURIComponent(`${tekst} ${adresa()}`)}`)}>
        <svg {...ikona}>
          <path fill="#25D366" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" />
          <path fill="#fff" d="M17.2 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1a7.6 7.6 0 0 1-3.8-3.3c-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.4 13.4 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.7a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3z" />
        </svg>
      </button>
      <button type="button" aria-label={tj("Podijeli na Viberu")} title="Viber" className={dugme} onClick={() => (window.location.href = `viber://forward?text=${encodeURIComponent(`${tekst} ${adresa()}`)}`)}>
        <svg {...ikona}>
          <path fill="#7360F2" d="M12 1.5C6 1.5 2.5 4.4 2.5 10.6c0 3.2 1 5.4 2.9 6.7V22l3.4-2.9c1 .2 2.1.3 3.2.3 6 0 9.5-2.9 9.5-8.8S18 1.5 12 1.5z" />
          <path fill="#fff" d="M15.6 14.9c-.5.6-1.4.8-2.1.5a11 11 0 0 1-5.2-5.1c-.3-.7-.1-1.6.5-2.1.4-.3.9-.3 1.2.1l.9 1.3c.2.3.2.8-.1 1.1l-.4.3a6.6 6.6 0 0 0 2.6 2.6l.3-.4c.3-.3.8-.3 1.1-.1l1.3.9c.3.2.4.6.1 1z" />
        </svg>
      </button>
      <button
        type="button"
        className="flex h-11 items-center border border-sky bg-white px-3 text-[14px] text-navy hover:bg-ice"
        onClick={() => navigator.clipboard?.writeText(adresa()).then(() => setKopirano(true))}
      >
        <TX>{kopirano ? "Link kopiran" : "Kopiraj link"}</TX>
      </button>
    </div>
  );
}

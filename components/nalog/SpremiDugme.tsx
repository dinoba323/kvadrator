"use client";

import { useTr } from "@/lib/useTrziste";
import { useSpremi, type ZaSpremanje } from "./spremanje";

/** Dugme "Spremi oglas" na stranici oglasa (isto spremanje kao srce na karticama). */
export function SpremiDugme({ o }: { o: ZaSpremanje }) {
  const { saved, prebaci } = useSpremi(o);
  const t = useTr();
  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={prebaci}
      className={`flex h-11 w-full items-center justify-center gap-2 border text-[15px] ${saved ? "border-blue bg-ice text-navy" : "border-sky bg-white text-navy hover:bg-ice"}`}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className={saved ? "text-blue" : undefined}>
        <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
      {t(saved ? "Spremljeno" : "Spremi oglas")}
    </button>
  );
}

/**
 * Srce (bez podloge, sa sjenom zbog svijetlih fotografija) u gornjem desnom uglu kartice (roditelj mora imati `relative`). Ne smije biti unutar linka:
 * kartica koja je cijela link stavlja srce pored linka.
 */
export function SrceDugme({ o, mali = false, className = "right-3 top-3" }: { o: ZaSpremanje; mali?: boolean; className?: string }) {
  const { saved, prebaci } = useSpremi(o);
  const t = useTr();
  const v = mali ? 20 : 24;
  return (
    <button
      type="button"
      aria-label={t(saved ? "Ukloni iz spremljenih" : "Spremi oglas")}
      aria-pressed={saved}
      title={t(saved ? "Ukloni iz spremljenih" : "Spremi oglas")}
      onClick={prebaci}
      className={`absolute z-20 flex items-center justify-center border-0 bg-transparent p-0 drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)] transition-transform hover:scale-110 motion-reduce:transition-none ${mali ? "h-7 w-7" : "h-9 w-9"} ${saved ? "text-blue" : "text-white/80 hover:text-white"} ${className}`}
    >
      <svg viewBox="0 0 24 24" width={v} height={v} aria-hidden="true">
        <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

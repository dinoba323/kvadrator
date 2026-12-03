"use client";

import { useTr } from "@/lib/useTrziste";

/** Tekst sučelja na izabranom jeziku (rječnik u lib/jezikStrani.ts za engleski i njemački, lib/i18n.ts za ostale). */
export function T({ children }: { children: string }) {
  const t = useTr();
  return <>{t(children)}</>;
}

/** Kao <T>, ali prima bilo šta: tekst se prevodi, a broj ili element ostaje kako jeste (za podatke iz koda). */
export function TX({ children }: { children?: React.ReactNode }) {
  const t = useTr();
  return <>{typeof children === "string" ? t(children) : children}</>;
}

/**
 * Rečenica s brojevima ili imenima: prevodi se predložak, pa se umetnu vrijednosti (tekstualne vrijednosti se i same prevode).
 * Primjer: <TF s="{a} od {b} oglasa" v={{ a: 3, b: 10 }} /> -> "3 of 10 listings" na engleskom.
 */
export function TF({ s, v }: { s: string; v: Record<string, string | number> }) {
  const t = useTr();
  return <>{t(s).replace(/\{(\w+)\}/g, (_, k: string) => (typeof v[k] === "string" ? t(v[k] as string) : String(v[k] ?? "")))}</>;
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { tr, zemlja, type Market } from "@/lib/i18n";
import { posaljiUpit } from "@/lib/auth/demo";
import { useNalog } from "@/lib/auth/useNalog";
import type { PhotoKey } from "@/lib/photos";
import { primalacOglasa } from "@/lib/poruke";

import { T, TF, TX } from "@/components/T";
import { useTr } from "@/lib/useTrziste";
const QUESTIONS = ["Je li još dostupno?", "Mogu li pogledati ovu sedmicu?", "Može li cijena malo niže?", "Pošaljite mi više fotografija."];

/** Podaci oglasa koji se kopiraju u upit (oglas se kasnije može promijeniti ili ukloniti). */
export type OglasZaUpit = { slug: string; naslov: string; mjesto: string; cijena: string; foto?: PhotoKey; privatni: boolean };

/**
 * Kontakt bez puno kucanja: poziv i WhatsApp jednim klikom, a upit se sastavi odabirom gotovog pitanja.
 * Upit ide u Poruke oglašivača (i u Alati → Upiti, uz oglas). Prijavljeni kupac odgovor dobija u svoje Poruke;
 * posjetilac bez naloga ostavlja broj telefona ili e-mail.
 */
export function QuickContact({ m, phone, whatsapp, subject, oglas }: { m: Market; phone: string; whatsapp: string; subject: string; oglas?: OglasZaUpit }) {
  const tj = useTr();
  const s = useNalog();
  const k = s?.korisnik ?? null;
  const QS = QUESTIONS.map((x) => tr(m, x));
  const [q, setQ] = useState(QS[0]);
  const [tekst, setTekst] = useState(QS[0]);
  const [contact, setContact] = useState("");
  const [greska, setGreska] = useState("");
  const [poslan, setPoslan] = useState<{ razgovorId: string; kontakt: string } | null>(null);
  // wa.me traži međunarodni broj bez "+" i bez vodeće nule: "061 234 567" -> "38761234567" (pozivni broj države tržišta)
  const brojevi = whatsapp.replace(/\D/g, "");
  const pozivni = { ba: "387", hr: "385", rs: "381", me: "382" }[zemlja(m)];
  const waBroj = whatsapp.trim().startsWith("+") || brojevi.startsWith("00") ? brojevi.replace(/^00/, "") : `${pozivni}${brojevi.replace(/^0/, "")}`;
  const wa = `https://wa.me/${waBroj}?text=${encodeURIComponent(`Pozdrav, javljam se za oglas „${subject}“. ${tekst}`)}`;

  const primalac = s && oglas ? primalacOglasa(s.baza, oglas.slug, oglas.privatni) : null;
  // oglas prijavljenog korisnika ili njegove firme: upiti mu stižu, ne šalje ih sam sebi
  const svoj = !!(k && primalac && (primalac.vlasnikId === k.id || (primalac.firmaId && primalac.firmaId === k.firmaId)));

  const posalji = () => {
    if (!oglas || !primalac) {
      // bez primaoca u bazi (npr. nalog obrisan): samo potvrda, kao do sada
      if (contact.trim() || k) setPoslan({ razgovorId: "", kontakt: contact.trim() });
      return;
    }
    const rez = posaljiUpit({
      oglas: { slug: oglas.slug, naslov: oglas.naslov, mjesto: oglas.mjesto, cijena: oglas.cijena, href: `/oglas/${oglas.slug}`, foto: oglas.foto },
      ...primalac,
      kupacId: k?.id ?? null,
      kupacIme: k?.ime ?? "Posjetilac",
      kupacKontakt: k ? k.telefon || k.email : contact,
      tekst,
    });
    if (!rez.ok) return setGreska(rez.greska);
    setGreska("");
    setPoslan({ razgovorId: rez.data.id, kontakt: k ? "" : contact.trim() });
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-2">
        <a href={`tel:${phone.replace(/\s/g, "")}`} className="btn-primary min-h-[52px] text-base">
          <T>Pozovi</T>
        </a>
        <a href={wa} target="_blank" rel="noopener" className="h-display flex min-h-[52px] items-center justify-center bg-[#1f8f4e] text-base text-white no-underline">
          WhatsApp
        </a>
      </div>
      <p className="m-0 text-center text-sm text-muted"><TX>{phone}</TX></p>

      <div className="mt-1 flex flex-col gap-2 border-t border-line-soft pt-4">
        <span className="h-display text-base"><T>Ili pošaljite poruku</T></span>
        {svoj ? (
          <p className="m-0 bg-ice p-3 text-[15px]">
            <T>Ovo je vaš oglas.</T>{" "}
            <Link href="/alati?tab=upiti">
              <T>Upiti kupaca su u Alati → Upiti.</T>
            </Link>
          </p>
        ) : poslan ? (
          <div className="flex flex-col gap-2 bg-ice p-3 text-[15px]" role="status">
            {poslan.kontakt ? (
              <>
                <p className="m-0">
                  <TF s="Poruka je poslana. Oglašivač će vam se javiti na {a}." v={{ a: poslan.kontakt }} />
                </p>
                <p className="m-0 text-[14px] text-muted">
                  <Link href="/prijava">
                    <T>Prijavite se</T>
                  </Link>{" "}
                  <T>da odgovore dobijate u Poruke na Kvadratoru.</T>
                </p>
              </>
            ) : (
              <>
                <p className="m-0">
                  <T>Poruka je poslana. Odgovor oglašivača stiže u vaše Poruke.</T>
                </p>
                {poslan.razgovorId && (
                  <Link href={`/poruke?r=${poslan.razgovorId}`} className="font-bold">
                    <T>Otvori razgovor</T> ›
                  </Link>
                )}
              </>
            )}
          </div>
        ) : (
          <form
            className="m-0 flex flex-col gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              posalji();
            }}
          >
            <div role="group" aria-label={tj("Odaberite pitanje")} className="flex flex-wrap gap-1.5">
              {QS.map((x) => (
                <button
                  key={x}
                  type="button"
                  aria-pressed={q === x}
                  onClick={() => {
                    setQ(x);
                    setTekst(x);
                  }}
                  className={`  border px-3 py-2 text-left text-sm ${q === x ? "border-navy bg-navy text-white" : "border-sky bg-white text-navy"}`}
                >
                  <TX>{x}</TX>
                </button>
              ))}
            </div>
            <label htmlFor="qc-poruka" className="mt-1 text-sm font-bold">
              <T>Poruka</T>
            </label>
            <textarea
              id="qc-poruka"
              rows={3}
              required
              value={tekst}
              onChange={(e) => setTekst(e.target.value)}
              className="resize-y border border-[#9fb6cc] bg-white px-3 py-2.5 text-base text-navy"
            />
            {k ? (
              <p className="m-0 text-[14px] text-muted">
                <TF s="Šaljete kao {a}. Odgovor stiže u vaše Poruke." v={{ a: k.ime }} />
              </p>
            ) : (
              <>
                <label htmlFor="qc-kontakt" className="mt-1 text-sm font-bold">
                  <T>Vaš broj telefona ili e-mail</T>
                </label>
                <input
                  id="qc-kontakt"
                  type="text"
                  inputMode="email"
                  autoComplete="tel"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={tj("npr. 061 123 456")}
                  className="h-[50px] border border-[#9fb6cc] bg-white px-3 text-base text-navy"
                />
              </>
            )}
            {greska && (
              <p className="m-0 border-l-4 border-[#c0392b] bg-[#fdecea] px-3 py-2 text-[14px]" role="alert">
                <TX>{greska}</TX>
              </p>
            )}
            <button type="submit" className="btn-primary h-[50px] text-base">
              <T>Pošalji poruku</T>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

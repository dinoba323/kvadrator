"use client";

import { useState } from "react";
import { tr, zemlja, type Market } from "@/lib/i18n";

import { T, TX } from "@/components/T";
import { useTr } from "@/lib/useTrziste";
const QUESTIONS = ["Je li još dostupno?", "Mogu li pogledati ovu sedmicu?", "Može li cijena malo niže?", "Pošaljite mi više fotografija."];

/**
 * Kontakt bez puno kucanja: poziv i WhatsApp jednim klikom, a upit se sastavi odabirom gotovog pitanja
 * i upisom samo broja telefona ili e-maila. Slanje je demo (još nije povezano).
 */
export function QuickContact({ m, phone, whatsapp, subject }: { m: Market; phone: string; whatsapp: string; subject: string }) {
  const tj = useTr();
  const QS = QUESTIONS.map((x) => tr(m, x));
  const [q, setQ] = useState(QS[0]);
  const [contact, setContact] = useState("");
  const [sent, setSent] = useState(false);
  // wa.me traži međunarodni broj bez "+" i bez vodeće nule: "061 234 567" -> "38761234567" (pozivni broj države tržišta)
  const brojevi = whatsapp.replace(/\D/g, "");
  const pozivni = { ba: "387", hr: "385", rs: "381", me: "382" }[zemlja(m)];
  const waBroj = whatsapp.trim().startsWith("+") || brojevi.startsWith("00") ? brojevi.replace(/^00/, "") : `${pozivni}${brojevi.replace(/^0/, "")}`;
  const wa = `https://wa.me/${waBroj}?text=${encodeURIComponent(`Pozdrav, javljam se za oglas „${subject}“. ${q}`)}`;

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
        {sent ? (
          <p className="m-0 bg-ice p-3 text-[15px]" role="status">
            Poruka je poslana. Oglašivač će vam se javiti na {contact}.
          </p>
        ) : (
          <form
            className="m-0 flex flex-col gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (contact.trim()) setSent(true);
            }}
          >
            <div role="group" aria-label={tj("Odaberite pitanje")} className="flex flex-wrap gap-1.5">
              {QS.map((x) => (
                <button
                  key={x}
                  type="button"
                  aria-pressed={q === x}
                  onClick={() => setQ(x)}
                  className={`  border px-3 py-2 text-left text-sm ${q === x ? "border-navy bg-navy text-white" : "border-sky bg-white text-navy"}`}
                >
                  <TX>{x}</TX>
                </button>
              ))}
            </div>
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
              placeholder="npr. 061 123 456"
              className="h-[50px] border border-[#9fb6cc] bg-white px-3 text-base text-navy"
            />
            <button type="submit" className="btn-primary h-[50px] text-base">
              <T>Pošalji poruku</T>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

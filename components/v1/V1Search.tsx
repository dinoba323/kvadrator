"use client";

import { useState } from "react";

type Tab = "prodaja" | "najam" | "trazim";

const TABS: { id: Tab; label: string }[] = [
  { id: "prodaja", label: "Prodaja" },
  { id: "najam", label: "Najam" },
  { id: "trazim", label: "Tražim stan" },
];

const TYPES = ["Svi tipovi", "Garsonijera", "Jednosobni", "Dvosobni", "Trosobni", "Četverosobni i veći", "Penthouse"];
const CHIPS = ["Novogradnja", "Namješteno", "Lift", "Parking"];

/** Pretraga stanova iz prve verzije početne. */
export function V1Search() {
  const [tab, setTab] = useState<Tab>("prodaja");

  return (
    <div id="pretraga" aria-label="Pretraga stanova" className="overflow-hidden rounded-[20px] bg-white shadow-[0_24px_56px_rgba(0,30,60,0.35)]">
      <div role="tablist" aria-label="Vrsta pretrage" className="flex flex-wrap bg-ice">
        {TABS.map((t) => {
          const selected = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setTab(t.id)}
              className={`h-display min-h-[58px] appearance-none border-0 px-[30px] text-base text-navy ${
                selected ? "bg-white shadow-[inset_0_3px_0_#3399cc]" : "bg-ice"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap items-end gap-4 p-6">
        <div className="flex flex-[2_1_240px] flex-col gap-1.5">
          <label htmlFor="f-lok" className="text-sm font-bold">Lokacija</label>
          <input id="f-lok" type="text" placeholder="Grad, općina ili kvart" className="field px-3" />
        </div>
        <div className="flex flex-[1_1_180px] flex-col gap-1.5">
          <label htmlFor="f-tip" className="text-sm font-bold">Tip stana</label>
          <select id="f-tip" className="field px-2">
            {TYPES.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-[1_1_150px] flex-col gap-1.5">
          <label htmlFor="f-cij" className="text-sm font-bold">{tab === "najam" ? "Cijena do (mjesečno)" : "Cijena do"}</label>
          <input id="f-cij" type="text" inputMode="numeric" placeholder="KM" className="field px-3" />
        </div>
        <div className="flex flex-[1_1_150px] flex-col gap-1.5">
          <label htmlFor="f-pov" className="text-sm font-bold">Površina od</label>
          <input id="f-pov" type="text" inputMode="numeric" placeholder="m²" className="field px-3" />
        </div>
        <button type="button" className="btn-primary h-[52px] flex-[1_1_160px] px-6 text-base">
          {tab === "trazim" ? "Objavi potražnju" : "Traži stanove"}
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 px-6 pb-[22px] text-sm text-muted">
        <span>Brzi filteri:</span>
        {CHIPS.map((ch) => (
          <a key={ch} href="#" className="rounded-full bg-ice px-3.5 py-1.5 no-underline">
            {ch}
          </a>
        ))}
        <a href="#" className="ml-auto font-bold">Napredna pretraga ›</a>
      </div>
    </div>
  );
}

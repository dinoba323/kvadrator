"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CategoryIcon } from "@/components/brand/CategoryIcon";
import { CornerMark, Diamond, SmartIcon } from "@/components/brand/icons";
import { Photo } from "@/components/Photo";
import { EXAMPLES, runQuery } from "@/lib/aiSearch";
import { CATS, getCategory, type CategoryId } from "@/lib/categories";
import { EUR_KM, fmt } from "@/lib/format";
import { OGLAS_PO_KATEGORIJI } from "@/lib/oglasPoKategoriji";

type Tab = "prodaja" | "najam" | "trazim";

const TABS: { id: Tab; label: string }[] = [
  { id: "prodaja", label: "Prodaja" },
  { id: "najam", label: "Najam" },
  { id: "trazim", label: "Tražim" },
];

/**
 * Kategorije, hero s pametnom pretragom i filterima te rezultati pametne pretrage.
 * Dijele stanje: odabrana kategorija mijenja polja filtera.
 */
export function HomeSearch() {
  const [cat, setCat] = useState<CategoryId>("stanovi");
  const [tab, setTab] = useState<Tab>("prodaja");
  const [q, setQ] = useState("");
  const [done, setDone] = useState("");

  const cur = getCategory(cat);
  const priceLabel =
    tab === "najam" ? (cat === "sobe" || cat === "garaze" ? "Najamnina do (€/mj.)" : "Cijena do (€/mj.)") : "Cijena do (€)";

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setDone(q.trim());
  };

  return (
    <>
      <section id="kategorije" className="relative overflow-hidden bg-white">
        <CornerMark width={300} height={338} style={{ right: -60, top: -70 }} colors={["#eaf4fb", "#eaf4fb", "#f6f1e9"]} />
        <div className="relative mx-auto max-w-[1280px] px-6 pb-10 pt-9">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 className="h-display m-0 text-[26px] leading-[1.2]">Što tražite?</h2>
            <span className="text-[15px] text-muted">Odaberite kategoriju – oglas te vrste otvara se u novoj kartici.</span>
          </div>
          <nav aria-label="Kategorije nekretnina" className="flex flex-wrap gap-3">
            {CATS.map((c) => {
              const selected = c.id === cat;
              return (
                <a
                  key={c.id}
                  href={OGLAS_PO_KATEGORIJI[c.id]}
                  target="_blank"
                  rel="noopener"
                  aria-current={selected ? "true" : undefined}
                  onClick={() => setCat(c.id)}
                  className={`cat flex no-underline max-w-[140px] flex-[1_1_104px] flex-col items-center gap-1.5 rounded-[18px] border-0 px-1.5 pb-3 pt-3.5 text-navy ${
                    selected ? "bg-sky shadow-[inset_0_-4px_0_#3399cc]" : "bg-ice"
                  }`}
                >
                  <CategoryIcon id={c.id} height={52} className="block w-auto" />
                  <span className="h-display text-center text-[13px] leading-[1.2]">{c.label}</span>
                  <span className="sr-only"> (otvara se u novoj kartici)</span>
                </a>
              );
            })}
          </nav>
        </div>
      </section>

      <section id="pretraga" className="relative overflow-hidden bg-navy">
        <Photo k="hero" alt="Dnevni boravak sa izlazom na balkon" className="absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: "linear-gradient(90deg,rgba(0,51,102,0.86) 0%,rgba(0,51,102,0.52) 50%,rgba(0,51,102,0.1) 100%)" }}
        />
        <div className="relative mx-auto max-w-[1280px] px-6 pb-[88px] pt-20">
          <p className="m-0 mb-3.5 text-sm uppercase tracking-[0.14em] text-sky">Oglasnik nekretnina za Jugoistočnu Evropu</p>
          <h1 className="h-display m-0 mb-3.5 max-w-[700px] text-[40px] leading-[1.08] text-white sm:text-[54px]">
            Pronađite svoj <span className="text-blue">kvadrat</span>.
          </h1>
          <p className="m-0 mb-8 max-w-[560px] text-[19px] leading-normal text-white">
            Stanovi, kuće, zemljišta i poslovni prostori za prodaju i najam u BiH, Hrvatskoj, Crnoj Gori i Srbiji.
          </p>

          <form onSubmit={submit} className="m-0 mb-5 max-w-[880px]">
            <div className="flex flex-wrap items-center gap-2.5 rounded-[20px] bg-white py-2.5 pl-5 pr-2.5 shadow-[0_18px_44px_rgba(0,30,60,0.3)]">
              <SmartIcon />
              <label htmlFor="ai-q" className="sr-only">
                Opišite što tražite
              </label>
              <input
                id="ai-q"
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Opišite što tražite, npr. trosoban stan u Sarajevu do 150.000 € s balkonom, mirna lokacija"
                className="h-[52px] min-w-0 flex-[1_1_320px] border-0 bg-transparent text-[17px] text-navy outline-none"
              />
              <button type="submit" className="btn-primary h-[52px] rounded-xl px-7 text-base">
                Pretraži pametno
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-2 text-sm text-sky">
              <span>Pokušajte:</span>
              {EXAMPLES.map((x) => (
                <button
                  key={x}
                  type="button"
                  onClick={() => {
                    setQ(x);
                    setDone(x);
                  }}
                  className="rounded-full border border-white/45 bg-white/15 px-3.5 py-1.5 text-sm text-white"
                >
                  {x.length > 44 ? x.slice(0, 42) + "…" : x}
                </button>
              ))}
            </div>
          </form>

          <p className="m-0 mb-3 text-sm text-sky">ili pretražite filterima:</p>
          <div aria-label="Pretraga nekretnina" className="overflow-hidden rounded-[20px] bg-white shadow-[0_24px_56px_rgba(0,30,60,0.35)]">
            <div role="tablist" aria-label="Vrsta oglasa" className="flex flex-wrap bg-ice">
              {TABS.map((t) => {
                const selected = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setTab(t.id)}
                    className={`h-display min-h-14 appearance-none border-0 px-7 text-base text-navy ${
                      selected ? "bg-white shadow-[inset_0_3px_0_#3399cc]" : "bg-ice"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
              <span className="ml-auto flex items-center px-[22px] text-sm text-muted">
                Kategorija: <b className="ml-1.5 text-navy">{cur.label}</b>
              </span>
            </div>
            <div className="flex flex-wrap items-end gap-4 px-[26px] pb-3.5 pt-[26px]">
              <div className="flex flex-[2_1_240px] flex-col gap-1.5">
                <label htmlFor="f-lok" className="text-sm font-bold">Lokacija</label>
                <input id="f-lok" type="text" placeholder="Grad, općina, kvart ili agencija" className="field" />
              </div>
              <div className="flex flex-[1.4_1_190px] flex-col gap-1.5">
                <label htmlFor="f-tip" className="text-sm font-bold">{cur.type}</label>
                <select id="f-tip" key={cur.id} className="field px-2.5">
                  {cur.types.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-[1_1_150px] flex-col gap-1.5">
                <label htmlFor="f-cij" className="text-sm font-bold">{priceLabel}</label>
                <input id="f-cij" type="text" inputMode="numeric" placeholder="€" className="field" />
              </div>
              <div className="flex flex-[1_1_150px] flex-col gap-1.5">
                <label htmlFor="f-pov" className="text-sm font-bold">{cur.area}</label>
                <input id="f-pov" type="text" inputMode="numeric" placeholder="m²" className="field" />
              </div>
              <button type="button" className="btn-primary h-[52px] flex-[1_1_180px] px-6 text-base">
                {tab === "trazim" ? "Objavi potražnju" : "Traži nekretnine"}
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 px-[26px] pb-[22px] text-sm text-muted">
              <span>Brzi filteri:</span>
              {cur.chips.map((ch) => (
                <a key={ch} href="#" className="rounded-full bg-ice px-3.5 py-1.5 no-underline">
                  {ch}
                </a>
              ))}
              <a href="#" className="ml-auto font-bold">Napredna pretraga ›</a>
            </div>
          </div>
        </div>
      </section>

      {done && <AiResults query={done} />}
    </>
  );
}

function AiResults({ query }: { query: string }) {
  const ai = runQuery(query);
  const note =
    ai.res.length === 0
      ? "Nema oglasa koji odgovaraju. Pokušajte ublažiti kriterije."
      : ai.res.some((r) => r.miss.length === 0)
        ? "Prvo su točna poklapanja, zatim bliski rezultati s navedenom razlikom."
        : "Nema točnih poklapanja – prikazani su najbliži rezultati s navedenom razlikom.";

  return (
    <section id="ai-rezultati" className="bg-ice px-6 pb-16 pt-14">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
          <h2 className="h-display m-0 text-[30px] leading-[1.2]">Rezultati pametne pretrage</h2>
          <span className="text-[15px] text-muted">{ai.res.length} rezultata</span>
        </div>
        <p className="m-0 mb-2.5 text-[15px] text-ink">
          Upit: <b>„{query}“</b>
        </p>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="text-[15px] font-bold">Razumio sam:</span>
          {ai.chips.map((c, i) => (
            <span key={i} className="inline-flex items-center gap-1.5 rounded-full border border-blue bg-white px-3.5 py-1.5 text-sm">
              <Diamond width={12} height={9} />
              <span className="text-muted">{c.k}</span>
              <b>{c.v}</b>
            </span>
          ))}
        </div>
        <p className="m-0 mb-7 text-sm text-muted">{note}</p>
        <div className="flex flex-wrap gap-6">
          {ai.res.map((r) => {
            const a = r.a;
            const exact = r.miss.length === 0;
            const najam = a.tx === "najam";
            return (
              <Link
                key={a.title + a.city}
                href={a.href ?? "#"}
                className="card flex min-w-[260px] flex-[1_1_270px] flex-col overflow-hidden rounded-[20px] bg-white text-navy no-underline shadow-[0_8px_24px_rgba(0,51,102,0.10)] lg:max-w-[calc(33.33%-16px)]"
              >
                <div className="relative flex h-[190px] items-center justify-center overflow-hidden bg-sky">
                  <Photo k={a.photo} alt="" />
                  <span
                    className={`absolute left-3.5 top-3.5 rounded-lg px-3 py-[5px] text-[13px] font-bold ${
                      exact ? "bg-navy text-white" : "bg-white text-navy"
                    }`}
                  >
                    {(exact ? "Poklapanje " : "Blizu · ") + r.score + "%"}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5 px-5 pb-[22px] pt-[18px]">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="h-display text-[25px]">{fmt(a.price) + (najam ? " €/mj." : " €")}</span>
                    {!najam && (
                      <span className="text-[13px] text-muted">≈ {fmt(Math.round((a.price * EUR_KM) / 100) * 100)} KM</span>
                    )}
                  </div>
                  <span className="text-base font-bold leading-[1.3]">{a.title}</span>
                  <span className="text-sm text-muted">
                    {a.hood}, {a.city}
                  </span>
                  <div className="mt-2 border-t border-line pt-3 text-sm font-bold text-ink">
                    {a.area} m²{a.rooms ? ` · ${a.rooms} sobe` : ""}
                    {a.floor ? ` · ${a.floor}. kat` : ""}
                  </div>
                  <div className="text-[13px] leading-[1.4] text-muted">
                    {exact
                      ? "Poklapa: " + r.why.join(", ")
                      : "Razlika: " + r.miss.join("; ") + (r.why.length ? " · Poklapa: " + r.why.join(", ") : "")}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        <p className="m-0 mt-7 text-[13px] text-muted">
          Demo: upit ovdje tumače jednostavna pravila u pregledniku nad deset primjera oglasa. U pravom sustavu to radi jezički
          model nad stvarnom bazom oglasa, a rezultate vraća pretraga, ne model.
        </p>
      </div>
    </section>
  );
}

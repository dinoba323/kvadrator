"use client";

import { useState } from "react";
import { T, TX } from "@/components/T";
import { MARKET_INFO, ZEMLJE, type Zemlja } from "@/lib/i18n";
import { DANA_NAKON_ISTEKA, istekao, konektoriSaStanjem, naStranici, oglasiIzvora, STATUSI_KONEKTORA, VRSTE_IZVORA, type StatusKonektora, type UzivoIzvor } from "@/lib/javneProdaje";
import { useTr } from "@/lib/useTrziste";
import { Kartica, selectCls } from "./ui";

const th = "border-b border-sky px-3 py-2.5 text-left text-[13px] font-bold uppercase tracking-wide text-muted";
const td = "border-b border-line-soft px-3 py-2.5 align-top text-[14px]";

const BOJA_STATUSA: Record<StatusKonektora, string> = {
  aktivan: "bg-[#e6f4ea] text-[#1e6b34]",
  upozorenje: "bg-[#fff4d6] text-[#7a5a00]",
  greska: "bg-[#fdf0ee] text-[#8e2a1f]",
  pauziran: "bg-[#eef1f4] text-muted",
};

/** Učestalost preuzimanja: 30 -> "30 min", 120 -> "2 h". */
const ucestalost = (min: number) => (min < 60 ? `${min} min` : min === 60 ? "1 h" : `${min / 60} h`);

/** Naziv vrste izvora (Sudovi, Porezna uprava…). */
const nazivVrste = (v: string) => VRSTE_IZVORA.find((x) => x.id === v)?.naziv ?? v;

/**
 * Kontrolni panel, segment Javne prodaje: konektori (izvori s kojih se automatski preuzimaju oglasi) sa statusom
 * i brojem pročitanih oglasa, te interna pretraga arhive svih preuzetih oglasa (arhiva se nikad ne briše; na
 * stranici /javne-prodaje oglas ostaje do 60 dana nakon isteka). Demo: statusi i brojevi su primjeri dok se
 * konektori ne definišu pojedinačno.
 */
export function PanelJavneProdaje({ uzivo = [] }: { uzivo?: UzivoIzvor[] }) {
  return (
    <div className="flex flex-col gap-5">
      <Konektori uzivo={uzivo} />
      <Arhiva uzivo={uzivo} />
    </div>
  );
}

function Konektori({ uzivo }: { uzivo: UzivoIzvor[] }) {
  const t = useTr();
  const KONEKTORI = konektoriSaStanjem(uzivo);
  const [z, setZ] = useState<Zemlja | "">("");
  const [st, setSt] = useState<StatusKonektora | "">("");
  const lista = KONEKTORI.filter((k) => (!z || k.zemlja === z) && (!st || k.status === st));
  const broj = (s: StatusKonektora) => KONEKTORI.filter((k) => (!z || k.zemlja === z) && k.status === s).length;
  const izZemlje = KONEKTORI.filter((k) => !z || k.zemlja === z);
  const sazetak: [string, string | number][] = [
    ["Izvora", izZemlje.length],
    ["Aktivno", broj("aktivan")],
    ["S problemom", broj("upozorenje") + broj("greska")],
    ["Pročitano u zadnjem preuzimanju", izZemlje.reduce((a, k) => a + k.procitano, 0)],
    ["Novih oglasa", izZemlje.reduce((a, k) => a + k.novih, 0)],
    ["Ukupno pročitano", izZemlje.reduce((a, k) => a + k.ukupno, 0).toLocaleString("de-DE")],
  ];

  return (
    <Kartica naslov="Izvori javnih prodaja">
      <p className="m-0 text-[14px] text-muted">
        <T>Izvori s kojih se automatski preuzimaju oglasi: status zadnjeg preuzimanja i broj pročitanih oglasa.</T>
      </p>
      <dl className="m-0 grid grid-cols-2 gap-px border border-sky bg-sky sm:grid-cols-3 xl:grid-cols-6">
        {sazetak.map(([n, v]) => (
          <div key={n} className="bg-white px-4 py-3">
            <dt className="text-[12px] uppercase tracking-wide text-muted"><T>{n}</T></dt>
            <dd className="h-display m-0 mt-1 text-[22px] text-navy">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-3">
        <select aria-label={t("Država")} className={selectCls} value={z} onChange={(e) => setZ(e.target.value as Zemlja | "")}>
          <option value="">{t("Sve države")}</option>
          {ZEMLJE.map((x) => (
            <option key={x} value={x}>{t(MARKET_INFO[x].country)}</option>
          ))}
        </select>
        <select aria-label={t("Status")} className={selectCls} value={st} onChange={(e) => setSt(e.target.value as StatusKonektora | "")}>
          <option value="">{t("Svi statusi")}</option>
          {(Object.keys(STATUSI_KONEKTORA) as StatusKonektora[]).map((x) => (
            <option key={x} value={x}>{t(STATUSI_KONEKTORA[x])} ({broj(x)})</option>
          ))}
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] border-collapse">
          <thead>
            <tr>
              <th className={th}><T>Izvor</T></th>
              <th className={th}><T>Status</T></th>
              <th className={th}><T>Zadnje preuzimanje</T></th>
              <th className={`${th} text-right`}><T>Pročitano</T></th>
              <th className={`${th} text-right`}><T>Novih</T></th>
              <th className={`${th} text-right`}><T>Ukupno</T></th>
            </tr>
          </thead>
          <tbody>
            {lista.map((k) => (
              <tr key={k.id}>
                <td className={td}>
                  <span className="block font-bold">
                    <TX>{k.naziv}</TX>
                    <span className={`ml-2 inline-block px-1.5 py-px align-middle text-[11px] font-bold uppercase tracking-wide ${k.uzivo ? "bg-navy text-white" : "border border-line-soft text-muted"}`}>
                      <T>{k.uzivo ? "Uživo" : "Demo"}</T>
                    </span>
                  </span>
                  <span className="block text-[13px] text-muted">
                    {MARKET_INFO[k.zemlja].short} · <TX>{nazivVrste(k.vrsta)}</TX> · <TX>{k.nacin}</TX> · <T>svakih</T> {ucestalost(k.svakih)}
                  </span>
                  {k.url && (
                    <a href={k.url} target="_blank" rel="noopener noreferrer" className="block break-all text-[13px] text-blue">
                      {k.url.replace(/^https?:\/\/(www\.)?/, "")}
                    </a>
                  )}
                </td>
                <td className={td}>
                  <span className={`inline-block px-2 py-0.5 text-[12px] font-bold uppercase tracking-wide ${BOJA_STATUSA[k.status]}`}>
                    <T>{STATUSI_KONEKTORA[k.status]}</T>
                  </span>
                  {k.poruka && <span className="mt-1 block max-w-[320px] text-[13px] text-[#333333]"><TX>{k.poruka}</TX></span>}
                </td>
                <td className={td}>
                  {k.zadnje}
                  {k.zadnjeUspjesno !== k.zadnje && (
                    <span className="block text-[13px] text-muted">
                      <T>Zadnje uspješno</T>: {k.zadnjeUspjesno}
                    </span>
                  )}
                </td>
                <td className={`${td} text-right`}>{k.procitano}</td>
                <td className={`${td} text-right`}>{k.novih > 0 ? <span className="font-bold text-[#1e6b34]">+{k.novih}</span> : 0}</td>
                <td className={`${td} text-right`}>{k.ukupno.toLocaleString("de-DE")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Kartica>
  );
}

type Prikaz = "" | "stranica" | "arhiva";

function Arhiva({ uzivo }: { uzivo: UzivoIzvor[] }) {
  const t = useTr();
  const [q, setQ] = useState("");
  const [z, setZ] = useState<Zemlja | "">("");
  const [prikaz, setPrikaz] = useState<Prikaz>("");
  const svi = ZEMLJE.flatMap((x) => oglasiIzvora(x, uzivo).map((o) => ({ ...o, zemlja: x })));
  const upit = q.trim().toLowerCase();
  const lista = svi.filter(
    (o) =>
      (!z || o.zemlja === z) &&
      (!prikaz || (prikaz === "stranica") === (naStranici(o) && o.tip !== "Poništenje oglasa")) &&
      (!upit || [o.izvor, o.naslov, o.mjesto, o.tip, o.cijena].some((v) => v.toLowerCase().includes(upit))),
  );

  return (
    <Kartica naslov="Arhiva oglasa javnih prodaja">
      <p className="m-0 text-[14px] text-muted">
        <TX>{`Svi preuzeti oglasi ostaju trajno u arhivi. Na stranici se prikazuju do ${DANA_NAKON_ISTEKA} dana nakon isteka, a poslije toga samo ovdje.`}</TX>
      </p>
      <div className="flex flex-wrap gap-3">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("Pretraži izvor, nekretninu, mjesto…")}
          aria-label={t("Pretraga arhive")}
          className="h-11 min-w-[260px] flex-1 border border-field bg-white px-3 text-[15px] text-navy"
        />
        <select aria-label={t("Država")} className={selectCls} value={z} onChange={(e) => setZ(e.target.value as Zemlja | "")}>
          <option value="">{t("Sve države")}</option>
          {ZEMLJE.map((x) => (
            <option key={x} value={x}>{t(MARKET_INFO[x].country)}</option>
          ))}
        </select>
        <select aria-label={t("Prikaz")} className={selectCls} value={prikaz} onChange={(e) => setPrikaz(e.target.value as Prikaz)}>
          <option value="">{t("Svi oglasi")}</option>
          <option value="stranica">{t("Prikazani na stranici")}</option>
          <option value="arhiva">{t("Samo u arhivi")}</option>
        </select>
      </div>
      <p className="m-0 text-[14px] text-muted">
        <T>Pronađeno</T>: <span className="font-bold text-navy">{lista.length}</span>
      </p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] border-collapse">
          <thead>
            <tr>
              <th className={th}><T>Oglas</T></th>
              <th className={th}><T>Izvor</T></th>
              <th className={th}><T>Tip</T></th>
              <th className={th}><T>Objavljeno</T></th>
              <th className={th}><T>Ističe</T></th>
              <th className={th}><T>Status</T></th>
            </tr>
          </thead>
          <tbody>
            {lista.map((o) => {
              const naSt = naStranici(o) && o.tip !== "Poništenje oglasa";
              return (
                <tr key={o.id ?? `${o.zemlja}|${o.izvor}|${o.naslov}|${o.objavljeno}`}>
                  <td className={td}>
                    <span className="block font-bold"><TX>{o.naslov}</TX></span>
                    <span className="block text-[13px] text-muted">
                      <TX>{o.mjesto}</TX>
                      {o.cijena && ` · ${o.cijena}`}
                    </span>
                    {o.link && (
                      <a href={o.link} target="_blank" rel="noopener noreferrer" className="text-[13px] text-blue">
                        <T>Originalni oglas</T> ↗
                      </a>
                    )}
                  </td>
                  <td className={td}>
                    <TX>{o.izvor}</TX>
                    <span className="block text-[13px] text-muted">{MARKET_INFO[o.zemlja].short}</span>
                  </td>
                  <td className={td}><TX>{o.tip}</TX></td>
                  <td className={td}>{o.objavljeno}</td>
                  <td className={td}>{o.istice}</td>
                  <td className={td}>
                    <span className={`inline-block px-2 py-0.5 text-[12px] font-bold uppercase tracking-wide ${!istekao(o) ? "bg-[#e6f4ea] text-[#1e6b34]" : naSt ? "bg-[#fff4d6] text-[#7a5a00]" : "bg-[#eef1f4] text-muted"}`}>
                      <T>{o.tip === "Poništenje oglasa" ? "Samo u arhivi" : !istekao(o) ? "Aktivan" : naSt ? "Istekao, na stranici" : "Samo u arhivi"}</T>
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Kartica>
  );
}

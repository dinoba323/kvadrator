"use client";

import { useState } from "react";
import { Photo } from "@/components/Photo";
import { T, TF, TX } from "@/components/T";
import { dodajJedinice, obrisiJedinicu, postaviJedinicu, type DemoProjekat } from "@/lib/auth/demo";
import { MARKET_INFO, zemlja } from "@/lib/i18n";
import {
  fmtCijena,
  NAMJENE,
  sazetak,
  sljedecaOznaka,
  SOBE,
  stambena,
  statusiZa,
  statusZaNamjenu,
  VRSTE_JEDINICA,
  type Jedinica,
  type Namjena,
  type StatusJedinice,
  type VrstaJedinice,
} from "@/lib/jedinice";
import { useTr, useTrziste } from "@/lib/useTrziste";
import { Dijalog, Poruka, btnMalo, btnSek, selectCls } from "./ui";

const ZNAK: Record<string, string> = { KM: "KM", EUR: "€", RSD: "RSD" };
const polje = "h-11 w-full border border-field bg-white px-3 text-[15px] text-navy outline-none focus:border-navy";
const STATUSI: StatusJedinice[] = ["Slobodno", "Rezervisano", "Prodano", "Izdano"];

/** Boja statusa: slobodno zeleno, rezervisano žuto, prodano/izdano sivo-plavo. */
const BOJA: Record<StatusJedinice, string> = {
  Slobodno: "border-[#2e8b57] bg-[#eef8f2] text-[#1e5e3a]",
  Rezervisano: "border-[#d4a017] bg-[#fff6dc] text-[#7a5a00]",
  Prodano: "border-sky bg-ice text-muted",
  Izdano: "border-sky bg-ice text-muted",
};

const samoBroj = (s: string) => s.replace(/[^\d]/g, "");
const hiljade = (s: string) => (samoBroj(s) ? Number(samoBroj(s)).toLocaleString("de-DE") : "");
const MAKS = 200;

type Obrazac = { oznaka: string; vrsta: VrstaJedinice; namjena: Namjena; sprat: string; m2: string; sobe: string; cijena: string; status: StatusJedinice; koliko: string };

/** Oznaka zadnje od n jedinica u nizu: "S3-04", 3 -> "S3-06". */
const zadnjaOznaka = (o: string, n: number) => Array.from({ length: n - 1 }).reduce<string>((x) => sljedecaOznaka(x), o);

/** Obrazac za novu jedinicu (može i više istih odjednom, s oznakama u nizu) i za izmjenu postojeće. */
function JedinicaDijalog({ pocetak, nova, zatvori, sacuvaj }: { pocetak: Obrazac; nova: boolean; zatvori: () => void; sacuvaj: (j: Omit<Jedinica, "id">[]) => void }) {
  const t = useTr();
  const m = useTrziste();
  const valuta = ZNAK[MARKET_INFO[zemlja(m)].valuta];
  const [o, setO] = useState(pocetak);
  const [greska, setGreska] = useState("");
  const set = (izmjena: Partial<Obrazac>) => {
    setO((x) => ({ ...x, ...izmjena }));
    setGreska("");
  };
  const stamb = stambena(o.vrsta);
  const koliko = nova ? Math.min(MAKS, Math.max(1, Number(o.koliko) || 1)) : 1;

  const posalji = (e: React.FormEvent) => {
    e.preventDefault();
    if (!o.oznaka.trim()) return setGreska("Upišite oznaku jedinice (npr. S3-04 ili G-12).");
    if (!Number(o.m2.replace(",", "."))) return setGreska("Upišite površinu jedinice.");
    if (!Number(o.cijena)) return setGreska(o.namjena === "Najam" ? "Upišite mjesečnu najamninu." : "Upišite cijenu jedinice.");
    const lista: Omit<Jedinica, "id">[] = [];
    let oznaka = o.oznaka.trim();
    for (let i = 0; i < koliko; i++) {
      lista.push({ oznaka, vrsta: o.vrsta, namjena: o.namjena, sprat: o.sprat.trim(), m2: Number(o.m2.replace(",", ".")), sobe: stamb ? o.sobe : "", cijena: Number(o.cijena), valuta, status: o.status });
      oznaka = sljedecaOznaka(oznaka);
    }
    sacuvaj(lista);
  };

  const izbor = (k: "vrsta" | "sobe" | "status", label: string, opcije: string[]) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={`jd-${k}`} className="text-sm font-bold">
        <T>{label}</T>
      </label>
      <select id={`jd-${k}`} className={selectCls} value={o[k]} onChange={(e) => set({ [k]: e.target.value })}>
        {opcije.map((x) => (
          <option key={x} value={x}>
            {t(x)}
          </option>
        ))}
      </select>
    </div>
  );
  const tekst = (k: "oznaka" | "sprat" | "m2" | "koliko", label: string, placeholder = "", numericki = false) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={`jd-${k}`} className="text-sm font-bold">
        <T>{label}</T>
      </label>
      <input id={`jd-${k}`} inputMode={numericki ? "decimal" : undefined} className={polje} placeholder={placeholder ? t(placeholder) : undefined} value={o[k]} onChange={(e) => set({ [k]: e.target.value })} />
    </div>
  );

  return (
    <Dijalog naslov={nova ? "Dodaj jedinicu" : "Uredi jedinicu"} zatvori={zatvori}>
      <form onSubmit={posalji} className="flex flex-col gap-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          {tekst("oznaka", "Oznaka", "npr. S3-04")}
          {izbor("vrsta", "Vrsta jedinice", VRSTE_JEDINICA)}
        </div>
        <fieldset className="m-0 flex flex-col gap-1.5 border-0 p-0">
          <legend className="mb-1.5 p-0 text-sm font-bold">
            <T>Namjena</T>
          </legend>
          <div className="flex gap-2">
            {NAMJENE.map((n) => (
              <label key={n} className={`flex min-h-11 flex-1 cursor-pointer items-center justify-center border text-[15px] ${o.namjena === n ? "border-navy bg-navy text-white" : "border-field bg-white text-navy"}`}>
                <input type="radio" name="jd-namjena" className="sr-only" checked={o.namjena === n} onChange={() => set({ namjena: n, status: statusZaNamjenu(o.status, n) })} />
                <T>{n}</T>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="grid gap-4 sm:grid-cols-2">
          {tekst("sprat", "Sprat", "npr. 3, Prizemlje, Podrum -1")}
          {tekst("m2", "Površina (m²)", "", true)}
          {stamb && izbor("sobe", "Struktura", SOBE)}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="jd-cijena" className="text-sm font-bold">
              <T>{o.namjena === "Najam" ? "Najamnina mjesečno" : "Cijena"}</T>
            </label>
            <div className="flex">
              <input id="jd-cijena" inputMode="numeric" className={polje} value={hiljade(o.cijena)} onChange={(e) => set({ cijena: samoBroj(e.target.value) })} />
              <span className="flex h-11 items-center whitespace-nowrap border border-l-0 border-field bg-ice px-3 text-[15px]">
                {valuta}
                {o.namjena === "Najam" ? "/mj." : ""}
              </span>
            </div>
          </div>
          {izbor("status", "Status", statusiZa(o.namjena))}
          {nova && tekst("koliko", "Koliko ovakvih jedinica dodati", "", true)}
        </div>
        {koliko > 1 && o.oznaka.trim() && (
          <Poruka tip="info" linija={false}>
            <TF s="Dodaje se {n} jedinica, s oznakama od {a} do {b}." v={{ n: koliko, a: o.oznaka.trim(), b: zadnjaOznaka(o.oznaka.trim(), koliko) }} />
          </Poruka>
        )}
        {greska && <Poruka linija={false}>{greska}</Poruka>}
        <div className="flex flex-wrap justify-end gap-3">
          <button type="button" className={btnSek} onClick={zatvori}>
            <T>Odustani</T>
          </button>
          <button type="submit" className="btn-primary h-11 px-6 text-[15px]">
            <T>{nova ? "Dodaj" : "Sačuvaj izmjene"}</T>
          </button>
        </div>
      </form>
    </Dijalog>
  );
}

const PRAZNA: Obrazac = { oznaka: "", vrsta: "Stan", namjena: "Prodaja", sprat: "", m2: "", sobe: "Dvosoban", cijena: "", status: "Slobodno", koliko: "1" };
const izJedinice = (j: Jedinica): Obrazac => ({ oznaka: j.oznaka, vrsta: j.vrsta, namjena: j.namjena, sprat: j.sprat, m2: String(j.m2), sobe: j.sobe || "Dvosoban", cijena: String(j.cijena), status: j.status, koliko: "1" });

/** Pločica s brojem jedinica u jednom statusu; klik filtrira listu. */
function Plocica({ naslov, broj, aktivna, boja, onClick }: { naslov: string; broj: number; aktivna: boolean; boja?: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={aktivna} className={`flex flex-col items-start gap-0.5 border px-4 py-3 text-left ${aktivna ? "border-navy bg-white text-navy shadow-[inset_0_-3px_0_#003366]" : (boja ?? "border-sky bg-ice text-navy")}`}>
      <span className="h-display text-[24px] leading-none">{broj}</span>
      <span className="text-[13px]">
        <T>{naslov}</T>
      </span>
    </button>
  );
}

/**
 * Jedinice jednog projekta (Alati → Projekti → Jedinice): brojke po statusu, filteri, lista jedinica
 * s brzom promjenom statusa, dodavanje (jedne ili niza), izmjena, kopiranje i brisanje.
 */
export function JediniceProjekta({ p, uredjuje, nazad }: { p: DemoProjekat; uredjuje: boolean; nazad: () => void }) {
  const t = useTr();
  const jedinice = p.jedinice ?? [];
  const s = sazetak(jedinice);
  const [vrsta, setVrsta] = useState<VrstaJedinice | "">("");
  const [status, setStatus] = useState<StatusJedinice | "">("");
  const [namjena, setNamjena] = useState<Namjena | "">("");
  const [dijalog, setDijalog] = useState<{ tip: "nova"; pocetak: Obrazac } | { tip: "uredi" | "obrisi"; j: Jedinica } | null>(null);
  const [poruka, setPoruka] = useState("");
  const zatvori = () => setDijalog(null);

  const lista = jedinice.filter((j) => (!vrsta || j.vrsta === vrsta) && (!status || j.status === status) && (!namjena || j.namjena === namjena));
  const vrsteUProjektu = VRSTE_JEDINICA.filter((v) => jedinice.some((j) => j.vrsta === v));
  const filtrirano = !!(vrsta || status || namjena);
  const kolona = "md:grid md:grid-cols-[80px_minmax(140px,1.4fr)_100px_80px_90px_minmax(120px,1fr)_140px_minmax(220px,auto)] md:items-center md:gap-3";

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        <button type="button" className={btnMalo} onClick={nazad}>
          ← <T>Svi projekti</T>
        </button>
        <span className="relative h-14 w-[74px] flex-none overflow-hidden">
          <Photo k={p.photo} alt="" />
        </span>
        <div className="flex min-w-0 flex-col">
          <h2 className="h-display m-0 text-[22px] leading-tight md:text-[26px]">
            <TX>{p.naziv}</TX>
          </h2>
          <span className="text-[14px] text-muted">
            <TX>{p.lokacija}</TX> · <TX>{p.status}</TX> · <TX>{p.rok}</TX>
          </span>
        </div>
      </div>

      {/* brojke po statusu: klik filtrira listu */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        <Plocica naslov="Sve jedinice" broj={s.ukupno} aktivna={!status} onClick={() => setStatus("")} />
        {STATUSI.map((st) => (
          <Plocica key={st} naslov={st} broj={s.po[st]} aktivna={status === st} boja={BOJA[st]} onClick={() => setStatus(status === st ? "" : st)} />
        ))}
      </div>
      <p className="m-0 text-[14px] text-muted">
        <TF s="Stanova i apartmana: {n}, prodano {p}%" v={{ n: s.stambenih, p: s.prodano }} />
        {s.cijenaOd && (
          <>
            {" · "}
            <TF s="najniža slobodna cijena {c}" v={{ c: s.cijenaOd }} />
          </>
        )}
        {" · "}
        <T>brojke projekta na stranici investitora računaju se iz jedinica.</T>
      </p>

      <div className="flex flex-wrap items-end gap-3">
        {uredjuje && (
          <button type="button" className="btn-primary h-11 px-6 text-[15px]" onClick={() => setDijalog({ tip: "nova", pocetak: PRAZNA })}>
            <T>+ Dodaj jedinicu</T>
          </button>
        )}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="jf-vrsta" className="text-sm font-bold">
            <T>Vrsta</T>
          </label>
          <select id="jf-vrsta" className={`${selectCls} min-w-[180px]`} value={vrsta} onChange={(e) => setVrsta(e.target.value as VrstaJedinice | "")}>
            <option value="">{t("Sve vrste")}</option>
            {vrsteUProjektu.map((v) => (
              <option key={v} value={v}>
                {t(v)}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="jf-namjena" className="text-sm font-bold">
            <T>Namjena</T>
          </label>
          <select id="jf-namjena" className={`${selectCls} min-w-[160px]`} value={namjena} onChange={(e) => setNamjena(e.target.value as Namjena | "")}>
            <option value="">{t("Prodaja i najam")}</option>
            {NAMJENE.map((n) => (
              <option key={n} value={n}>
                {t(n)}
              </option>
            ))}
          </select>
        </div>
        <span className="flex min-h-11 items-center gap-3 text-[14px] text-muted md:ml-auto">
          <TF s="{a} od {b} jedinica" v={{ a: lista.length, b: jedinice.length }} />
          {filtrirano && (
            <button
              type="button"
              className={btnMalo}
              onClick={() => {
                setVrsta("");
                setStatus("");
                setNamjena("");
              }}
            >
              <T>Poništi filtere</T>
            </button>
          )}
        </span>
      </div>
      {poruka && <Poruka tip="uspjeh">{poruka}</Poruka>}

      <section className="border border-sky bg-white">
        {/* zaglavlje kolona (na računaru) */}
        <div className={`hidden border-b border-sky bg-ice px-4 py-2.5 text-[13px] font-bold text-muted ${kolona}`}>
          <span><T>Oznaka</T></span>
          <span><T>Vrsta</T></span>
          <span><T>Sprat</T></span>
          <span>m²</span>
          <span><T>Namjena</T></span>
          <span><T>Cijena</T></span>
          <span><T>Status</T></span>
          <span className="text-right">{uredjuje && <T>Radnje</T>}</span>
        </div>
        {jedinice.length === 0 ? (
          <p className="m-0 p-5 text-muted">
            <T>Projekat još nema jedinica. Dodajte stanove, apartmane, poslovne prostore, parking i garažna mjesta.</T>
          </p>
        ) : lista.length === 0 ? (
          <p className="m-0 p-5 text-muted">
            <T>Nijedna jedinica ne odgovara izabranim filterima.</T>
          </p>
        ) : (
          <ul className="m-0 list-none p-0">
            {lista.map((j) => (
              <li key={j.id} className={`flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line-soft px-4 py-3 last:border-b-0 ${kolona}`}>
                <b className="text-[15px]">{j.oznaka}</b>
                <span className="text-[14px]">
                  <TX>{j.vrsta}</TX>
                  {j.sobe && (
                    <span className="text-muted">
                      {" · "}
                      <TX>{j.sobe}</TX>
                    </span>
                  )}
                </span>
                <span className="text-[14px] text-muted">
                  {/^-?\d+$/.test(j.sprat) && <span className="md:hidden">{t("Sprat")} </span>}
                  <TX>{j.sprat}</TX>
                </span>
                <span className="text-[14px] text-muted">{j.m2.toLocaleString("de-DE")} m²</span>
                <span className="text-[14px]">
                  <TX>{j.namjena}</TX>
                </span>
                <span className="text-[15px] font-bold">{fmtCijena(j)}</span>
                {uredjuje ? (
                  <select
                    aria-label={`${t("Status")} ${j.oznaka}`}
                    className={`h-10 cursor-pointer border px-2 text-[14px] font-bold ${BOJA[j.status]}`}
                    value={j.status}
                    onChange={(e) => {
                      postaviJedinicu(p.id, j.id, { status: e.target.value as StatusJedinice });
                      setPoruka("");
                    }}
                  >
                    {statusiZa(j.namjena).map((st) => (
                      <option key={st} value={st}>
                        {t(st)}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span className={`inline-block justify-self-start border px-2 py-1 text-[13px] font-bold ${BOJA[j.status]}`}>
                    <TX>{j.status}</TX>
                  </span>
                )}
                {uredjuje && (
                  <span className="flex w-full flex-wrap gap-2 md:w-auto md:justify-end">
                    <button type="button" className={btnMalo} onClick={() => setDijalog({ tip: "uredi", j })}>
                      <T>Uredi</T>
                    </button>
                    <button type="button" className={btnMalo} title={t("Nova jedinica s istim podacima i sljedećom oznakom")} onClick={() => setDijalog({ tip: "nova", pocetak: { ...izJedinice(j), oznaka: sljedecaOznaka(j.oznaka), status: "Slobodno" } })}>
                      <T>Kopiraj</T>
                    </button>
                    <button type="button" className={btnMalo} onClick={() => setDijalog({ tip: "obrisi", j })}>
                      <T>Obriši</T>
                    </button>
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      {dijalog?.tip === "nova" && (
        <JedinicaDijalog
          nova
          pocetak={dijalog.pocetak}
          zatvori={zatvori}
          sacuvaj={(l) => {
            dodajJedinice(p.id, l);
            setPoruka(l.length > 1 ? t("Dodano je {n} jedinica.").replace("{n}", String(l.length)) : t("Jedinica je dodana."));
            zatvori();
          }}
        />
      )}
      {dijalog?.tip === "uredi" && (
        <JedinicaDijalog
          nova={false}
          pocetak={izJedinice(dijalog.j)}
          zatvori={zatvori}
          sacuvaj={([j]) => {
            postaviJedinicu(p.id, dijalog.j.id, j);
            setPoruka(t("Izmjene jedinice su sačuvane."));
            zatvori();
          }}
        />
      )}
      {dijalog?.tip === "obrisi" && (
        <Dijalog naslov="Obriši jedinicu" zatvori={zatvori}>
          <p className="m-0 text-[15px]">
            <TF s="Jedinica {o} ({v}) se briše iz projekta. Brisanje se ne može poništiti." v={{ o: dijalog.j.oznaka, v: t(dijalog.j.vrsta) }} />
          </p>
          <div className="flex flex-wrap justify-end gap-3">
            <button type="button" className={btnSek} onClick={zatvori}>
              <T>Odustani</T>
            </button>
            <button
              type="button"
              className="inline-flex min-h-11 items-center bg-[#c0392b] px-5 text-[15px] font-bold text-white"
              onClick={() => {
                obrisiJedinicu(p.id, dijalog.j.id);
                setPoruka(t("Jedinica je obrisana."));
                zatvori();
              }}
            >
              <T>Obriši jedinicu</T>
            </button>
          </div>
        </Dijalog>
      )}
    </div>
  );
}

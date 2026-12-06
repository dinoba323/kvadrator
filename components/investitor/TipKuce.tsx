"use client";

import Link from "next/link";
import { useState } from "react";
import { Photo } from "@/components/Photo";
import { T, TF, TX } from "@/components/T";
import { Gallery } from "@/components/oglas2/Gallery";
import { NaslovRubrike, Oznaka } from "@/components/investitor/InvestitorLanding";
import { Dijalog } from "@/components/nalog/ui";
import { pocetniProjektiFirme, posaljiUpit, projektiFirme, type DemoProjekat } from "@/lib/auth/demo";
import { useNalog } from "@/lib/auth/useNalog";
import { localize } from "@/lib/i18n";
import { putanjaInvestitora, type Investitor } from "@/lib/investitori";
import { fmtCijena, sPodacimaProjekta, uOglasniku, type Jedinica } from "@/lib/jedinice";
import { SPECIFIKACIJE_KUCE } from "@/lib/specifikacijeProjekta";
import { brojEtaza, cijenaUkljucuje, materijali, modelSlug, PROSTORIJE, prostorijeModela, putanjaModela, putanjaTipa, tipSlug, tlocrtModela, type Etaza, type TlocrtSlika } from "@/lib/tipoviKuca";
import { useTr, useTrziste } from "@/lib/useTrziste";

/**
 * Tip montažne kuće iz Alata (demo baza) ili, na serveru i prije učitavanja naloga, iz početnih podataka.
 * Modeli su jedinice tipa s podacima koje nasljeđuju od tipa (etaže, grijanje…).
 */
function useTipKuce(inv: Investitor, tip: string) {
  const s = useNalog();
  const m = useTrziste();
  const lista = inv.firmaId ? (s ? projektiFirme(s.baza, inv.firmaId) : pocetniProjektiFirme(inv.firmaId)) : [];
  const izvor = lista.find((p) => p.vrsta === "montazne" && tipSlug(p) === tip);
  if (!izvor) return { ucitano: !!s, p: undefined, modeli: [] as Jedinica[] };
  const p = localize(m, izvor);
  const modeli = (p.jedinice ?? []).filter(uOglasniku).map((j) => sPodacimaProjekta(j, p));
  return { ucitano: !!s, p, modeli };
}

const sekcija = "flex flex-col gap-4 px-4 pt-8 md:gap-6 md:px-8 md:pt-12";
const dugmeZlatno = "inline-flex min-h-12 cursor-pointer items-center justify-center border-0 bg-[#c9a659] px-6 text-[15px] font-bold text-white no-underline hover:bg-[#b8964a]";
const dugmeNavy = "inline-flex min-h-11 cursor-pointer items-center justify-center border-0 bg-navy px-4 text-[15px] font-bold text-white no-underline hover:bg-[#002244]";
const dugmeOkvir = "inline-flex min-h-11 cursor-pointer items-center justify-center border border-navy bg-white px-4 text-[15px] text-navy no-underline hover:bg-ice";

/** Putanja: Montažne kuće › proizvođač › tip (› model). */
function Mrvice({ inv, p, model }: { inv: Investitor; p?: DemoProjekat; model?: string }) {
  const baza = putanjaInvestitora(inv);
  return (
    <nav aria-label="Putanja" className="px-4 pt-4 text-[13px] text-muted md:px-8">
      <ol className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0">
        <li><Link href="/montazne-kuce" className="text-muted"><T>Montažne kuće</T></Link> ›</li>
        <li><Link href={baza} className="text-muted"><TX>{inv.naziv}</TX></Link>{p && " ›"}</li>
        {p && (
          <li>
            {model ? <Link href={putanjaTipa(inv.slug, p)} className="text-muted"><TX>{p.naziv}</TX></Link> : <span aria-current="page"><TX>{p.naziv}</TX></span>}
            {model && " ›"}
          </li>
        )}
        {model && <li aria-current="page"><TX>{model}</TX></li>}
      </ol>
    </nav>
  );
}

/** Tip ili model nije pronađen (obrisan, ili adresa iz starije verzije); prije učitavanja naloga prazno mjesto. */
function NemaTipa({ inv, ucitano }: { inv: Investitor; ucitano: boolean }) {
  if (!ucitano) return <div className="min-h-[60vh]" />;
  return (
    <div className="flex min-h-[50vh] flex-col items-start gap-3 px-4 py-10 md:px-8">
      <h1 className="h-display m-0 text-[26px]"><T>Tip kuće nije pronađen</T></h1>
      <p className="m-0 text-[16px] text-muted"><T>Proizvođač je možda povukao ovaj tip ili model iz ponude.</T></p>
      <Link href={putanjaInvestitora(inv)} className={dugmeNavy}><T>Svi tipovi kuća proizvođača</T></Link>
    </div>
  );
}

/** Etaže kao tekst: "Prizemnica" ili "2 etaže". */
function Etaze({ n }: { n: number }) {
  return n === 1 ? <T>Prizemnica</T> : <TF s="{n} etaže" v={{ n }} />;
}

/** Podatak u traci ključnih podataka. */
function Podaci({ stavke, svijetla = false, uske = false }: { stavke: [string, React.ReactNode][]; svijetla?: boolean; /** uska kolona (stranica modela): najviše tri u redu */ uske?: boolean }) {
  return (
    <dl className={`m-0 grid grid-cols-2 gap-px sm:grid-cols-3 ${svijetla ? "bg-white/20" : "bg-sky"} ${stavke.length > 3 && !uske ? "lg:grid-cols-5" : ""}`}>
      {stavke.map(([dt, dd]) => (
        <div key={dt} className={`flex flex-col gap-0.5 px-3 py-2.5 ${svijetla ? "bg-[rgba(0,24,48,0.55)]" : "bg-white"}`}>
          <dt className={`text-[12px] uppercase tracking-wide ${svijetla ? "text-white/75" : "text-muted"}`}><T>{dt}</T></dt>
          <dd className="m-0 text-[16px] font-bold md:text-[18px]">{dd}</dd>
        </div>
      ))}
    </dl>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Tlocrt

const MJERILO = 46; // piksela po metru
const MOKRI = ["Kupatilo", "WC", "Tehnička prostorija"];

/**
 * Okvirni raspored etaže (dok proizvođač ne učita tlocrt): prostorije s nazivima, bez mjera, jer su izračunate
 * iz površine i broja soba. `mali` je sličica bez naziva.
 */
function Raspored({ e, mali = false }: { e: Etaza; mali?: boolean }) {
  const tj = useTr();
  const pad = mali ? 8 : 12;
  const W = e.sirina * MJERILO, D = e.dubina * MJERILO;
  return (
    <svg viewBox={`0 0 ${W + 2 * pad} ${D + 2 * pad}`} className="block h-auto w-full" role="img" aria-label={`${tj("Okvirni raspored")}: ${tj(e.naziv)}`}>
      <g transform={`translate(${pad} ${pad})`}>
        {e.prostorije.map((p) => {
          const x = p.x * MJERILO, y = p.y * MJERILO, s = p.s * MJERILO, d = p.d * MJERILO;
          // natpis vodoravno ako stane, inače uspravno (uske prostorije: kupatilo, ostava); veličina slova prema mjestu
          const naziv = tj(p.naziv);
          const duz = (m: number) => (m - 10) / (Math.max(naziv.length, 6) * 0.56);
          const uspravno = duz(s) < 9 && duz(d) > duz(s);
          const fs = Math.max(7, Math.min(14, uspravno ? Math.min(duz(d), s - 8) : Math.min(duz(s), d - 8)));
          return (
            <g key={`${p.x}-${p.y}`}>
              <rect x={x} y={y} width={s} height={d} fill={MOKRI.includes(p.naziv) ? "#e6f0f8" : "#ffffff"} stroke="#003366" strokeWidth={2} />
              {!mali && (
                <text x={x + s / 2} y={y + d / 2} dy={fs * 0.35} textAnchor="middle" fill="#003366" fontSize={fs} fontWeight={700} transform={uspravno ? `rotate(-90 ${x + s / 2} ${y + d / 2})` : undefined}>
                  {naziv}
                </text>
              )}
            </g>
          );
        })}
        <rect x={0} y={0} width={W} height={D} fill="none" stroke="#003366" strokeWidth={mali ? 4 : 7} />
      </g>
    </svg>
  );
}

/** Učitani tlocrt etaže; klik ga otvara preko cijelog ekrana. */
function SlikaTlocrta({ t, naslov }: { t: TlocrtSlika; naslov: string }) {
  const tj = useTr();
  const [otvoren, setOtvoren] = useState(false);
  const alt = `${tj("Tlocrt")}: ${naslov}, ${tj(t.etaza)}`;
  return (
    <>
      <button type="button" onClick={() => setOtvoren(true)} className="block w-full cursor-zoom-in border-0 bg-white p-0" aria-label={`${alt} – ${tj("uvećaj")}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- tlocrt koji je učitao proizvođač */}
        <img src={t.slika} alt={alt} className="mx-auto block max-h-[620px] w-auto max-w-full object-contain" />
      </button>
      {otvoren && (
        <div role="dialog" aria-modal="true" aria-label={alt} className="fixed inset-0 z-50 flex items-center justify-center bg-[#001830]/90 p-4" onClick={() => setOtvoren(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element -- tlocrt koji je učitao proizvođač */}
          <img src={t.slika} alt={alt} className="max-h-full max-w-full bg-white object-contain" />
          <button type="button" onClick={() => setOtvoren(false)} aria-label={tj("Zatvori")} className="absolute right-4 top-4 flex h-11 w-11 cursor-pointer items-center justify-center border-0 bg-white text-[24px] text-navy">×</button>
        </div>
      )}
    </>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Narudžba i upit

type Zahtjev = { vrsta: "narudzba" | "upit"; j?: Jedinica };

/**
 * Narudžba modela ili upit (za model ili cijeli tip kuće): poruka ide proizvođaču u Poruke i Alati → Upiti,
 * kao upit s oglasa. Uz narudžbu se bira izvedba (varijacija) i upisuje lokacija parcele.
 */
function ZahtjevDijalog({ inv, p, z, zatvori }: { inv: Investitor; p: DemoProjekat; z: Zahtjev; zatvori: () => void }) {
  const tj = useTr();
  const s = useNalog();
  const k = s?.korisnik ?? null;
  const narudzba = z.vrsta === "narudzba";
  const naziv = z.j?.oznaka ?? p.naziv;
  const [tekst, setTekst] = useState(narudzba ? tj("Želim naručiti model {m}.").replace("{m}", naziv) : tj("Zanima me {m}. Molim više informacija o cijeni i rokovima.").replace("{m}", naziv));
  const [izvedba, setIzvedba] = useState(p.varijacije?.[0]?.naziv ?? "");
  const [parcela, setParcela] = useState("");
  const [kontakt, setKontakt] = useState("");
  const [greska, setGreska] = useState("");
  const [poslan, setPoslan] = useState<{ razgovorId: string; kontakt: string } | null>(null);
  const href = z.j ? putanjaModela(inv.slug, p, z.j) : putanjaTipa(inv.slug, p);

  const posalji = () => {
    const dodatak = narudzba ? [izvedba && `${tj("Izvedba")}: ${tj(izvedba)}`, parcela.trim() && `${tj("Lokacija parcele")}: ${parcela.trim()}`].filter(Boolean).join("\n") : "";
    const rez = posaljiUpit({
      oglas: { slug: z.j?.id ?? p.id, naslov: z.j ? `${z.j.oznaka} – ${p.naziv}` : p.naziv, mjesto: p.lokacija, cijena: z.j ? fmtCijena(z.j) : p.cijenaOd, href, foto: p.photo },
      oglasId: null,
      vlasnikId: p.korisnikId,
      firmaId: p.firmaId,
      kupacId: k?.id ?? null,
      kupacIme: k?.ime ?? "Posjetilac",
      kupacKontakt: k ? k.telefon || k.email : kontakt,
      tekst: dodatak ? `${tekst.trim()}\n\n${dodatak}` : tekst,
    });
    if (!rez.ok) return setGreska(rez.greska);
    setGreska("");
    setPoslan({ razgovorId: rez.data.id, kontakt: k ? "" : kontakt.trim() });
  };

  const polje = "border border-[#9fb6cc] bg-white px-3 text-base text-navy";
  return (
    <Dijalog naslov={`${tj(narudzba ? "Narudžba" : "Upit")}: ${naziv}`} opis={inv.naziv} zatvori={zatvori}>
      {poslan ? (
        <div className="flex flex-col gap-2 bg-ice p-4 text-[15px]" role="status">
          <p className="m-0 font-bold">{narudzba ? <T>Narudžba je poslana proizvođaču.</T> : <T>Upit je poslan proizvođaču.</T>}</p>
          {poslan.kontakt ? (
            <p className="m-0"><TF s="Proizvođač će vam se javiti na {a}." v={{ a: poslan.kontakt }} /></p>
          ) : (
            <Link href={`/poruke?r=${poslan.razgovorId}`} className="font-bold"><T>Otvori razgovor</T> ›</Link>
          )}
          <button type="button" onClick={zatvori} className={`${dugmeOkvir} mt-2 self-start`}><T>Zatvori</T></button>
        </div>
      ) : (
        <form
          className="m-0 flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            posalji();
          }}
        >
          {narudzba && z.j && (
            <p className="m-0 flex items-baseline justify-between gap-3 border border-sky bg-ice px-3 py-2.5 text-[15px]">
              <span><TX>{z.j.oznaka}</TX> · {z.j.detalji.povrsina} m²</span>
              <span className="font-bold">{fmtCijena(z.j)}</span>
            </p>
          )}
          {narudzba && (p.varijacije?.length ?? 0) > 0 && (
            <fieldset className="m-0 flex flex-col gap-1.5 border-0 p-0">
              <legend className="mb-1 p-0 text-sm font-bold"><T>Izvedba</T></legend>
              {p.varijacije!.map((v) => (
                <label key={v.naziv} className="flex cursor-pointer items-center gap-2 text-[15px]">
                  <input type="radio" name="izvedba" checked={izvedba === v.naziv} onChange={() => setIzvedba(v.naziv)} className="h-4 w-4" />
                  <span><TX>{v.naziv}</TX>{v.doplata && <span className="text-muted"> (+{v.doplata})</span>}</span>
                </label>
              ))}
            </fieldset>
          )}
          {narudzba && (
            <label className="flex flex-col gap-1 text-sm font-bold">
              <T>Lokacija parcele</T>
              <input value={parcela} onChange={(e) => setParcela(e.target.value)} placeholder={tj("npr. Lauš, Banja Luka")} className={`${polje} h-[50px] font-normal`} />
            </label>
          )}
          <label className="flex flex-col gap-1 text-sm font-bold">
            <T>Poruka</T>
            <textarea rows={3} required value={tekst} onChange={(e) => setTekst(e.target.value)} className={`${polje} resize-y py-2.5 font-normal`} />
          </label>
          {k ? (
            <p className="m-0 text-[14px] text-muted"><TF s="Šaljete kao {a}. Odgovor stiže u vaše Poruke." v={{ a: k.ime }} /></p>
          ) : (
            <label className="flex flex-col gap-1 text-sm font-bold">
              <T>Vaš broj telefona ili e-mail</T>
              <input required value={kontakt} onChange={(e) => setKontakt(e.target.value)} placeholder={tj("npr. 061 123 456")} autoComplete="tel" className={`${polje} h-[50px] font-normal`} />
            </label>
          )}
          {greska && (
            <p className="m-0 border-l-4 border-[#c0392b] bg-[#fdecea] px-3 py-2 text-[14px]" role="alert"><TX>{greska}</TX></p>
          )}
          <button type="submit" className={`${narudzba ? dugmeZlatno : dugmeNavy} min-h-12`}>
            {narudzba ? <T>Pošalji narudžbu</T> : <T>Pošalji upit</T>}
          </button>
          {narudzba && <p className="m-0 text-[13px] text-muted"><T>Narudžba nije obavezujuća: proizvođač vam šalje ponudu i ugovor nakon razgovora.</T></p>}
        </form>
      )}
    </Dijalog>
  );
}

/** Dugmad Naruči i Pošalji upit s dijalogom. */
function useZahtjev(inv: Investitor, p?: DemoProjekat) {
  const [z, setZ] = useState<Zahtjev | null>(null);
  const dijalog = z && p ? <ZahtjevDijalog inv={inv} p={p} z={z} zatvori={() => setZ(null)} /> : null;
  return { otvori: setZ, dijalog };
}

// ---------------------------------------------------------------------------------------------------------------
// Dijelovi stranica

/** Tehnički podaci tipa kuće i oprema. */
function Karakteristike({ p, dodatno = [] }: { p: DemoProjekat; dodatno?: [string, React.ReactNode][] }) {
  const sp = p.specifikacije ?? {};
  const redovi: [string, React.ReactNode][] = [
    ...dodatno,
    ...SPECIFIKACIJE_KUCE.filter((f) => sp[f.id]).map((f): [string, React.ReactNode] => [
      f.naziv,
      f.id === "montaza" ? <TF s="{n} dana" v={{ n: sp[f.id] }} /> : f.id === "garancija" ? <TF s="{n} godina" v={{ n: sp[f.id] }} /> : <TX>{sp[f.id]}</TX>,
    ]),
  ];
  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <dl className="m-0 grid grid-cols-1 gap-px border border-sky bg-sky sm:grid-cols-2">
        {redovi.map(([dt, dd]) => (
          <div key={dt} className="flex items-baseline justify-between gap-3 bg-white px-4 py-3">
            <dt className="text-[14px] text-muted"><T>{dt}</T></dt>
            <dd className="m-0 text-right text-[15px] font-bold">{dd}</dd>
          </div>
        ))}
      </dl>
      {(p.oprema?.length ?? 0) > 0 && (
        <div className="flex flex-col gap-3 border border-sky bg-ice p-4">
          <h3 className="h-display m-0 text-[17px]"><T>Oprema</T></h3>
          <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px]">
            {p.oprema!.map((o) => (
              <li key={o} className="flex gap-2"><span aria-hidden="true" className="font-bold text-[#1e5e3a]">✓</span><TX>{o}</TX></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Varijacije({ p }: { p: DemoProjekat }) {
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
      {p.varijacije!.map((v) => (
        <li key={v.naziv} className="flex flex-col overflow-hidden border border-sky bg-white">
          <div className="relative aspect-[16/10] overflow-hidden"><Photo k={v.photo} alt={v.naziv} /></div>
          <div className="flex flex-1 flex-col gap-1.5 p-4">
            <h3 className="h-display m-0 text-[17px]"><TX>{v.naziv}</TX></h3>
            <p className="m-0 text-[14px] leading-snug text-ink"><TX>{v.opis}</TX></p>
            <span className="mt-auto pt-1 text-[14px] font-bold">{v.doplata ? <TF s="Doplata {c}" v={{ c: v.doplata }} /> : <T>Uključeno u cijenu</T>}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Izvedeni({ p }: { p: DemoProjekat }) {
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] md:gap-5">
      {p.izvedeni!.map((r) => (
        <li key={`${r.lokacija}-${r.godina}`} className="flex gap-3 border border-sky bg-white p-2.5 md:flex-col md:gap-0 md:p-0">
          <div className="relative h-[84px] w-[112px] flex-none overflow-hidden md:aspect-[16/10] md:h-auto md:w-full"><Photo k={r.photo} alt={r.naziv} /></div>
          <div className="flex min-w-0 flex-col gap-1 md:p-3.5">
            <span className="text-[12px] font-bold uppercase tracking-wide text-blue">{r.godina}</span>
            <h3 className="h-display m-0 text-[16px] leading-tight"><TX>{r.naziv}</TX></h3>
            <span className="text-[13px] text-muted"><TX>{r.lokacija}</TX></span>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Kontakt prodaje proizvođača (s tipa kuće ili iz podataka firme). */
function Kontakt({ inv, p, upit }: { inv: Investitor; p: DemoProjekat; upit: () => void }) {
  const tel = p.marketing?.telefon || inv.telefon;
  const mail = p.marketing?.email || inv.email;
  return (
    <section id="kontakt" aria-labelledby="kontakt-naslov" className="scroll-mt-4 px-4 pt-8 md:px-8 md:pt-12">
      <div className="flex flex-col gap-4 bg-navy p-5 text-white md:flex-row md:items-center md:justify-between md:p-8">
        <div className="flex flex-col gap-1">
          <h2 id="kontakt-naslov" className="h-display m-0 text-[22px] md:text-[28px]"><T>Kontakt prodaje</T></h2>
          <p className="m-0 text-[15px] text-white/85"><TX>{inv.naziv}</TX> · <TX>{p.marketing?.ured || inv.sjediste}</TX></p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={upit} className={dugmeZlatno}><T>Pošalji upit</T></button>
          <a href={`tel:${tel.replace(/\s/g, "")}`} className="inline-flex min-h-12 items-center bg-white px-5 text-[15px] font-bold text-navy no-underline hover:bg-ice">{tel}</a>
          <a href={`mailto:${mail}`} className="inline-flex min-h-12 items-center border border-white px-5 text-[15px] text-white no-underline hover:bg-white/10">{mail}</a>
        </div>
      </div>
    </section>
  );
}

/** Lista modela tipa: naziv (veza na model), površina, sobe, etaže, cijena, Naruči i Pošalji upit. */
function ListaModela({ inv, p, modeli, otvori, osim }: { inv: Investitor; p: DemoProjekat; modeli: Jedinica[]; otvori: (z: Zahtjev) => void; osim?: string }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-px border border-sky bg-sky p-0">
      {modeli.filter((j) => j.id !== osim).map((j) => (
        <li key={j.id} className="flex flex-col gap-3 bg-white p-4 md:flex-row md:items-center md:gap-6">
          <div className="flex min-w-0 flex-col gap-1 md:w-[220px] md:flex-none">
            <Link href={putanjaModela(inv.slug, p, j)} className="h-display text-[19px] text-navy underline-offset-2 hover:underline"><TX>{j.oznaka}</TX></Link>
            <span className="text-[13px] text-muted"><T>Model tipa kuće</T> <TX>{p.naziv}</TX></span>
          </div>
          <ul className="m-0 flex flex-1 list-none flex-wrap gap-x-5 gap-y-1 p-0 text-[15px]">
            <li><span className="text-muted"><T>Površina</T>:</span> <b>{j.detalji.povrsina} m²</b></li>
            {j.detalji.sobe && <li><span className="text-muted"><T>Sobe</T>:</span> <b><TX>{j.detalji.sobe}</TX></b></li>}
            {j.detalji.kupatila && <li><span className="text-muted"><T>Kupatila</T>:</span> <b>{j.detalji.kupatila}</b></li>}
            <li><b><Etaze n={brojEtaza(j, p.spratova)} /></b></li>
          </ul>
          <span className="h-display text-[20px] md:w-[140px] md:flex-none md:text-right">{fmtCijena(j)}</span>
          <div className="flex flex-wrap gap-2 md:flex-none">
            <button type="button" onClick={() => otvori({ vrsta: "narudzba", j })} className={dugmeNavy}><T>Naruči</T></button>
            <button type="button" onClick={() => otvori({ vrsta: "upit", j })} className={dugmeOkvir}><T>Pošalji upit</T></button>
          </div>
        </li>
      ))}
    </ul>
  );
}

/**
 * Filter modela po prostorijama (dugmad za prostorije koje ima bar jedan model); prikazuju se modeli koji imaju
 * sve označene prostorije.
 */
function FilterProstorija({ modeli, spratova, trazene, promijeni, children }: { modeli: Jedinica[]; spratova: number; trazene: string[]; promijeni: (l: string[]) => void; children: (nadjeni: Jedinica[]) => React.ReactNode }) {
  const tj = useTr();
  const imaju = new Map(modeli.map((j) => [j.id, prostorijeModela(j, spratova)]));
  const ponudjene = PROSTORIJE.filter((x) => [...imaju.values()].some((l) => l.includes(x)));
  const nadjeni = modeli.filter((j) => trazene.every((x) => imaju.get(j.id)!.includes(x)));
  return (
    <>
      {ponudjene.length > 1 && (
        <div role="group" aria-label={tj("Prostorije")} className="flex flex-wrap items-center gap-2">
          <span className="text-[14px] font-bold"><T>Modeli koji imaju:</T></span>
          {ponudjene.map((x) => {
            const on = trazene.includes(x);
            return (
              <button key={x} type="button" aria-pressed={on} onClick={() => promijeni(on ? trazene.filter((y) => y !== x) : [...trazene, x])} className={`cursor-pointer border px-3 py-1.5 text-[14px] ${on ? "border-navy bg-navy text-white" : "border-sky bg-white text-navy hover:border-navy"}`}>
                {on && "✓ "}
                {tj(x)}
              </button>
            );
          })}
          {trazene.length > 0 && (
            <button type="button" onClick={() => promijeni([])} className="cursor-pointer border-0 bg-transparent text-[14px] text-navy underline"><T>Poništi</T></button>
          )}
        </div>
      )}
      {nadjeni.length > 0 ? children(nadjeni) : <p className="m-0 bg-ice p-4 text-[15px]"><T>Nijedan model ovog tipa nema sve označene prostorije.</T></p>}
    </>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Stranica tipa kuće

/**
 * Landing stranica tipa montažne kuće: naslovna fotografija s ključnim podacima, vizualizacije, karakteristike,
 * varijacije, tipski tlocrti modela, izvedeni objekti, lista modela s narudžbom i upitom, kontakt.
 */
export function TipKuceLanding({ inv, tip }: { inv: Investitor; tip: string }) {
  const { ucitano, p, modeli } = useTipKuce(inv, tip);
  const { otvori, dijalog } = useZahtjev(inv, p);
  // filter modela po prostorijama: model mora imati sve označene
  const [trazene, setTrazene] = useState<string[]>([]);
  if (!p) return <><Mrvice inv={inv} /><NemaTipa inv={inv} ucitano={ucitano} /></>;
  const galerija = p.galerija?.length ? p.galerija : [p.photo];
  return (
    <main className="pb-12 md:pb-16">
      <Mrvice inv={inv} p={p} />
      <section aria-labelledby="tip-kuce" className="relative isolate mt-3 flex min-h-[520px] items-end overflow-hidden bg-navy text-white md:h-[min(72vh,720px)] md:min-h-[560px]">
        <div className="absolute inset-0 -z-10"><Photo k={p.photo} alt={p.naziv} /></div>
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(0,24,48,0.92)_0%,rgba(0,24,48,0.55)_45%,rgba(0,24,48,0.1)_75%)] md:bg-[linear-gradient(to_right,rgba(0,24,48,0.9)_0%,rgba(0,24,48,0.6)_40%,rgba(0,24,48,0)_70%)]" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2 md:left-8 md:top-6">
          <Oznaka boja="zlatna"><TX>{p.status}</TX></Oznaka>
          {p.render && <Oznaka boja="bijela"><T>3D prikaz</T></Oznaka>}
        </div>
        <div className="flex w-full max-w-[760px] flex-col gap-4 px-4 pb-6 pt-24 md:gap-5 md:px-8 md:pb-12">
          <div className="flex flex-col gap-1.5">
            <span className="text-[14px] text-white/85 md:text-[16px]"><T>Tip montažne kuće</T> · <Link href={putanjaInvestitora(inv)} className="text-white"><TX>{inv.naziv}</TX></Link></span>
            <h1 id="tip-kuce" className="h-display m-0 text-[36px] leading-[1.05] md:text-[60px]"><TX>{p.naziv}</TX></h1>
            {p.marketing?.slogan && <span className="text-[17px] md:text-[20px]"><TX>{p.marketing.slogan}</TX></span>}
          </div>
          <p className="m-0 max-w-[600px] text-[15px] leading-relaxed text-white/90 md:text-[17px]"><TX>{p.opis}</TX></p>
          <Podaci
            svijetla
            stavke={[
              ["Rok", <TX key="r">{p.rok}</TX>],
              ["Modela", modeli.length],
              ["Površine", p.povrsine],
              ["Etaže", <Etaze key="e" n={Math.min(3, Math.max(1, p.spratova))} />],
              ["Cijena od", p.cijenaOd],
            ]}
          />
          {p.marketing?.akcija && <p className="m-0 self-start bg-[#c9a659] px-3 py-1.5 text-[14px] font-bold"><TX>{p.marketing.akcija}</TX></p>}
          <div className="flex flex-wrap gap-3">
            <a href="#modeli" className={dugmeZlatno}><T>Pogledaj modele</T></a>
            <button type="button" onClick={() => otvori({ vrsta: "upit" })} className="inline-flex min-h-12 cursor-pointer items-center border border-white bg-transparent px-6 text-[15px] text-white hover:bg-white/10"><T>Pošalji upit</T></button>
          </div>
        </div>
      </section>

      <section aria-labelledby="vizualizacije" className={sekcija}>
        <NaslovRubrike id="vizualizacije" naslov="Vizualizacije" podnaslov="Fotografije i 3D prikazi kuće, izvana i iznutra." broj={galerija.length} />
        <Gallery photos={galerija.map((k) => ({ k, alt: p.naziv }))} total={galerija.length} tint="#e6eef5" />
      </section>

      <section aria-labelledby="karakteristike" className={sekcija}>
        <NaslovRubrike id="karakteristike" naslov="Karakteristike" podnaslov="Konstrukcija, materijali i oprema koji vrijede za sve modele ovog tipa." />
        <Karakteristike p={p} />
      </section>

      {(p.varijacije?.length ?? 0) > 0 && (
        <section aria-labelledby="varijacije" className={sekcija}>
          <NaslovRubrike id="varijacije" naslov="Varijacije" podnaslov="Izvedbe koje možete izabrati uz svaki model." broj={p.varijacije!.length} />
          <Varijacije p={p} />
        </section>
      )}

      {modeli.length > 0 && (
        <section aria-labelledby="tlocrti" className={sekcija}>
          <NaslovRubrike id="tlocrti" naslov="Tipski tlocrti" podnaslov="Raspored prostorija po modelima; klik na model otvara tlocrt i popis prostorija." broj={modeli.length} />
          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
            {modeli.map((j) => {
              const slike = j.tlocrti ?? [];
              const etaze = tlocrtModela(j, p.spratova);
              return (
                <li key={j.id}>
                  <Link href={putanjaModela(inv.slug, p, j)} className="flex h-full flex-col gap-2 border border-sky bg-white p-3 text-navy no-underline hover:border-navy">
                    {slike.length > 0 ? (
                      <div className={`grid gap-2 ${slike.length > 1 ? "grid-cols-2" : ""}`}>
                        {slike.map((t, i) => (
                          <figure key={i} className="m-0 flex flex-col gap-1">
                            {/* eslint-disable-next-line @next/next/no-img-element -- tlocrt koji je učitao proizvođač */}
                            <img src={t.slika} alt="" className="aspect-[4/3] w-full bg-white object-contain" />
                            {slike.length > 1 && <figcaption className="text-center text-[12px] text-muted"><TX>{t.etaza}</TX></figcaption>}
                          </figure>
                        ))}
                      </div>
                    ) : (
                      <div className={`grid gap-2 ${etaze.length > 1 ? "grid-cols-2" : ""}`}>
                        {etaze.map((e) => (
                          <figure key={e.naziv} className="m-0 flex flex-col gap-1">
                            <Raspored e={e} mali />
                            {etaze.length > 1 && <figcaption className="text-center text-[12px] text-muted"><TX>{e.naziv}</TX></figcaption>}
                          </figure>
                        ))}
                      </div>
                    )}
                    <span className="h-display mt-auto text-[16px]"><TX>{j.oznaka}</TX></span>
                    <span className="text-[13px] text-muted">{j.detalji.povrsina} m² · <Etaze n={etaze.length} /> · <T>{slike.length ? "Tlocrt s mjerama" : "Okvirni raspored"}</T> ›</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {(p.izvedeni?.length ?? 0) > 0 && (
        <section aria-labelledby="izvedeni" className={sekcija}>
          <NaslovRubrike id="izvedeni" naslov="Izvedeni objekti" podnaslov="Kuće ovog tipa koje smo već izgradili." broj={p.izvedeni!.length} />
          <Izvedeni p={p} />
        </section>
      )}

      <section id="modeli" aria-labelledby="modeli-naslov" className={`${sekcija} scroll-mt-4`}>
        <NaslovRubrike id="modeli-naslov" naslov="Modeli" podnaslov="Cijene ključ u ruke; klik na model vodi na tlocrt, materijale i šta je uključeno u cijenu." broj={modeli.length} />
        {modeli.length > 0 ? (
          <FilterProstorija modeli={modeli} spratova={p.spratova} trazene={trazene} promijeni={setTrazene}>
            {(nadjeni) => <ListaModela inv={inv} p={p} modeli={nadjeni} otvori={otvori} />}
          </FilterProstorija>
        ) : (
          <p className="m-0 text-[15px] text-muted"><T>Modeli ovog tipa uskoro stižu u ponudu.</T></p>
        )}
      </section>

      <Kontakt inv={inv} p={p} upit={() => otvori({ vrsta: "upit" })} />
      {dijalog}
    </main>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Stranica modela

/**
 * Stranica modela kuće: fotografije, cijena i ključni podaci s narudžbom i upitom, tlocrt s mjerama po etažama
 * i popisom prostorija, karakteristike, materijali, šta je uključeno u cijenu, ostali modeli tipa.
 */
export function ModelKuce({ inv, tip, model }: { inv: Investitor; tip: string; model: string }) {
  const { ucitano, p, modeli } = useTipKuce(inv, tip);
  const j = modeli.find((x) => modelSlug(x) === model || x.id === model);
  const { otvori, dijalog } = useZahtjev(inv, p);
  if (!p || !j) return <><Mrvice inv={inv} p={p} /><NemaTipa inv={inv} ucitano={ucitano} /></>;
  const slike = j.tlocrti ?? [];
  const etaze = tlocrtModela(j, p.spratova);
  const prostorije = prostorijeModela(j, p.spratova);
  const galerija = p.galerija?.length ? p.galerija : [p.photo];
  const { ukljuceno, nije } = cijenaUkljucuje(p.specifikacije, p.oprema);
  return (
    <main className="pb-12 md:pb-16">
      <Mrvice inv={inv} p={p} model={j.oznaka} />
      <section aria-labelledby="model" className="grid gap-5 px-4 pt-4 md:px-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(340px,1fr)] lg:gap-8">
        <Gallery photos={galerija.map((k) => ({ k, alt: j.oznaka }))} total={galerija.length} tint="#e6eef5" />
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[14px] text-muted">
              <T>Model tipa kuće</T> <Link href={putanjaTipa(inv.slug, p)}><TX>{p.naziv}</TX></Link> · <Link href={putanjaInvestitora(inv)}><TX>{inv.naziv}</TX></Link>
            </span>
            <h1 id="model" className="h-display m-0 text-[32px] leading-[1.05] md:text-[44px]"><TX>{j.oznaka}</TX></h1>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="h-display text-[30px] leading-none md:text-[36px]">{fmtCijena(j)}</span>
            {p.specifikacije?.gotovost && <span className="text-[14px] text-muted"><T>Stepen gotovosti</T>: <TX>{p.specifikacije.gotovost}</TX></span>}
          </div>
          <Podaci
            uske
            stavke={[
              ["Površina", `${j.detalji.povrsina} m²`],
              ["Sobe", <TX key="s">{j.detalji.sobe ?? "–"}</TX>],
              ["Kupatila", j.detalji.kupatila ?? "–"],
              ["Etaže", <Etaze key="e" n={etaze.length} />],
              ["Rok", <TX key="r">{p.rok}</TX>],
            ]}
          />
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={() => otvori({ vrsta: "narudzba", j })} className={`${dugmeZlatno} min-h-[52px]`}><T>Naruči</T></button>
            <button type="button" onClick={() => otvori({ vrsta: "upit", j })} className={`${dugmeOkvir} min-h-[52px]`}><T>Pošalji upit</T></button>
          </div>
          {j.opis && <p className="m-0 text-[15px] leading-relaxed text-ink"><TX>{j.opis}</TX></p>}
        </div>
      </section>

      <section aria-labelledby="tlocrt" className={sekcija}>
        {slike.length > 0 ? (
          <>
            <NaslovRubrike id="tlocrt" naslov="Tlocrt" podnaslov="Tlocrt svake etaže s mjerama i nazivima prostorija. Klik uvećava tlocrt." />
            <div className={`grid gap-6 ${slike.length > 1 ? "xl:grid-cols-2" : ""}`}>
              {slike.map((t, i) => (
                <figure key={i} className="m-0 flex flex-col gap-3 border border-sky bg-white p-3 md:p-5">
                  <figcaption className="h-display text-[18px]"><TX>{t.etaza}</TX></figcaption>
                  <SlikaTlocrta t={t} naslov={j.oznaka} />
                </figure>
              ))}
            </div>
          </>
        ) : (
          <>
            <NaslovRubrike id="tlocrt" naslov="Okvirni raspored" podnaslov="Približan raspored prostorija prema površini i broju soba. Tačan tlocrt s mjerama šalje proizvođač na upit." />
            <div className={`grid gap-6 ${etaze.length > 1 ? "lg:grid-cols-2" : ""}`}>
              {etaze.map((e) => (
                <figure key={e.naziv} className="m-0 flex flex-col gap-3 border border-sky bg-white p-3 md:p-5">
                  <figcaption className="h-display text-[18px]"><TX>{e.naziv}</TX></figcaption>
                  <div className="mx-auto w-full max-w-[560px]"><Raspored e={e} /></div>
                </figure>
              ))}
            </div>
          </>
        )}
        {prostorije.length > 0 && (
          <div className="flex flex-col gap-2">
            <h3 className="h-display m-0 text-[17px]"><T>Prostorije</T></h3>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {prostorije.map((x) => (
                <li key={x} className="border border-sky bg-ice px-3 py-1.5 text-[14px]"><TX>{x}</TX></li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section aria-labelledby="karakteristike" className={sekcija}>
        <NaslovRubrike id="karakteristike" naslov="Karakteristike" podnaslov="Podaci modela i tehnički podaci tipa kuće." />
        <Karakteristike
          p={p}
          dodatno={[
            ["Neto površina", `${j.detalji.povrsina} m²`],
          ]}
        />
      </section>

      <section aria-labelledby="materijali" className={sekcija}>
        <NaslovRubrike id="materijali" naslov="Materijali" podnaslov="Od čega je kuća napravljena, sloj po sloj." />
        <dl className="m-0 grid grid-cols-1 gap-px border border-sky bg-sky">
          {materijali(p.specifikacije).map(([dt, dd]) => (
            <div key={dt} className="grid gap-1 bg-white px-4 py-3 md:grid-cols-[220px_1fr] md:gap-4">
              <dt className="text-[14px] font-bold"><T>{dt}</T></dt>
              <dd className="m-0 text-[15px] text-ink">{dd.split(": ").map((d, i) => <span key={i}>{i > 0 && ": "}<TX>{d}</TX></span>)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="cijena" className={sekcija}>
        <NaslovRubrike id="cijena" naslov="Šta je uključeno u cijenu" podnaslov="Cijena modela i radovi koje naručilac obezbjeđuje sam." />
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          <div className="flex flex-col gap-3 border border-sky bg-white p-4 md:p-5">
            <h3 className="h-display m-0 text-[17px]"><TF s="Uključeno u cijenu {c}" v={{ c: fmtCijena(j) }} /></h3>
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px]">
              {ukljuceno.map((x) => <li key={x} className="flex gap-2"><span aria-hidden="true" className="font-bold text-[#1e5e3a]">✓</span><TX>{x}</TX></li>)}
            </ul>
          </div>
          <div className="flex flex-col gap-3 border border-sky bg-ice p-4 md:p-5">
            <h3 className="h-display m-0 text-[17px]"><T>Nije uključeno</T></h3>
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px]">
              {nije.map((x) => <li key={x} className="flex gap-2"><span aria-hidden="true" className="font-bold text-muted">–</span><TX>{x}</TX></li>)}
            </ul>
          </div>
        </div>
      </section>

      {(p.varijacije?.length ?? 0) > 0 && (
        <section aria-labelledby="varijacije" className={sekcija}>
          <NaslovRubrike id="varijacije" naslov="Varijacije" podnaslov="Izvedbe koje možete izabrati uz ovaj model." broj={p.varijacije!.length} />
          <Varijacije p={p} />
        </section>
      )}

      {modeli.length > 1 && (
        <section aria-labelledby="ostali" className={sekcija}>
          <NaslovRubrike id="ostali" naslov="Ostali modeli ovog tipa" podnaslov="Isti tip kuće u drugim veličinama." broj={modeli.length - 1} />
          <ListaModela inv={inv} p={p} modeli={modeli} otvori={otvori} osim={j.id} />
        </section>
      )}

      <Kontakt inv={inv} p={p} upit={() => otvori({ vrsta: "upit", j })} />
      {dijalog}
    </main>
  );
}

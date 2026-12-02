"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Podijeli } from "@/components/oglas2/Podijeli";
import { dodajPredlozak, obrisiPredlozak, type DemoOglas, type Korisnik, type VlastitiPredlozak } from "@/lib/auth/demo";
import type { Stanje } from "@/lib/auth/useNalog";
import { logoFirmeNaObjavama, rastavi } from "@/lib/korisnici";
import { fotografijeOglasa, FORMATI, FORMATI_REDOM, oznakaOglasa, PREDLOSCI, type Format, type Predlozak, type ZahtjevSlike } from "@/lib/objave";
import { smanjiSliku } from "./slike";
import { DemoNapomena, Kartica, Poruka, btnMalo, btnSek, selectCls } from "./ui";

import { T, TF, TX } from "@/components/T";
import { useTr } from "@/lib/useTrziste";
/** Kratki nazivi mreža (tekst objave i oznaka izvora u linku). */
const MREZE: Record<Format, string> = { facebook: "Facebook", instagram: "Instagram", prica: "Priča / Reels", linkedin: "LinkedIn", x: "X (Twitter)" };
/** utm_source po mreži. */
const IZVOR: Record<Format, string> = { facebook: "facebook", instagram: "instagram", prica: "instagram_stories", linkedin: "linkedin", x: "x" };

function hestegovi(o: DemoOglas) {
  const mjesto = o.mjesto.split(",")[0].trim().replace(/\s+/g, "");
  const kat = (o.kategorija ?? "nekretnine").toLowerCase().replace(/\s+/g, "");
  return [`#${mjesto}`, `#${kat}`, "#nekretnine", "#kvadrator", /\/(mj|noć)/.test(o.cijena) ? "#najam" : "#prodaja"];
}

/** Prijedlog teksta objave iz podataka oglasa, prilagođen mreži (u pravoj verziji može ga pisati AI). */
function tekstObjave(o: DemoOglas, mreza: Format, firma: string, link: string) {
  const najam = /\/(mj|noć)/.test(o.cijena);
  const tagovi = hestegovi(o);
  const opis = o.opis ?? "Nekretnina u odličnom stanju, spremna za useljenje.";
  switch (mreza) {
    case "instagram":
      return [
        `${najam ? "Za najam" : "Na prodaju"}: ${o.naslov} 📍 ${o.mjesto}`,
        "",
        opis,
        "",
        `💰 ${o.cijena}`,
        "📩 Pošaljite nam poruku ili pogledajte oglas (link u opisu profila).",
        "",
        [...tagovi, "#dom", "#bih", "#realestate"].join(" "),
      ].join("\n");
    case "prica":
      return [`${najam ? "Za najam" : "Na prodaju"} 📍 ${o.mjesto.split(",")[0]}`, `💰 ${o.cijena}`, "", "👆 Dodajte naljepnicu s linkom:", link].join("\n");
    case "linkedin":
      return [
        `${najam ? "Nova ponuda za najam" : "Nova ponuda u prodaji"}: ${o.naslov}, ${o.mjesto}.`,
        "",
        opis,
        "",
        `Cijena: ${o.cijena}.`,
        `Za razgledanje i dodatne informacije obratite se timu ${firma}.`,
        "",
        `Detalji i fotografije: ${link}`,
        "",
        ["#nekretnine", "#realestate", tagovi[0]].join(" "),
      ].join("\n");
    case "x": {
      const t = `🏡 ${o.naslov}, ${o.mjesto.split(",")[0]} · ${o.cijena}`;
      return [t.length > 180 ? `${t.slice(0, 177)}…` : t, link, `${tagovi[0]} #nekretnine`].join("\n");
    }
    default:
      return [
        `🏡 ${o.naslov.toUpperCase()}`,
        `📍 ${o.mjesto} · ${najam ? "najam" : "prodaja"} · ${o.cijena}`,
        "",
        opis,
        "",
        `Za razgledanje i sve informacije javite se agenciji ${firma} porukom ili pozivom.`,
        `Kompletan oglas s fotografijama: ${link}`,
        "",
        tagovi.join(" "),
      ].join("\n");
  }
}

const slugTeksta = (s: string) =>
  s
    .toLowerCase()
    .replace(/[čć]/g, "c")
    .replace(/ž/g, "z")
    .replace(/š/g, "s")
    .replace(/đ/g, "dj")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Link oglasa s oznakama izvora (UTM): utm_source = mreža, utm_medium = social, utm_campaign = oglas. */
function linkOglasa(o: DemoOglas, mreza: Format) {
  const p = new URLSearchParams({ utm_source: IZVOR[mreza], utm_medium: "social", utm_campaign: slugTeksta(o.naslov) });
  return `${window.location.origin}/oglas/${o.id}?${p}`;
}

// ---------------------------------------------------------------------------------------------------------------

type Izbor = { tip: Exclude<Predlozak, "vlastiti"> } | { tip: "vlastiti"; id: string };
type Slika = { format: Format; url: string | null; greska?: boolean };

/** Marketing → Objave za društvene mreže: predložak, tekst i slike za svih pet formata. */
export function ObjaveMreze({ s, k, oglasi, idi }: { s: Stanje; k: Korisnik; oglasi: DemoOglas[]; idi: () => void }) {
  const tj = useTr();
  const aktivni = oglasi.filter((o) => o.aktivan && !o.sakriven);
  const ko = rastavi(k.sifra) && k.firmaId ? k.firmaId : k.id;
  const moji = (s.baza.predlosci ?? []).filter((p) => p.ko === ko);
  const sLogom = logoFirmeNaObjavama(k.sifra);
  const logo = sLogom ? (s.firma?.logo ?? null) : null;
  const firma = s.firma?.naziv ?? "Kvadrator";

  const [oglasId, setOglasId] = useState("");
  const [mreza, setMreza] = useState<Format>("facebook");
  const [izbor, setIzbor] = useState<Izbor>({ tip: "klasicni" });
  const [noviOtvoren, setNoviOtvoren] = useState(false);
  const [tekst, setTekst] = useState("");
  const [kopirano, setKopirano] = useState(false);
  const [pripremljeno, setPripremljeno] = useState<{ o: DemoOglas; mreza: Format; link: string } | null>(null);
  const [slike, setSlike] = useState<Slika[]>([]);
  const [radi, setRadi] = useState(false);
  const urlovi = useRef<string[]>([]);

  // oslobodi slike iz memorije kad se komponenta zatvori
  useEffect(() => () => urlovi.current.forEach((u) => URL.revokeObjectURL(u)), []);

  const vlastiti = izbor.tip === "vlastiti" ? moji.find((p) => p.id === izbor.id) : undefined;
  // obrisan vlastiti predložak → nazad na klasični
  const izborOk: Izbor = izbor.tip === "vlastiti" && !vlastiti ? { tip: "klasicni" } : izbor;

  async function pripremi() {
    const o = aktivni.find((x) => x.id === (oglasId || aktivni[0].id))!;
    const link = linkOglasa(o, mreza);
    setTekst(tekstObjave(o, mreza, firma, link));
    setPripremljeno({ o, mreza, link });
    setKopirano(false);
    setRadi(true);
    urlovi.current.forEach((u) => URL.revokeObjectURL(u));
    urlovi.current = [];
    setSlike(FORMATI_REDOM.map((f) => ({ format: f, url: null })));
    const osnova: Omit<ZahtjevSlike, "format"> & { kategorija?: string } = {
      foto: fotografijeOglasa(o)[0],
      predlozak: izborOk.tip,
      naslov: o.naslov,
      mjesto: o.mjesto,
      cijena: o.cijena,
      oznaka: oznakaOglasa(o.kategorija, o.cijena),
      kategorija: o.kategorija,
      logo,
      vlastiti: vlastiti ? { slika: vlastiti.slika, polozaj: vlastiti.polozaj, podloga: vlastiti.podloga, sFotografijom: vlastiti.sFotografijom } : null,
    };
    await Promise.all(
      FORMATI_REDOM.map(async (format) => {
        let novo: Slika;
        try {
          const r = await fetch("/api/slika-objave", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...osnova, format }) });
          if (!r.ok) throw new Error();
          const url = URL.createObjectURL(await r.blob());
          urlovi.current.push(url);
          novo = { format, url };
        } catch {
          novo = { format, url: null, greska: true };
        }
        setSlike((st) => st.map((x) => (x.format === format ? novo : x)));
      }),
    );
    setRadi(false);
  }

  const imeFajla = (f: Format) => `kvadrator-${slugTeksta(pripremljeno?.o.naslov ?? "objava").slice(0, 50)}-${f}.png`;
  function preuzmi(sl: Slika) {
    if (!sl.url) return;
    const a = document.createElement("a");
    a.href = sl.url;
    a.download = imeFajla(sl.format);
    a.click();
  }

  return (
    <Kartica naslov="Objave za društvene mreže">
      <p className="m-0 text-[15px] text-muted">
        <T>Odaberite oglas, predložak i mrežu. Kvadrator pripremi tekst objave i slike u veličinama za Facebook, Instagram, priče, LinkedIn i X.</T>
      </p>

      {/* logo na slikama */}
      {sLogom ? (
        logo ? (
          <p className="m-0 text-[14px] text-muted"><TF s="Na slikama je logo firme {a}, a logo Kvadratora stoji diskretno u donjem uglu." v={{ a: firma }} /></p>
        ) : (
          <Poruka tip="info">
            <T>Firma još nema logo, pa slike nose logo Kvadratora.</T>{" "}
            <button type="button" className="cursor-pointer border-0 bg-transparent p-0 font-bold text-navy underline" onClick={idi}>
              <T>Dodajte logo u Mom profilu</T>
            </button>
            .
          </Poruka>
        )
      ) : (
        <p className="m-0 text-[14px] text-muted"><T>Na slikama je logo Kvadratora. Vlastiti logo na objavama imaju agencije, investitori i druge firme s timom.</T></p>
      )}

      {/* predlošci */}
      <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
        <legend className="mb-2.5 p-0 text-sm font-bold"><T>Predložak</T></legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {PREDLOSCI.map((p) => (
            <PlocicaPredloska key={p.id} izabran={izborOk.tip === p.id} naziv={p.naziv} opis={p.opis} onClick={() => setIzbor({ tip: p.id })}>
              <Shema id={p.id} />
            </PlocicaPredloska>
          ))}
          {moji.map((p) => (
            <PlocicaPredloska
              key={p.id}
              izabran={izborOk.tip === "vlastiti" && izborOk.id === p.id}
              naziv={p.naziv}
              opis="Vaš predložak"
              onClick={() => setIzbor({ tip: "vlastiti", id: p.id })}
              obrisi={() => {
                if (confirm(`Obrisati predložak „${p.naziv}”?`)) obrisiPredlozak(p.id);
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.slika} alt="" className="h-full w-full object-cover" />
            </PlocicaPredloska>
          ))}
          <button
            type="button"
            aria-expanded={noviOtvoren}
            onClick={() => setNoviOtvoren((x) => !x)}
            className="flex min-h-[170px] cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-navy bg-white p-3 text-center text-[14px] text-navy hover:bg-ice"
          >
            <span className="text-[28px] leading-none" aria-hidden="true">
              +
            </span>
            <span className="font-bold"><T>Dodaj svoj predložak</T></span>
            <span className="text-[13px] text-muted"><T>Vaša pozadina, prilagođena svim mrežama</T></span>
          </button>
        </div>
      </fieldset>

      {noviOtvoren && (
        <NoviPredlozak
          ko={ko}
          onSacuvan={(p) => {
            setIzbor({ tip: "vlastiti", id: p.id });
            setNoviOtvoren(false);
          }}
          onOdustani={() => setNoviOtvoren(false)}
        />
      )}

      {/* oglas i mreža */}
      {aktivni.length === 0 ? (
        <p className="m-0 text-muted"><T>Nema aktivnih oglasa.</T></p>
      ) : (
        <div className="grid gap-3 md:grid-cols-[2fr_1fr_auto] md:items-end">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="ob-oglas" className="text-sm font-bold">
              <T>Oglas</T>
            </label>
            <select id="ob-oglas" className={`${selectCls} h-[52px]`} value={oglasId || aktivni[0].id} onChange={(e) => setOglasId(e.target.value)}>
              {aktivni.map((o) => (
                <option key={o.id} value={o.id}>
                  {tj(String(o.naslov))}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="ob-mreza" className="text-sm font-bold">
              <T>Tekst za mrežu</T>
            </label>
            <select id="ob-mreza" className={`${selectCls} h-[52px]`} value={mreza} onChange={(e) => setMreza(e.target.value as Format)}>
              {FORMATI_REDOM.map((m) => (
                <option key={m} value={m}>
                  {tj(String(MREZE[m]))}
                </option>
              ))}
            </select>
          </div>
          <button type="button" className="btn-primary h-[52px] px-6 text-base" disabled={radi} onClick={pripremi}>
            <TX>{radi ? "Pripremam…" : "Pripremi objavu"}</TX>
          </button>
        </div>
      )}

      {/* rezultat */}
      {pripremljeno && (
        <div className="flex flex-col gap-5 border-t border-line-soft pt-4">
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm font-bold"><T>Slike za sve mreže</T></span>
              <button type="button" className={btnSek} disabled={radi || slike.every((x) => !x.url)} onClick={() => slike.forEach((x, i) => setTimeout(() => preuzmi(x), i * 350))}>
                <T>Preuzmi sve slike</T>
              </button>
            </div>
            <div className="grid grid-cols-2 items-start gap-3 md:grid-cols-3 xl:grid-cols-5">
              {slike.map((sl) => {
                const f = FORMATI[sl.format];
                return (
                  <figure key={sl.format} className="m-0 flex flex-col gap-2">
                    <div className="flex items-center justify-center border border-sky bg-ice" style={{ aspectRatio: `${f.width} / ${f.height}` }}>
                      {sl.url ? (
                        // eslint-disable-next-line @next/next/no-img-element -- slika napravljena na serveru, čuva se samo u pregledniku
                        <img src={sl.url} alt={`${f.naziv}: ${pripremljeno.o.naslov}`} className="block h-full w-full" />
                      ) : (
                        <span className="px-2 text-center text-[13px] text-muted"><TX>{sl.greska ? "Slika nije napravljena." : "Pripremam…"}</TX></span>
                      )}
                    </div>
                    <figcaption className="flex flex-col gap-1.5">
                      <span className="text-[14px] font-bold text-navy"><TX>{f.naziv}</TX></span>
                      <span className="text-[13px] text-muted">{f.opis} px</span>
                      <button type="button" className={`${btnMalo} self-start`} disabled={!sl.url} onClick={() => preuzmi(sl)}>
                        <T>Preuzmi</T>
                      </button>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>

          <div className="grid items-start gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="flex flex-col gap-2.5">
              <label htmlFor="ob-tekst" className="text-sm font-bold">
                Tekst objave ({MREZE[pripremljeno.mreza]})
              </label>
              <textarea id="ob-tekst" rows={11} value={tekst} onChange={(e) => setTekst(e.target.value)} className="field h-auto resize-y px-3 py-2.5 text-[15px] leading-[1.5]" />
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" className={btnSek} onClick={() => navigator.clipboard?.writeText(tekst).then(() => setKopirano(true))}>
                  <T>Kopiraj tekst</T>
                </button>
                {pripremljeno.mreza === "x" && <span className={`text-[13px] ${tekst.length > 280 ? "font-bold text-[#8e2a1f]" : "text-muted"}`}>{tekst.length} / 280 znakova</span>}
                {kopirano && <Poruka tip="uspjeh"><T>Tekst je kopiran.</T></Poruka>}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-sm font-bold"><T>Link oglasa s oznakom izvora</T></span>
              <code className="block break-all border border-sky bg-ice px-3 py-2 text-[13px]"><TX>{pripremljeno.link}</TX></code>
              <p className="m-0 text-[13px] text-muted">
                Oznaka izvora ({MREZE[pripremljeno.mreza]}) govori analitici odakle je posjetilac došao.
                {pripremljeno.mreza === "instagram" && " Na Instagramu link stavite u opis profila ili u priču."}
              </p>
              <Podijeli url={pripremljeno.link} tekst={`${pripremljeno.o.naslov}, ${pripremljeno.o.cijena}`} naslov="Podijeli odmah" />
              <DemoNapomena><T>Demo: javna stranica oglasa napravljenog u profilu radi samo u ovom pregledniku dok ne povežemo bazu.</T></DemoNapomena>
            </div>
          </div>
        </div>
      )}
    </Kartica>
  );
}

// ---------------------------------------------------------------------------------------------------------------

function PlocicaPredloska({
  izabran,
  naziv,
  opis,
  onClick,
  obrisi,
  children,
}: {
  izabran: boolean;
  naziv: string;
  opis: string;
  onClick: () => void;
  obrisi?: () => void;
  children: ReactNode;
}) {
  return (
    <div className="relative flex">
      <button
        type="button"
        aria-pressed={izabran}
        onClick={onClick}
        title={opis}
        className={`flex w-full cursor-pointer flex-col gap-2 border bg-white p-2.5 text-left hover:bg-ice ${izabran ? "border-navy outline outline-2 outline-navy" : "border-sky"}`}
      >
        <span className="flex aspect-[4/5] w-full overflow-hidden bg-ice">{children}</span>
        <span className="text-[14px] font-bold leading-tight text-navy"><TX>{naziv}</TX></span>
        <span className="text-[12px] leading-snug text-muted"><TX>{opis}</TX></span>
      </button>
      {obrisi && (
        <button
          type="button"
          onClick={obrisi}
          aria-label={`Obriši predložak ${naziv}`}
          className="absolute right-1.5 top-1.5 flex h-7 w-7 cursor-pointer items-center justify-center border border-sky bg-white text-[16px] leading-none text-navy hover:bg-ice"
        >
          ×
        </button>
      )}
    </div>
  );
}

/** Mala skica rasporeda predloška (bez stvarne slike, da se ništa ne generiše unaprijed). */
function Shema({ id }: { id: Exclude<Predlozak, "vlastiti"> }) {
  const foto = "bg-[linear-gradient(160deg,#9cc9e4,#3399cc)]";
  const linija = (w: string, boja = "bg-navy") => <span className={`block h-[5px] ${w} ${boja}`} />;
  switch (id) {
    case "puna":
      return (
        <span className={`relative flex h-full w-full flex-col justify-end gap-1 p-2 ${foto}`}>
          <span className="absolute left-2 top-2 h-2.5 w-7 bg-white" />
          <span className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_40%,rgba(0,51,102,0.9))]" />
          <span className="relative flex flex-col gap-1">
            {linija("w-4/5", "bg-white")}
            {linija("w-1/2", "bg-white/70")}
            <span className="block h-2.5 w-2/5 bg-sun" />
          </span>
        </span>
      );
    case "okvir":
      return (
        <span className="flex h-full w-full flex-col gap-1 bg-navy p-1.5">
          <span className="flex h-3.5 items-center justify-between bg-white px-1">
            <span className="block h-1.5 w-5 bg-navy" />
            <span className="block h-2 w-4 bg-navy" />
          </span>
          <span className={`flex-1 ${foto}`} />
          {linija("w-4/5", "bg-white")}
          {linija("w-1/2", "bg-white/60")}
        </span>
      );
    case "cijena":
      return (
        <span className={`relative flex h-full w-full flex-col justify-end ${foto}`}>
          <span className="absolute left-2 top-2 h-2.5 w-7 bg-white" />
          <span className="ml-2 block h-5 w-3/5 bg-sun" />
          <span className="flex flex-col gap-1 bg-navy p-1.5">
            {linija("w-4/5", "bg-white")}
            {linija("w-1/2", "bg-white/60")}
          </span>
        </span>
      );
    case "minimal":
      return (
        <span className="flex h-full w-full flex-col items-center gap-1 bg-ice p-2">
          <span className={`w-full flex-1 border-2 border-white ${foto}`} />
          <span className="block h-2 w-6 bg-navy" />
          <TX>{linija("w-4/5")}</TX>
          <span className="block h-2 w-2/5 bg-navy/80" />
        </span>
      );
    default:
      return (
        <span className="flex h-full w-full flex-col bg-white">
          <span className={`h-[58%] ${foto}`} />
          <span className="flex flex-1 flex-col gap-1 p-1.5">
            <span className="block h-2 w-6 bg-navy" />
            {linija("w-4/5")}
            {linija("w-1/2", "bg-muted/50")}
            <span className="mt-auto block h-2.5 w-2/5 bg-navy" />
          </span>
        </span>
      );
  }
}

// ---------------------------------------------------------------------------------------------------------------

const POLOZAJI: Record<VlastitiPredlozak["polozaj"], string> = { dole: "Dolje", centar: "U sredini", gore: "Gore" };
const PODLOGE: Record<VlastitiPredlozak["podloga"], string> = { tamna: "Tamna traka", svijetla: "Svijetla traka", bez: "Bez trake (samo tekst)" };

/** Upload vlastitog predloška: pozadina se razvuče/izreže za svaku mrežu, a podaci oglasa idu na odabrano mjesto. */
function NoviPredlozak({ ko, onSacuvan, onOdustani }: { ko: string; onSacuvan: (p: VlastitiPredlozak) => void; onOdustani: () => void }) {
  const tj = useTr();
  const [slika, setSlika] = useState<string | null>(null);
  const [greska, setGreska] = useState<string | null>(null);
  const [radi, setRadi] = useState(false);
  return (
    <form
      className="flex flex-col gap-4 border border-sky bg-ice p-4 md:p-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (!slika) return setGreska("Odaberite sliku predloška.");
        const f = new FormData(e.currentTarget);
        const r = dodajPredlozak({
          ko,
          naziv: String(f.get("naziv")).trim() || "Moj predložak",
          slika,
          polozaj: f.get("polozaj") as VlastitiPredlozak["polozaj"],
          podloga: f.get("podloga") as VlastitiPredlozak["podloga"],
          sFotografijom: f.get("foto") === "on",
        });
        if (!r.ok) return setGreska(r.greska);
        onSacuvan(r.data);
      }}
    >
      <span className="text-[16px] font-bold text-navy"><T>Novi predložak</T></span>
      <p className="m-0 text-[14px] text-muted">
        Postavite pozadinu (npr. dizajn s bojama i elementima vaše firme). Ista pozadina se automatski prilagodi za sve mreže: izreže se na veličinu svake slike, a podaci oglasa i logo
        dođu na mjesto koje odaberete. Najbolje radi slika od najmanje 1600 px, s važnim elementima bliže sredini.
      </p>
      <div className="grid gap-4 md:grid-cols-[220px_1fr]">
        <div className="flex flex-col gap-2">
          <div className="flex aspect-[4/5] items-center justify-center overflow-hidden border border-dashed border-navy bg-white">
            {slika ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={slika} alt={tj("Pozadina predloška")} className="h-full w-full object-cover" />
            ) : (
              <span className="px-3 text-center text-[13px] text-muted"><T>Pregled pozadine</T></span>
            )}
          </div>
          <label className={`${btnSek} cursor-pointer ${radi ? "opacity-60" : ""}`}>
            <TX>{slika ? "Zamijeni sliku" : "Odaberi sliku"}</TX>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              className="sr-only"
              disabled={radi}
              onChange={async (e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (!file) return;
                setRadi(true);
                setGreska(null);
                try {
                  setSlika((await smanjiSliku(file, { maxW: 1600, maxH: 1600, tip: "image/jpeg", kvalitet: 0.82 })).src);
                } catch (err) {
                  setGreska(err instanceof Error ? err.message : "Slika se ne može otvoriti.");
                } finally {
                  setRadi(false);
                }
              }}
            />
          </label>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="np-naziv" className="text-sm font-bold">
              <T>Naziv predloška</T>
            </label>
            <input id="np-naziv" name="naziv" className="field px-3" maxLength={40} placeholder={tj("npr. Jesenska akcija")} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="np-polozaj" className="text-sm font-bold">
                <T>Gdje idu podaci oglasa</T>
              </label>
              <select id="np-polozaj" name="polozaj" className={`${selectCls} h-[52px]`} defaultValue="dole">
                {Object.entries(POLOZAJI).map(([v, n]) => (
                  <option key={v} value={v}>
                    {tj(String(n))}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="np-podloga" className="text-sm font-bold">
                <T>Podloga ispod teksta</T>
              </label>
              <select id="np-podloga" name="podloga" className={`${selectCls} h-[52px]`} defaultValue="tamna">
                {Object.entries(PODLOGE).map(([v, n]) => (
                  <option key={v} value={v}>
                    {tj(String(n))}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <label className="flex cursor-pointer items-center gap-2.5 text-[15px]">
            <input type="checkbox" name="foto" defaultChecked className="h-5 w-5 accent-navy" />
            <T>Ubaci fotografiju oglasa u predložak</T>
          </label>
          {greska && <Poruka tip="greska"><TX>{greska}</TX></Poruka>}
          <div className="mt-auto flex flex-wrap gap-2">
            <button type="submit" className="btn-primary h-[52px] px-8 text-base" disabled={radi}>
              <T>Sačuvaj predložak</T>
            </button>
            <button type="button" className={btnSek} onClick={onOdustani}>
              <T>Odustani</T>
            </button>
          </div>
          <DemoNapomena><T>Demo: predložak se čuva samo u ovom pregledniku.</T></DemoNapomena>
        </div>
      </div>
    </form>
  );
}

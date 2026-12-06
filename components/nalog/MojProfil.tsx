"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  azurirajFirmu,
  azurirajProfil,
  besplatnihOvogMjeseca,
  dodajOglas,
  izdvojiOglas,
  jeIzdvojen,
  odjava,
  otkaziPoziv,
  postaviLogo,
  postaviSlikuKorisnika,
  promijeniPaket,
  stanjeKredita,
  postaviUvidUHistoriju,
  postaviOglas,
  pozovi,
  promijeniUloguClana,
  ukloniIzTima,
  type DemoOglas,
  type Korisnik,
} from "@/lib/auth/demo";
import { useNalog, type Stanje } from "@/lib/auth/useNalog";
import { jeJavan, kategorijaOglasa, tipOglasa } from "./oglasDemo";
import {
  dosegOglasa,
  GRUPE,
  ima,
  imaPakete,
  jeVlasnik,
  imaAlate,
  jeInterni,
  kojiTipoviImaju,
  limiti,
  logoFirmeNaObjavama,
  nazivTipa,
  nazivUloge,
  OPCIJE,
  opcije,
  PAKETI,
  PAKETI_REDOM,
  rastavi,
  sifraTima,
  smijeBrisatiOglase,
  smijeUredjivatiOglase,
  ULOGE,
  type Opcija,
  type Uloga,
} from "@/lib/korisnici";
import { Photo } from "@/components/Photo";
import { FOTO_KATEGORIJE, fotografijeOglasa } from "@/lib/objave";
import { DrustveneMreze } from "./DrustveneMreze";
import { UpitiTab, upitaNaCekanju } from "./Poruke";
import { CijenaDijalog, datumObjave, grad, nazivProdaje, HistorijskiPodaci, ObrisiDijalog, ProdanoDijalog, rastaviCijenu, regijaOglasa } from "./Zavrseni";
import { KorisnikAvatar } from "./KorisnikAvatar";
import { ProjektiTab } from "./Projekti";
import { INVESTITORI, putanjaInvestitora } from "@/lib/investitori";
import { ObjaveMreze } from "./ObjaveMreze";
import { kvadratnaSlika, smanjiSliku } from "./slike";
import { KreditiTab, Novcic } from "./Krediti";
import { CIJENA_PAKETA, fmtKrediti, IZDVAJANJE, novcanik, smijeKupovati } from "@/lib/krediti";
import { Brava, DemoNapomena, Dijalog, Kartica, Kvacica, NaslovStranice, Polje, Poruka, Ucitavanje, btnMalo, btnSek, selectCls } from "./ui";

import { T, TF, TX } from "@/components/T";
import { useTr } from "@/lib/useTrziste";
type Tab = "oglasi" | "projekti" | "tipovi" | "upiti" | "statistika" | "marketing" | "tim" | "paket" | "krediti" | "podaci" | "zavrseni";
const fmtLimit = (n: number) => (n === Infinity ? "neograničeno" : String(n));

function NijePrijavljen() {
  return (
    <div className="max-w-[560px] px-4 md:px-8">
      <Kartica naslov="Niste prijavljeni">
        <p className="m-0 text-[15px] text-muted"><T>Za pristup profilu i alatima prijavite se ili napravite novi nalog.</T></p>
        <div className="flex flex-wrap gap-2.5">
          <Link href="/prijava" className="btn-primary h-[52px] px-8 text-base">
            <T>Prijava</T>
          </Link>
          <Link href="/registracija" className={`${btnSek} h-[52px] px-6`}>
            <T>Registracija</T>
          </Link>
        </div>
      </Kartica>
    </div>
  );
}

/** Profilna slika, logo firme ili zadani avatar (isto pravilo kao u zaglavlju). */
export function Avatar({ k, logo, velicina = 64 }: { k: Korisnik; logo?: string | null; velicina?: number }) {
  return <KorisnikAvatar slika={k.slika} logo={logo} ime={k.ime} velicina={velicina} className={k.slika ? "border border-[#e8dcc0] bg-white" : ""} />;
}

/** Javna (landing) stranica firme, ako je firma ima: investitori u novogradnji. */
const landingFirme = (firmaId?: string) => {
  const inv = firmaId ? INVESTITORI.find((i) => i.firmaId === firmaId) : undefined;
  return inv ? putanjaInvestitora(inv) : undefined;
};

/** Zaglavlje Mog profila i Alata: naziv firme (ili ime), ime i tip korisnika, logo firme; desno dugmad. */
function ZaglavljeNaloga({ s, k, stranica }: { s: Stanje; k: Korisnik; stranica: "profil" | "alati" }) {
  const router = useRouter();
  return (
    <NaslovStranice
      naslov={s.firma?.naziv ?? k.ime}
      href={landingFirme(s.firma?.id)}
      opis={
        <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          {s.firma && <span className="font-bold text-ink"><TX>{k.ime}</TX></span>}
          <span className="border border-[#c9a659] bg-white px-2 py-0.5 text-[13px] leading-tight text-ink"><TX>{nazivTipa(k.sifra)}</TX></span>
        </span>
      }
      logo={
        s.firma?.logo ? (
          <span className="flex h-[64px] max-w-[220px] items-center border border-[#e8dcc0] bg-white px-3 py-2 md:h-[72px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.firma.logo.src} alt={`Logo: ${s.firma.naziv}`} className="max-h-full max-w-full object-contain" />
          </span>
        ) : stranica === "profil" ? (
          <Avatar k={k} logo={s.firma?.logo?.src} />
        ) : undefined
      }
    >
      {jeInterni(k.sifra) && (
        <Link href="/panel" className="btn-primary min-h-11 px-5 text-[15px] font-normal">
          <T>Kontrolni panel</T>
        </Link>
      )}
      {stranica === "profil" && imaAlate(k.sifra) && (
        <Link href="/alati" className="btn-primary min-h-11 px-5 text-[15px] font-normal">
          <T>Alati</T>
        </Link>
      )}
      {stranica === "alati" && (
        <Link href="/moj-profil" className={btnSek}>
          <T>Moj profil</T>
        </Link>
      )}
      <button
        type="button"
        className={btnSek}
        onClick={() => {
          odjava();
          router.push("/");
        }}
      >
        <T>Odjava</T>
      </button>
    </NaslovStranice>
  );
}

/** Moj profil: lični podaci, profilna slika, adresa i podaci firme s logom. Sve ostalo je na stranici Alati. */
export function MojProfil() {
  const s = useNalog();
  if (!s) return <Ucitavanje />;
  const k = s.korisnik;
  if (!k) return <NijePrijavljen />;
  return (
    <>
      <ZaglavljeNaloga s={s} k={k} stranica="profil" />
      <div className="max-w-[1200px] px-4 md:px-8">
        <Podaci s={s} k={k} />
      </div>
    </>
  );
}

/**
 * Alati, dijelovi redom: Oglasi, Projekti (samo investitori), Tipovi kuća (samo proizvođači montažnih kuća), Upiti, Statistika, Marketing, Tim, Paket, Historijski podaci.
 * Vidljivi su samo dijelovi koji imaju smisla za tip korisnika (npr. Tim samo za firme s timom);
 * unutar dijela, opcije koje tip nema prikazane su zaključane.
 */
export function Alati() {
  const tj = useTr();
  const s = useNalog();
  const router = useRouter();
  // izabrani dio je u adresi (?tab=krediti), pa na njega vode i linkovi iz zaglavlja i arhive oglasa
  const izabran = useSearchParams().get("tab") as Tab | null;
  const setTab = (t: Tab) => router.replace(`/alati?tab=${t}`, { scroll: false });
  const [statOglas, setStatOglas] = useState<string | null>(null);

  if (!s) return <Ucitavanje />;
  const { korisnik: k } = s;
  if (!k) return <NijePrijavljen />;
  if (!imaAlate(k.sifra))
    return (
      <>
        <ZaglavljeNaloga s={s} k={k} stranica="alati" />
        <div className="max-w-[560px] px-4 md:px-8">
          <Kartica naslov="Alati nisu dostupni">
            <p className="m-0 text-[15px] text-muted"><T>Interni korisnici Kvadratora rade u kontrolnom panelu.</T></p>
          </Kartica>
        </div>
      </>
    );

  // logo i podaci firme su u Mom profilu
  const idi = (t: Tab) => (t === "podaci" ? router.push("/moj-profil") : setTab(t));
  const oglasivac = ima(k.sifra, "objava") || dosegOglasa(k.sifra) === "firma";
  const tabovi = (
    [
      ["oglasi", "Oglasi", oglasivac],
      // projekti novogradnje: samo firme investitora
      ["projekti", "Projekti", rastavi(k.sifra)?.grupa === "N"],
      // tipovi kuća: proizvođači montažnih kuća (iste stranice kao projekti, jedinice su modeli kuća)
      ["tipovi", "Tipovi kuća", rastavi(k.sifra)?.grupa === "MK"],
      ["upiti", "Upiti", oglasivac],
      ["statistika", "Statistika", oglasivac],
      ["marketing", "Marketing", oglasivac],
      ["tim", "Tim", ima(k.sifra, "tim")],
      ["paket", "Paket", true],
      ["krediti", "Krediti", true],
      ["zavrseni", "Historijski podaci", oglasivac],
    ] as [Tab, string, boolean][]
  ).filter(([, , vidi]) => vidi);
  const cekaju = upitaNaCekanju(s, k);
  const tab = tabovi.some(([id]) => id === izabran) ? izabran! : tabovi[0][0];

  return (
    <>
      <ZaglavljeNaloga s={s} k={k} stranica="alati" />
      <div className="max-w-[1200px] px-4 md:px-8">
        <nav aria-label={tj("Alati")} className="mb-5 flex gap-1 overflow-x-auto border-b border-sky [scrollbar-width:none]">
          {tabovi.map(([id, naziv]) => (
            <button
              key={id}
              type="button"
              aria-current={tab === id ? "page" : undefined}
              onClick={() => setTab(id)}
              className={`-mb-px min-h-11 shrink-0 border-0 border-b-[3px] bg-transparent px-4 text-[15px] ${tab === id ? "border-navy font-bold text-navy" : "border-transparent text-muted hover:text-navy"}`}
            >
              <TX>{naziv}</TX>
              {id === "upiti" && cekaju > 0 && (
                <span className="ml-1.5 inline-flex h-[18px] min-w-[18px] items-center justify-center bg-sun px-1 text-[11px] font-bold text-navy" aria-label={tj("čeka odgovor")}>
                  {cekaju}
                </span>
              )}
            </button>
          ))}
        </nav>
        {tab === "oglasi" && (
          <Oglasi
            s={s}
            k={k}
            otvoriStatistiku={
              ima(k.sifra, "statistika")
                ? (id) => {
                    setStatOglas(id);
                    setTab("statistika");
                    window.scrollTo({ top: 0 });
                  }
                : undefined
            }
          />
        )}
        {tab === "projekti" && <ProjektiTab s={s} k={k} />}
        {tab === "tipovi" && <ProjektiTab s={s} k={k} vrsta="montazne" />}
        {tab === "upiti" && <UpitiTab s={s} k={k} />}
        {tab === "statistika" && <Statistika s={s} k={k} oglasId={statOglas} izaberi={setStatOglas} idi={idi} />}
        {tab === "marketing" && <Marketing s={s} k={k} idi={idi} />}
        {tab === "tim" && <Tim s={s} k={k} />}
        {tab === "paket" && <PaketTab s={s} k={k} idi={idi} />}
        {tab === "krediti" && <KreditiTab s={s} k={k} />}
        {tab === "zavrseni" && <HistorijskiPodaci s={s} k={k} uredjuje={smijeUredjivatiOglase(k.sifra)} />}
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------------------------------------------

/** Tip, paket, broj oglasa i spisak svih opcija (dostupne i zaključane); prikazuje se u dijelu Paket. */
function PregledOpcija({ s, k, idi }: { s: Stanje; k: Korisnik; idi: (t: Tab) => void }) {
  const moje = new Set(opcije(k.sifra));
  const lim = limiti(k.sifra, s.firma?.paket);
  const svi = Object.keys(OPCIJE) as Opcija[];
  const aktivnih = brojAktivnih(s, k);
  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat naslov="Tip korisnika" vrijednost={nazivTipa(k.sifra)} mali={s.firma?.naziv} />
        {imaPakete(k.sifra) && s.firma ? (
          <Stat naslov="Paket" vrijednost={PAKETI[s.firma.paket].naziv} mali="Nivo usluge firme" />
        ) : (
          <Stat naslov="Paket" vrijednost={jeInterni(k.sifra) ? "Interni nalog" : "Osnovni"} mali={jeInterni(k.sifra) ? "Kvadrator" : "Bez mjesečne pretplate"} />
        )}
        {ima(k.sifra, "objava") && (
          <Stat naslov="Aktivni oglasi" vrijednost={`${aktivnih} / ${fmtLimit(lim.oglasa)}`} mali={s.firma && rastavi(k.sifra) ? "Za cijelu firmu" : "Vaši oglasi"} />
        )}
      </div>
      <Kartica naslov="Vaše opcije">
        <ul className="m-0 grid list-none gap-2.5 p-0 md:grid-cols-2">
          {svi.map((o) => {
            const da = moje.has(o);
            return (
              <li key={o} className={`flex gap-3 border p-3.5 ${da ? "border-sky bg-white" : "border-line-soft bg-[#faf8f4] text-muted"}`}>
                <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center ${da ? "bg-navy text-white" : "bg-line-soft text-muted"}`}>
                  {da ? <Kvacica /> : <Brava />}
                </span>
                <span className="min-w-0">
                  <span className={`block text-[15px] ${da ? "font-bold text-navy" : ""}`}><TX>{OPCIJE[o].naziv}</TX></span>
                  <span className="block text-[13px]"><TX>{OPCIJE[o].opis}</TX></span>
                  {!da && <span className="mt-1 block text-[13px]"><TX>{zasto(k, o)}</TX></span>}
                  {da && VEZA[o] && (
                    <button type="button" onClick={() => idi(VEZA[o]![0])} className="mt-1 border-0 bg-transparent p-0 text-[13px] text-blue underline">
                      <TX>{VEZA[o]![1]}</TX>
                    </button>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </Kartica>
    </div>
  );
}

/** Opcije koje imaju svoj dio profila: link iz spiska opcija. */
const VEZA: Partial<Record<Opcija, [Tab, string]>> = {
  objava: ["oglasi", "Oglasi"],
  statistika: ["statistika", "Statistika"],
  izdvajanje: ["marketing", "Izdvoji oglas"],
  tv: ["marketing", "Marketing"],
  tim: ["tim", "Upravljaj timom"],
};

/** Objašnjenje zašto je opcija zaključana: uloga u firmi ili vrsta korisnika. */
function zasto(k: Korisnik, o: Opcija) {
  const t = rastavi(k.sifra);
  if (t && ima(sifraTima(t.grupa, 1), o))
    return `Dostupno ulogama: ${ULOGE.filter((u) => ima(sifraTima(t.grupa, u), o))
      .map((u) => nazivUloge(t.grupa, u))
      .join(", ")}.`;
  const ko = kojiTipoviImaju(o);
  return ko.length ? `Dostupno za: ${ko.join(", ")}.` : "Nije dostupno.";
}

function Stat({ naslov, vrijednost, mali }: { naslov: string; vrijednost: string; mali?: string }) {
  return (
    <div className="flex flex-col gap-0.5 border border-sky bg-ice px-4 py-3.5">
      <span className="text-[13px] text-muted"><TX>{naslov}</TX></span>
      <span className="h-display text-[18px] leading-tight"><TX>{vrijednost}</TX></span>
      {mali && <span className="text-[12px] text-muted"><TX>{mali}</TX></span>}
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------

function Podaci({ s, k }: { s: Stanje; k: Korisnik }) {
  const tj = useTr();
  const [poruka, setPoruka] = useState<{
    tip: "greska" | "uspjeh";
    t: string;
  } | null>(null);
  const [porukaF, setPorukaF] = useState<{
    tip: "greska" | "uspjeh";
    t: string;
  } | null>(null);
  const smijeFirmu = s.firma && (ima(k.sifra, "profilFirme") || k.sifra === "K_PRO_0");
  return (
    <div className="grid items-start gap-5 md:grid-cols-2">
      <Kartica naslov="Lični podaci">
        <ProfilnaSlika k={k} />
        <form
          key={k.id}
          className="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const r = azurirajProfil(k.id, {
              ime: String(f.get("ime")),
              telefon: String(f.get("telefon")),
              adresa: String(f.get("adresa") ?? ""),
              grad: String(f.get("grad") ?? ""),
            });
            setPoruka(r.ok ? { tip: "uspjeh", t: "Podaci su sačuvani." } : { tip: "greska", t: r.greska });
          }}
        >
          <Polje label="Ime i prezime" id="pd-ime" name="ime" defaultValue={k.ime} required autoComplete="name" />
          <Polje
            label="Email"
            id="pd-email"
            value={k.email}
            readOnly
            className="field bg-ice px-3"
            pomoc={k.provider === "email" ? undefined : `Prijava preko ${k.provider === "google" ? "Googlea" : "Facebooka"}.`}
          />
          <Polje label="Telefon" id="pd-tel" name="telefon" type="tel" defaultValue={k.telefon} autoComplete="tel" />
          <Polje label="Adresa" id="pd-adresa" name="adresa" defaultValue={k.adresa ?? ""} autoComplete="street-address" placeholder={tj("Ulica i broj")} />
          <Polje label="Grad / općina" id="pd-grad" name="grad" defaultValue={k.grad ?? ""} autoComplete="address-level2" />
          <Polje label="Tip korisnika" id="pd-tip" value={nazivTipa(k.sifra)} readOnly className="field bg-ice px-3" />
          {poruka && <Poruka tip={poruka.tip}><TX>{poruka.t}</TX></Poruka>}
          <button type="submit" className="btn-primary h-[52px] text-base md:self-start md:px-8">
            <T>Sačuvaj</T>
          </button>
        </form>
      </Kartica>
      {s.firma && (
        <Kartica naslov="Firma">
          <form
            key={s.firma.id}
            className="flex flex-col gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const r = azurirajFirmu(s.firma!.id, {
                naziv: String(f.get("naziv")),
                adresa: String(f.get("adresa")),
              });
              setPorukaF(r.ok ? { tip: "uspjeh", t: "Podaci firme su sačuvani." } : { tip: "greska", t: r.greska });
            }}
          >
            <Polje label="Naziv firme" id="pf-naziv" name="naziv" defaultValue={s.firma.naziv} required disabled={!smijeFirmu} />
            <Polje label="ID broj (JIB)" id="pf-jib" value={s.firma.jib} readOnly className="field bg-ice px-3" pomoc="JIB mijenja samo Kvadrator." />
            <Polje label="Adresa sjedišta" id="pf-adresa" name="adresa" defaultValue={s.firma.adresa} disabled={!smijeFirmu} />
            {s.firma.grupa && <p className="m-0 text-[14px] text-muted"><T>Vrsta</T>: <TX>{GRUPE[s.firma.grupa].naziv}</TX></p>}
            {porukaF && <Poruka tip={porukaF.tip}><TX>{porukaF.t}</TX></Poruka>}
            {smijeFirmu ? (
              <button type="submit" className="btn-primary h-[52px] text-base md:self-start md:px-8">
                <T>Sačuvaj</T>
              </button>
            ) : (
              <p className="m-0 flex items-center gap-2 text-[14px] text-muted">
                <Brava /> Podatke firme uređuju vlasnik, administrator i administracija sadržaja.
              </p>
            )}
          </form>
          <LogoFirme s={s} k={k} smije={!!smijeFirmu} />
        </Kartica>
      )}
    </div>
  );
}

/** Profilna slika korisnika: izreže se na kvadrat i smanji u pregledniku. */
function ProfilnaSlika({ k }: { k: Korisnik }) {
  const [poruka, setPoruka] = useState<{ tip: "greska" | "uspjeh"; t: string } | null>(null);
  const [radi, setRadi] = useState(false);
  return (
    <div className="flex flex-col gap-3 border-b border-line pb-4">
      <div className="flex flex-wrap items-center gap-4">
        <Avatar k={k} velicina={88} />
        <div className="flex flex-col gap-2">
          <span className="text-[15px] font-bold text-navy"><T>Profilna slika</T></span>
          <div className="flex flex-wrap gap-2">
            <label className={`${btnSek} cursor-pointer ${radi ? "opacity-60" : ""}`}>
              <TX>{k.slika ? "Zamijeni sliku" : "Dodaj sliku"}</TX>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="sr-only"
                disabled={radi}
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  if (!file) return;
                  setRadi(true);
                  try {
                    const src = await kvadratnaSlika(file, 240);
                    const r = postaviSlikuKorisnika(k.id, src);
                    setPoruka(r.ok ? { tip: "uspjeh", t: "Slika je sačuvana." } : { tip: "greska", t: r.greska });
                  } catch (err) {
                    setPoruka({ tip: "greska", t: err instanceof Error ? err.message : "Slika nije sačuvana." });
                  } finally {
                    setRadi(false);
                  }
                }}
              />
            </label>
            {k.slika && (
              <button
                type="button"
                className={btnSek}
                onClick={() => {
                  postaviSlikuKorisnika(k.id, null);
                  setPoruka({ tip: "uspjeh", t: "Slika je uklonjena." });
                }}
              >
                <T>Ukloni</T>
              </button>
            )}
          </div>
        </div>
      </div>
      <p className="m-0 text-[13px] text-muted"><T>Prikazuje se u zaglavlju sajta i kupcima uz vaše oglase.</T></p>
      {poruka && <Poruka tip={poruka.tip}><TX>{poruka.t}</TX></Poruka>}
    </div>
  );
}

/** Logo firme: prikazuje se na javnom profilu i (za firme s timom) na slikama objava za društvene mreže. */
function LogoFirme({ s, k, smije }: { s: Stanje; k: Korisnik; smije: boolean }) {
  const [poruka, setPoruka] = useState<{
    tip: "greska" | "uspjeh";
    t: string;
  } | null>(null);
  const [radi, setRadi] = useState(false);
  const firma = s.firma!;
  const logo = firma.logo;
  return (
    <div className="mt-2 flex flex-col gap-3 border-t border-line pt-4">
      <span className="text-[15px] font-bold text-navy"><T>Logo firme</T></span>
      <div className="flex min-h-[88px] items-center justify-center border border-dashed border-line bg-ice p-4">
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logo.src} alt={`Logo: ${firma.naziv}`} className="max-h-[72px] max-w-full object-contain" />
        ) : (
          <span className="text-[14px] text-muted"><T>Logo još nije dodan.</T></span>
        )}
      </div>
      <p className="m-0 text-[14px] text-muted">
        <TX>
          {logoFirmeNaObjavama(k.sifra)
            ? "Logo se prikazuje na profilu firme i na slikama objava za društvene mreže (logo Kvadratora ostaje diskretno u uglu)."
            : "Logo se prikazuje na profilu firme. Na slikama objava za društvene mreže koristi se logo Kvadratora."}
        </TX>{" "}
        <T>PNG s prozirnom pozadinom izgleda najbolje.</T>
      </p>
      {poruka && <Poruka tip={poruka.tip}><TX>{poruka.t}</TX></Poruka>}
      {smije ? (
        <div className="flex flex-wrap gap-2">
          <label className={`${btnSek} cursor-pointer ${radi ? "opacity-60" : ""}`}>
            <TX>{logo ? "Zamijeni logo" : "Dodaj logo"}</TX>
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
                try {
                  const l = await smanjiSliku(file, {
                    maxW: 800,
                    maxH: 240,
                    tip: "image/png",
                  });
                  const r = postaviLogo(firma.id, l);
                  setPoruka(r.ok ? { tip: "uspjeh", t: "Logo je sačuvan." } : { tip: "greska", t: r.greska });
                } catch (err) {
                  setPoruka({
                    tip: "greska",
                    t: err instanceof Error ? err.message : "Logo nije sačuvan.",
                  });
                } finally {
                  setRadi(false);
                }
              }}
            />
          </label>
          {logo && (
            <button
              type="button"
              className={btnSek}
              onClick={() => {
                postaviLogo(firma.id, null);
                setPoruka({ tip: "uspjeh", t: "Logo je uklonjen." });
              }}
            >
              <T>Ukloni logo</T>
            </button>
          )}
        </div>
      ) : (
        <p className="m-0 flex items-center gap-2 text-[14px] text-muted">
          <Brava /> Logo mijenjaju vlasnik, administrator i administracija sadržaja.
        </p>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------

/** Oglasi u radu (bez završenih: prodanih, neaktuelnih i obrisanih). */
function mojiOglasi(s: Stanje, k: Korisnik) {
  const svi = dosegOglasa(k.sifra) === "firma" && k.firmaId ? s.baza.oglasi.filter((o) => o.firmaId === k.firmaId) : s.baza.oglasi.filter((o) => o.korisnikId === k.id);
  return svi.filter((o) => !o.zavrsen);
}
/** Ograničenje broja oglasa važi za cijelu firmu (firme s timom) ili za korisnika. */
function brojAktivnih(s: Stanje, k: Korisnik) {
  const lista = rastavi(k.sifra) && k.firmaId ? s.baza.oglasi.filter((o) => o.firmaId === k.firmaId) : s.baza.oglasi.filter((o) => o.korisnikId === k.id);
  return lista.filter((o) => o.aktivan).length;
}

type Sort = "novi" | "stari" | "cijena-rast" | "cijena-pad" | "naziv" | "lokacija";
const SORTIRANJA: [Sort, string][] = [
  ["novi", "Najnoviji prvo"],
  ["stari", "Najstariji prvo"],
  ["cijena-rast", "Cijena: od najniže"],
  ["cijena-pad", "Cijena: od najviše"],
  ["naziv", "Naziv (A–Ž)"],
  ["lokacija", "Lokacija (A–Ž)"],
];
type FilteriOglasa = { vrsta: string; tip: string; lokacija: string; status: string; agent: string; sort: Sort };
const POCETNI_FILTERI: FilteriOglasa = { vrsta: "", tip: "", lokacija: "", status: "", agent: "", sort: "novi" };
const abc = (a: string, b: string) => a.localeCompare(b, "bs");

function FilterIzbor({ id, label, value, onChange, prazno, opcije }: { id: string; label: string; value: string; onChange: (v: string) => void; prazno: string; opcije: (string | [string, string])[] }) {
  const tj = useTr();
  return (
    <div className="flex min-w-[160px] flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-bold">
        <TX>{label}</TX>
      </label>
      <select id={id} className={selectCls} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{tj(String(prazno))}</option>
        {opcije.map((o) => {
          const [v, t] = typeof o === "string" ? [o, o] : o;
          return (
            <option key={v} value={v}>
              {tj(String(t))}
            </option>
          );
        })}
      </select>
    </div>
  );
}

/** Filtriranje (vrsta, tip, lokacija, status, agent) i sortiranje liste oglasa u profilu. */
function filtrirajOglase(svi: DemoOglas[], f: FilteriOglasa) {
  const lista = svi.filter((o) => {
    if (f.vrsta && kategorijaOglasa(o) !== f.vrsta) return false;
    if (f.tip && tipOglasa(o) !== f.tip) return false;
    if (f.lokacija.startsWith("r:") && regijaOglasa(o) !== f.lokacija.slice(2)) return false;
    if (f.lokacija.startsWith("g:") && grad(o) !== f.lokacija.slice(2)) return false;
    if (f.status === "aktivan" && !o.aktivan) return false;
    if (f.status === "neaktivan" && o.aktivan) return false;
    if (f.status === "izdvojen" && !jeIzdvojen(o)) return false;
    if (f.agent && o.korisnikId !== f.agent) return false;
    return true;
  });
  const cijena = (o: DemoOglas) => rastaviCijenu(o.cijena).iznos;
  const poredak: Record<Sort, (a: DemoOglas, b: DemoOglas) => number> = {
    novi: (a, b) => datumObjave(b).localeCompare(datumObjave(a)),
    stari: (a, b) => datumObjave(a).localeCompare(datumObjave(b)),
    "cijena-rast": (a, b) => cijena(a) - cijena(b),
    "cijena-pad": (a, b) => cijena(b) - cijena(a),
    naziv: (a, b) => abc(a.naslov, b.naslov),
    lokacija: (a, b) => abc(a.mjesto, b.mjesto),
  };
  return lista.sort(poredak[f.sort]);
}

function Oglasi({ s, k, otvoriStatistiku }: { s: Stanje; k: Korisnik; otvoriStatistiku?: (oglasId: string) => void }) {
  const tj = useTr();
  const svi = mojiOglasi(s, k);
  const [f, setF] = useState<FilteriOglasa>(POCETNI_FILTERI);
  const postavi = <K extends keyof FilteriOglasa>(kljuc: K, v: FilteriOglasa[K]) => setF((x) => ({ ...x, [kljuc]: v }));
  const lista = filtrirajOglase(svi, f);
  const filtrirano = f.vrsta || f.tip || f.lokacija || f.status || f.agent;
  const firma = dosegOglasa(k.sifra) === "firma";
  // izbori sadrže samo vrijednosti koje se pojavljuju u oglasima
  const vrste = [...new Set(svi.map(kategorijaOglasa))].sort(abc);
  const tipovi = ["Prodaja", "Najam", "Najam po noći"].filter((t) => svi.some((o) => tipOglasa(o) === t));
  const regije = [...new Set(svi.map(regijaOglasa).filter(Boolean))].sort(abc);
  const gradovi = [...new Set(svi.map(grad))].sort(abc);
  const agenti: [string, string][] = [...new Set(svi.map((o) => o.korisnikId))]
    .map((id): [string, string] => [id, s.baza.korisnici.find((x) => x.id === id)?.ime ?? "?"])
    .sort((a, b) => abc(a[1], b[1]));
  const lim = limiti(k.sifra, s.firma?.paket).oglasa;
  const aktivnih = brojAktivnih(s, k);
  const moze = ima(k.sifra, "objava") && aktivnih < lim;
  const brise = smijeBrisatiOglase(k.sifra);
  const uredjuje = smijeUredjivatiOglase(k.sifra);
  const imena = new Map(s.baza.korisnici.map((x) => [x.id, x.ime]));
  const [greska, setGreska] = useState("");
  const [dijalog, setDijalog] = useState<{ tip: "prodano" | "obrisi" | "cijena"; o: DemoOglas } | { tip: "novi" } | null>(null);
  const zatvori = () => setDijalog(null);

  return (
    <div className="flex flex-col gap-5">
      {dijalog?.tip === "prodano" && <ProdanoDijalog o={dijalog.o} s={s} k={k} zatvori={zatvori} />}
      {dijalog?.tip === "obrisi" && <ObrisiDijalog o={dijalog.o} k={k} zatvori={zatvori} />}
      {dijalog?.tip === "cijena" && <CijenaDijalog o={dijalog.o} k={k} zatvori={zatvori} />}
      {dijalog?.tip === "novi" && (
        <Dijalog naslov="Novi oglas" opis={<TF s={rastavi(k.sifra) ? "Aktivni oglasi: {a} od {b} (za cijelu firmu, prema paketu)." : "Aktivni oglasi: {a} od {b}."} v={{ a: aktivnih, b: fmtLimit(lim) }} />} zatvori={zatvori}>
          <form
            className="flex flex-col gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              if (!moze) return setGreska(`Dostigli ste ograničenje od ${fmtLimit(lim)} aktivnih oglasa.`);
              dodajOglas({
                naslov: String(f.get("naslov")),
                mjesto: String(f.get("mjesto")),
                cijena: String(f.get("cijena")),
                kategorija: String(f.get("kategorija")),
                korisnikId: k.id,
                firmaId: k.firmaId,
              });
              setGreska("");
              zatvori();
            }}
          >
            <Polje label="Naslov" id="no-naslov" name="naslov" required placeholder={tj("npr. Dvosoban stan, Grbavica")} />
            <div className="flex flex-col gap-1.5">
              <label htmlFor="no-kategorija" className="text-sm font-bold">
                <T>Vrsta nekretnine</T>
              </label>
              <select id="no-kategorija" name="kategorija" className={selectCls} defaultValue="Stanovi">
                {Object.keys(FOTO_KATEGORIJE).map((v) => (
                  <option key={v}>{tj(String(v))}</option>
                ))}
              </select>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Polje label="Mjesto" id="no-mjesto" name="mjesto" required placeholder={tj("npr. Sarajevo, Grbavica")} />
              <Polje label="Cijena" id="no-cijena" name="cijena" required placeholder={tj("245.000 KM ili 750 KM/mj.")} />
            </div>
            {greska && <Poruka><TX>{greska}</TX></Poruka>}
            <DemoNapomena>Demo: pravi obrazac za objavu oglasa (atributi, fotografije) povezuje se kasnije.</DemoNapomena>
            <div className="flex flex-wrap gap-2.5">
              <button type="submit" disabled={!moze} className="btn-primary h-[52px] px-8 text-base disabled:opacity-50">
                <T>Objavi</T>
              </button>
              <button type="button" className={`${btnSek} h-[52px]`} onClick={zatvori}>
                <T>Odustani</T>
              </button>
            </div>
          </form>
        </Dijalog>
      )}
      {ima(k.sifra, "objava") && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {/* objava ide kroz obrazac u pet koraka (/novi-oglas) */}
          {moze ? (
            <Link href="/novi-oglas" className="btn-primary h-[52px] px-8 text-base">
              <T>+ Objavi novi oglas</T>
            </Link>
          ) : (
            <button type="button" disabled className="btn-primary h-[52px] px-8 text-base opacity-50">
              <T>+ Objavi novi oglas</T>
            </button>
          )}
          <span className="text-[14px] text-muted">
            <TF s={rastavi(k.sifra) ? "Aktivni oglasi: {a} od {b} (za cijelu firmu, prema paketu)." : "Aktivni oglasi: {a} od {b}."} v={{ a: aktivnih, b: fmtLimit(lim) }} />
          </span>
          {!moze && (
            <Poruka tip="info">
              Dostigli ste ograničenje aktivnih oglasa. Deaktivirajte neki oglas
              {imaPakete(k.sifra) ? " ili pređite na veći paket" : ""}.
            </Poruka>
          )}
        </div>
      )}
      <Kartica>
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <h2 className="h-display m-0 text-[20px] leading-tight md:text-[22px]"><TX>{dosegOglasa(k.sifra) === "firma" ? "Oglasi firme" : "Moji oglasi"}</TX></h2>
          {svi.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="og-sort" className="text-sm font-bold">
                <T>Sortiraj</T>
              </label>
              <select id="og-sort" className={`${selectCls} min-w-[200px]`} value={f.sort} onChange={(e) => postavi("sort", e.target.value as Sort)}>
                {SORTIRANJA.map(([v, t]) => (
                  <option key={v} value={v}>
                    {tj(String(t))}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
        {svi.length > 0 && (
          <div className="flex flex-wrap items-end gap-3 border border-sky bg-ice/40 px-4 py-3">
            <FilterIzbor id="og-vrsta" label="Vrsta nekretnine" value={f.vrsta} onChange={(v) => postavi("vrsta", v)} prazno="Sve vrste" opcije={vrste} />
            <FilterIzbor id="og-tip" label="Tip oglasa" value={f.tip} onChange={(v) => postavi("tip", v)} prazno="Prodaja i najam" opcije={tipovi} />
            <div className="flex min-w-[200px] flex-1 flex-col gap-1.5 sm:max-w-[280px]">
              <label htmlFor="og-lokacija" className="text-sm font-bold">
                <T>Lokacija</T>
              </label>
              <select id="og-lokacija" className={selectCls} value={f.lokacija} onChange={(e) => postavi("lokacija", e.target.value)}>
                <option value="">{tj("Sve lokacije")}</option>
                {regije.length > 0 && (
                  <optgroup label="Regije">
                    {regije.map((r) => (
                      <option key={r} value={`r:${r}`}>
                        {tj(String(r))}
                      </option>
                    ))}
                  </optgroup>
                )}
                <optgroup label="Gradovi i općine">
                  {gradovi.map((g) => (
                    <option key={g} value={`g:${g}`}>
                      {tj(String(g))}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>
            <FilterIzbor
              id="og-status"
              label="Status"
              value={f.status}
              onChange={(v) => postavi("status", v)}
              prazno="Svi statusi"
              opcije={[
                ["aktivan", "Aktivni"],
                ["neaktivan", "Neaktivni"],
                ["izdvojen", "Izdvojeni"],
              ]}
            />
            {firma && <FilterIzbor id="og-agent" label="Agent" value={f.agent} onChange={(v) => postavi("agent", v)} prazno="Svi članovi tima" opcije={agenti} />}
            <span className="flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-muted md:ml-auto">
              <TF s="{a} od {b} oglasa" v={{ a: lista.length, b: svi.length }} />
              {filtrirano && (
                <button type="button" className={btnMalo} onClick={() => setF((x) => ({ ...POCETNI_FILTERI, sort: x.sort }))}>
                  <T>Poništi filtere</T>
                </button>
              )}
            </span>
          </div>
        )}
        {svi.length === 0 ? (
          <p className="m-0 text-muted"><T>Još nema oglasa.</T></p>
        ) : lista.length === 0 ? (
          <p className="m-0 text-muted"><T>Nijedan oglas ne odgovara izabranim filterima.</T></p>
        ) : (
          <ul className="m-0 list-none p-0">
            {lista.map((o) => (
              <li key={o.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line-soft py-3">
                <span className="min-w-[220px] flex-1">
                  <Link href={jeJavan(o) ? `/oglas/${o.id}` : `/alati/oglas/${o.id}`} className="block text-[15px] font-bold text-navy">
                    <TX>{o.naslov}</TX>
                  </Link>
                  <span className="block text-[13px] text-muted">
                    {o.mjesto} · {o.cijena}
                    {uredjuje && (
                      <button
                        type="button"
                        onClick={() => setDijalog({ tip: "cijena", o })}
                        aria-label={`Promijeni cijenu: ${o.naslov}`}
                        title={tj("Promijeni cijenu")}
                        className="ml-1 inline-flex h-6 w-6 cursor-pointer items-center justify-center border-0 bg-transparent p-0 align-middle text-field hover:text-navy"
                      >
                        <Olovka />
                      </button>
                    )}
                    {dosegOglasa(k.sifra) === "firma" && ` · ${imena.get(o.korisnikId) ?? "?"}`}
                  </span>
                </span>
                <Slicice o={o} n={1} />
                {/* stalne širine statusa i dugmadi, da se slike i dugmad ne pomjeraju od reda do reda */}
                <span className="flex w-[128px] shrink-0 flex-col items-start gap-1">
                  <span
                    className={`px-2 py-0.5 text-[12px] font-bold ${o.sakriven ? "bg-[#fdf0ee] text-[#8e2a1f]" : o.aktivan ? "bg-[#eef8f2] text-[#1e5e3a]" : "bg-line-soft text-muted"}`}
                  >
                    <TX>{o.sakriven ? "Sakrio Kvadrator" : o.aktivan ? "Aktivan" : "Neaktivan"}</TX>
                  </span>
                  {jeIzdvojen(o) && <span className="bg-sun px-2 py-0.5 text-[12px] font-bold text-navy"><T>Izdvojen</T></span>}
                </span>
                <span className="flex flex-wrap gap-2">
                  {otvoriStatistiku && (
                    <button type="button" className={`${btnMalo} w-[92px] whitespace-nowrap`} onClick={() => otvoriStatistiku(o.id)} aria-label={`Statistika oglasa: ${o.naslov}`}>
                      <T>Statistika</T>
                    </button>
                  )}
                  {uredjuje && (
                    <button
                      type="button"
                      className={`${btnMalo} w-[112px] whitespace-nowrap`}
                      onClick={() => setDijalog({ tip: "prodano", o })}
                      aria-label={`${nazivProdaje(o)}: ${o.naslov}`}
                    >
                      <TX>{nazivProdaje(o)}</TX>
                    </button>
                  )}
                  {uredjuje && (
                    <button
                      type="button"
                      className={`${btnMalo} w-[104px] whitespace-nowrap`}
                      disabled={!o.aktivan && aktivnih >= lim}
                      onClick={() => postaviOglas(o.id, { aktivan: !o.aktivan })}
                    >
                      <TX>{o.aktivan ? "Deaktiviraj" : "Aktiviraj"}</TX>
                    </button>
                  )}
                  {brise && (
                    <button type="button" className={`${btnMalo} w-[70px] whitespace-nowrap`} onClick={() => setDijalog({ tip: "obrisi", o })} aria-label={`Obriši: ${o.naslov}`}>
                      <T>Obriši</T>
                    </button>
                  )}
                </span>
              </li>
            ))}
          </ul>
        )}
        {!brise && (
          <p className="m-0 text-[13px] text-muted">
            {uredjuje
              ? "Administracija sadržaja uređuje oglase firme, ali ih ne može brisati."
              : "Marketing vidi sve oglase firme radi promocije i statistike, ali ih ne objavljuje i ne mijenja."}
          </p>
        )}
      </Kartica>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------

function Tim({ s, k }: { s: Stanje; k: Korisnik }) {
  const tj = useTr();
  const t = rastavi(k.sifra)!;
  const f = s.firma!;
  const clanovi = s.baza.korisnici.filter((x) => x.firmaId === f.id);
  const pozivi = s.baza.pozivi.filter((z) => z.firmaId === f.id);
  const lim = limiti(k.sifra, f.paket).tim;
  const [poruka, setPoruka] = useState<{
    tip: "greska" | "uspjeh";
    t: string;
  } | null>(null);
  const [link, setLink] = useState("");
  const uloge: Uloga[] = [2, 3, 4, 5];

  return (
    <div className="flex flex-col gap-5">
      <Kartica naslov="Pozovi člana tima">
        <form
          className="grid gap-3 md:grid-cols-[2fr_1fr_auto] md:items-end"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            const r = pozovi(f.id, String(fd.get("email")), Number(fd.get("uloga")) as Uloga, lim);
            if (!r.ok) return setPoruka({ tip: "greska", t: r.greska });
            setPoruka({
              tip: "uspjeh",
              t: `Poziv je poslan na ${r.data.email}.`,
            });
            setLink(`${location.origin}/registracija?poziv=${r.data.kod}`);
            e.currentTarget.reset();
          }}
        >
          <Polje label="Email" id="t-email" name="email" type="email" required />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="t-uloga" className="text-sm font-bold">
              <T>Uloga</T>
            </label>
            <select id="t-uloga" name="uloga" className={`${selectCls} h-[52px]`} defaultValue={3}>
              {uloge.map((u) => (
                <option key={u} value={u}>
                  {tj(String(nazivUloge(t.grupa, u)))}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn-primary h-[52px] px-6 text-base">
            <T>Pošalji poziv</T>
          </button>
        </form>
        <p className="m-0 text-[14px] text-muted">
          <TF s="Članova tima (s poslanim pozivima): {a} od {b} ({c} paket)." v={{ a: clanovi.length + pozivi.length, b: fmtLimit(lim), c: PAKETI[f.paket].naziv }} />
        </p>
        {poruka && <Poruka tip={poruka.tip}><TX>{poruka.t}</TX></Poruka>}
        {link && (
          <DemoNapomena>
            <T>Demo (email se ne šalje): pozvana osoba otvara ovaj link i registruje se.</T>{" "}
            <a href={link} className="break-all">
              <TX>{link}</TX>
            </a>
          </DemoNapomena>
        )}
      </Kartica>
      <Kartica naslov="Članovi tima">
        <p className="m-0 text-[14px] text-muted">
          <T>„Vidi historiju cijena”: uvid u realizovane cijene, razlike i vrijeme do prodaje u dijelu Historijski podaci.</T>{" "}
          <TX>{jeVlasnik(k.sifra) ? "Uključuje i isključuje vlasnik firme." : "Ovu dozvolu daje samo vlasnik firme."}</TX>
        </p>
        <ul className="m-0 list-none p-0">
          {clanovi.map((c) => {
            const u = rastavi(c.sifra)?.uloga ?? 1;
            const vlasnik = u === 1;
            return (
              <li key={c.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line-soft py-3">
                <span className="min-w-[200px] flex-1">
                  <span className="block text-[15px] font-bold">
                    {c.ime}
                    {c.id === k.id && <span className="font-normal text-muted"> (<T>vi</T>)</span>}
                  </span>
                  <span className="block text-[13px] text-muted"><TX>{c.email}</TX></span>
                </span>
                {vlasnik || c.id === k.id ? (
                  <span className="text-[14px]"><TX>{nazivUloge(t.grupa, u as Uloga)}</TX></span>
                ) : (
                  <>
                    <label htmlFor={`u-${c.id}`} className="sr-only">
                      Uloga za {c.ime}
                    </label>
                    <select id={`u-${c.id}`} className={selectCls} value={u} onChange={(e) => promijeniUloguClana(c.id, Number(e.target.value) as Uloga)}>
                      {uloge.map((x) => (
                        <option key={x} value={x}>
                          {tj(String(nazivUloge(t.grupa, x)))}
                        </option>
                      ))}
                    </select>
                    <button type="button" className={btnMalo} onClick={() => confirm(`Ukloniti ${c.ime} iz tima?`) && ukloniIzTima(c.id)}>
                      <T>Ukloni</T>
                    </button>
                  </>
                )}
                {!vlasnik && (
                  <label className={`flex basis-full items-center gap-2 text-[14px] md:basis-auto ${jeVlasnik(k.sifra) ? "cursor-pointer" : "text-muted"}`}>
                    <input
                      type="checkbox"
                      className="h-4 w-4 accent-navy"
                      checked={!!c.vidiHistoriju}
                      disabled={!jeVlasnik(k.sifra)}
                      onChange={(e) => postaviUvidUHistoriju(c.id, e.target.checked)}
                    />
                    <T>Vidi historiju cijena</T>
                  </label>
                )}
              </li>
            );
          })}
          {pozivi.map((z) => (
            <li key={z.kod} className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line-soft py-3 text-muted">
              <span className="min-w-[200px] flex-1">
                <span className="block text-[15px]"><TX>{z.email}</TX></span>
                <span className="block text-[13px]"><T>Poziv poslan, čeka registraciju</T></span>
              </span>
              <span className="text-[14px]"><TX>{nazivUloge(t.grupa, z.uloga)}</TX></span>
              <button type="button" className={btnMalo} onClick={() => otkaziPoziv(z.kod)}>
                <T>Otkaži poziv</T>
              </button>
            </li>
          ))}
        </ul>
      </Kartica>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------

/** Paket: paketi firme (za firme s timom) i spisak svih opcija tipa korisnika. */
function PaketTab({ s, k, idi }: { s: Stanje; k: Korisnik; idi: (t: Tab) => void }) {
  return (
    <div className="flex flex-col gap-5">
      {imaPakete(k.sifra) && s.firma && <PaketiFirme s={s} k={k} idi={idi} />}
      <PregledOpcija s={s} k={k} idi={idi} />
    </div>
  );
}

function PaketiFirme({ s, k, idi }: { s: Stanje; k: Korisnik; idi: (t: Tab) => void }) {
  const f = s.firma!;
  const naplata = ima(k.sifra, "naplata");
  const [poruka, setPoruka] = useState<{ tip: "greska" | "uspjeh"; t: string } | null>(null);
  const stanje = stanjeKredita(s.baza, f.id);
  return (
    <Kartica naslov="Paket firme">
      <div className="grid gap-3 md:grid-cols-3">
        {PAKETI_REDOM.map((p) => {
          const x = PAKETI[p];
          const trenutni = f.paket === p;
          return (
            <div key={p} className={`flex flex-col gap-2 border p-5 ${trenutni ? "border-navy bg-ice" : "border-sky bg-white"}`}>
              <span className="h-display text-[20px]"><TX>{x.naziv}</TX></span>
              {trenutni && <span className="self-start bg-navy px-2 py-0.5 text-[12px] font-bold text-white"><T>Vaš paket</T></span>}
              <ul className="m-0 flex list-none flex-col gap-1 p-0 text-[15px]">
                <li><TF s="Aktivnih oglasa: {a}" v={{ a: fmtLimit(x.oglasa) }} /></li>
                <li><TF s="Članova tima: {a}" v={{ a: fmtLimit(x.tim) }} /></li>
                <li><TF s="Besplatnih izdvajanja mjesečno: {a}" v={{ a: x.izdvajanja }} /></li>
              </ul>
              <span className="mt-auto flex items-center gap-2 pt-2 text-[17px] font-bold">
                <Novcic />
                <TX>{CIJENA_PAKETA[p] ? `${fmtKrediti(CIJENA_PAKETA[p])} / mjesečno` : "Bez mjesečne naplate"}</TX>
              </span>
              {trenutni && f.paketDo && <span className="text-[13px] text-muted"><TF s="Plaćeno do {a}" v={{ a: datum(f.paketDo) }} /></span>}
              {!trenutni && naplata && (
                <button
                  type="button"
                  className={`${btnSek} min-h-11`}
                  onClick={() => {
                    if (!confirm(`Preći na paket ${x.naziv}?${CIJENA_PAKETA[p] ? ` Prvi mjesec (${fmtKrediti(CIJENA_PAKETA[p])}) se naplaćuje odmah iz kredita firme.` : ""}`)) return;
                    const r = promijeniPaket(f.id, p, k.id);
                    setPoruka(r.ok ? { tip: "uspjeh", t: `Paket je promijenjen u ${x.naziv}.${r.data.krediti ? ` Naplaćeno je ${fmtKrediti(r.data.krediti)}.` : ""}` } : { tip: "greska", t: r.greska });
                  }}
                >
                  <TF s="Pređi na {a}" v={{ a: x.naziv }} />
                </button>
              )}
            </div>
          );
        })}
      </div>
      {poruka && <Poruka tip={poruka.tip}><TX>{poruka.t}</TX></Poruka>}
      {naplata ? (
        <p className="m-0 flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px]">
          <TF s="Paket se plaća kreditima firme (stanje: {a})." v={{ a: fmtKrediti(stanje) }} />
          <button type="button" className={btnMalo} onClick={() => idi("krediti")}>
            <T>Kupi kredite</T>
          </button>
          <span className="text-[13px] text-muted"><T>Demo: automatska mjesečna naplata povezuje se kasnije.</T></span>
        </p>
      ) : (
        <p className="m-0 flex items-center gap-2 text-[14px] text-muted">
          <Brava /> Promjenu paketa i naplatu vodi vlasnik firme.
        </p>
      )}
    </Kartica>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Statistika (demo brojke izvedene iz šifre oglasa, da budu iste pri svakom učitavanju)

function hashBroj(s: string) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

/** Demo statistika oglasa za zadnjih 30 dana; izdvojeni oglas ima oko 2,5 puta više pregleda. */
function brojke(o: DemoOglas) {
  const h = hashBroj(o.id);
  const faktor = (jeIzdvojen(o) ? 2.5 : 1) * (o.aktivan && !o.sakriven ? 1 : 0.15);
  const dani = Array.from({ length: 14 }, (_, i) => Math.round((8 + ((h >>> i) % 23) + (i % 7 < 5 ? 6 : 0)) * faktor));
  const pregledi = Math.round((dani.reduce((a, b) => a + b, 0) * 30) / 14);
  return {
    dani,
    pregledi,
    spasavanja: Math.round(pregledi * (0.04 + (h % 5) / 100)),
    upiti: Math.round(pregledi * (0.01 + (h % 3) / 200)),
  };
}

const thS = "border-b border-sky px-3 py-2.5 text-[13px] font-bold uppercase tracking-wide text-muted";
const tdS = "border-b border-line-soft px-3 py-2.5 text-[14px]";

function Statistika({ s, k, oglasId, izaberi, idi }: { s: Stanje; k: Korisnik; oglasId: string | null; izaberi: (id: string | null) => void; idi: (t: Tab) => void }) {
  if (!ima(k.sifra, "statistika")) return <Zakljucano k={k} o="statistika" />;
  // privatna lica imaju osnovnu statistiku (samo pregledi)
  const osnovna = k.sifra === "K_RK_0";
  const lista = mojiOglasi(s, k).map((o) => ({ o, b: brojke(o) }));
  const izabrani = lista.find((x) => x.o.id === oglasId);
  if (izabrani) return <StatistikaOglasa o={izabrani.o} svi={lista.map((x) => x.b.pregledi)} osnovna={osnovna} k={k} nazad={() => izaberi(null)} idi={idi} />;
  const zbir = (f: "pregledi" | "spasavanja" | "upiti") => lista.reduce((a, x) => a + x.b[f], 0);
  const dani = Array.from({ length: 14 }, (_, i) => lista.reduce((a, x) => a + x.b.dani[i], 0));
  const max = Math.max(1, ...dani);
  const danas = new Date();
  const fmt = (n: number) => n.toLocaleString("de-DE");

  return (
    <div className="flex flex-col gap-5">
      <div className={`grid gap-3 ${osnovna ? "md:max-w-[360px]" : "sm:grid-cols-3"}`}>
        <Stat naslov="Pregledi oglasa" vrijednost={fmt(zbir("pregledi"))} mali="Zadnjih 30 dana" />
        {!osnovna && <Stat naslov="Spašavanja" vrijednost={fmt(zbir("spasavanja"))} mali="Zadnjih 30 dana" />}
        {!osnovna && <Stat naslov="Upiti" vrijednost={fmt(zbir("upiti"))} mali="Zadnjih 30 dana" />}
      </div>
      <Kartica naslov="Pregledi po danima">
        {lista.length === 0 ? (
          <p className="m-0 text-muted"><T>Još nema oglasa za statistiku.</T></p>
        ) : (
          <div className="flex h-[180px] items-end gap-1.5 md:gap-2" role="img" aria-label={`Pregledi u zadnjih 14 dana, najviše ${max} u jednom danu`}>
            {dani.map((v, i) => {
              const d = new Date(danas);
              d.setDate(d.getDate() - (13 - i));
              return (
                <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1" title={`${d.getDate()}.${d.getMonth() + 1}.: ${v} pregleda`}>
                  <span className="text-[11px] text-muted"><TX>{v}</TX></span>
                  <span className="w-full max-w-[36px] bg-blue" style={{ height: `${(v / max) * 130}px` }} />
                  <span className="text-[11px] text-muted">{d.getDate()}.</span>
                </div>
              );
            })}
          </div>
        )}
      </Kartica>
      <Kartica naslov="Po oglasu">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse">
            <thead>
              <tr>
                <th className={`${thS} text-left`}><T>Oglas</T></th>
                <th className={`${thS} text-right`}><T>Pregledi</T></th>
                {!osnovna && <th className={`${thS} text-right`}><T>Spašavanja</T></th>}
                {!osnovna && <th className={`${thS} text-right`}><T>Upiti</T></th>}
                <th className={thS}>
                  <span className="sr-only"><T>Detalji</T></span>
                </th>
              </tr>
            </thead>
            <tbody>
              {[...lista]
                .sort((a, b) => b.b.pregledi - a.b.pregledi)
                .map(({ o, b }) => (
                  <tr key={o.id}>
                    <td className={tdS}>
                      <span className="block font-bold"><TX>{o.naslov}</TX></span>
                      <span className="block text-[13px] text-muted">
                        {o.mjesto}
                        {jeIzdvojen(o) && " · Izdvojen"}
                        {!o.aktivan && " · Neaktivan"}
                      </span>
                    </td>
                    <td className={`${tdS} text-right tabular-nums`}><TX>{fmt(b.pregledi)}</TX></td>
                    {!osnovna && <td className={`${tdS} text-right tabular-nums`}><TX>{fmt(b.spasavanja)}</TX></td>}
                    {!osnovna && <td className={`${tdS} text-right tabular-nums`}><TX>{fmt(b.upiti)}</TX></td>}
                    <td className={`${tdS} text-right`}>
                      <button type="button" className={btnMalo} onClick={() => izaberi(o.id)} aria-label={`Detaljna statistika: ${o.naslov}`}>
                        <T>Detalji</T>
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        {osnovna && (
          <p className="m-0 flex items-center gap-2 text-[14px] text-muted">
            <Brava /> Spašavanja i upiti po oglasu dostupni su firmama.
          </p>
        )}
        <DemoNapomena><T>Demo: brojke su primjer. U pravoj verziji bilježe se stvarni pregledi, spašavanja i upiti.</T></DemoNapomena>
      </Kartica>
    </div>
  );
}

function Olovka() {
  return (
    <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

/** Prve fotografije oglasa (kao na stranici oglasa); u listi oglasa samo naslovna. */
function Slicice({ o, veliko = false, n = 3 }: { o: DemoOglas; veliko?: boolean; n?: number }) {
  return (
    <span className="flex shrink-0 gap-1.5" aria-label={`Fotografije oglasa: ${o.naslov}`} role="group">
      {fotografijeOglasa({ ...o, kategorija: kategorijaOglasa(o) }, n).map((f, i) => (
        <span
          key={f}
          className={`block overflow-hidden border border-sky bg-ice ${veliko ? "h-[90px] w-[120px] md:h-[120px] md:w-[160px]" : "h-[54px] w-[72px] md:h-[60px] md:w-[84px]"}`}
        >
          <Photo k={f} alt={`${o.naslov}, fotografija ${i + 1}`} />
        </span>
      ))}
    </span>
  );
}

/** Detaljna statistika jednog oglasa (demo brojke, iste pri svakom učitavanju). */
function StatistikaOglasa({ o, svi, osnovna, k, nazad, idi }: { o: DemoOglas; svi: number[]; osnovna: boolean; k: Korisnik; nazad: () => void; idi: (t: Tab) => void }) {
  const b = brojke(o);
  const h = hashBroj(o.id + "detalj");
  const fmt = (n: number) => n.toLocaleString("de-DE");
  const pct = (n: number, uk: number) => `${uk ? Math.round((n / uk) * 100) : 0} %`;
  // 30 dana: zadnjih 14 iz pregleda po danima, ranijih 16 izvedeno iz iste šifre
  const dani = [...Array.from({ length: 16 }, (_, i) => Math.round(b.dani[i % 14] * (0.7 + ((h >>> i) % 5) / 10))), ...b.dani];
  const max = Math.max(1, ...dani);
  const danas = new Date();
  const izvoriRaw: [string, number][] = [
    ["Pretraga na Kvadratoru", 38 + (h % 12)],
    ["Početna i izdvojeni oglasi", jeIzdvojen(o) ? 24 : 6 + ((h >>> 3) % 6)],
    ["Facebook", 8 + ((h >>> 5) % 8)],
    ["Instagram", 4 + ((h >>> 7) % 6)],
    ["Google pretraga", 10 + ((h >>> 9) % 8)],
    ["Direktno i podijeljeni linkovi", 5 + ((h >>> 11) % 6)],
  ];
  const ukIzv = izvoriRaw.reduce((a, [, v]) => a + v, 0);
  const izvori = izvoriRaw.map(([n, v]) => [n, Math.round((v / ukIzv) * b.pregledi)] as [string, number]).sort((a, c) => c[1] - a[1]);
  const mobitel = 62 + (h % 15);
  const kontakti: [string, number][] = [
    ["Prikaz broja telefona", Math.round(b.upiti * 1.6) + 2],
    ["Poziv", Math.round(b.upiti * 0.6)],
    ["WhatsApp", Math.round(b.upiti * 0.5)],
    ["Viber", Math.round(b.upiti * 0.3)],
    ["Poruka preko Kvadratora", Math.max(0, b.upiti - Math.round(b.upiti * 0.6))],
  ];
  const fotoKlik = Math.round(b.pregledi * (0.55 + (h % 20) / 100));
  const boljiOd = svi.length > 1 ? Math.round((svi.filter((x) => x < b.pregledi).length / (svi.length - 1)) * 100) : 100;

  const maxIzv = Math.max(1, ...izvori.map((x) => x[1]));

  return (
    <div className="flex flex-col gap-5">
      <button type="button" className={`${btnSek} self-start`} onClick={nazad}>
        <T>← Sva statistika</T>
      </button>
      <Kartica>
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <Slicice o={o} veliko />
          <div className="flex min-w-0 flex-col gap-1">
            <h2 className="h-display m-0 text-[22px] leading-tight"><TX>{o.naslov}</TX></h2>
            <span className="text-[15px] text-muted">
              {o.mjesto} · {o.cijena}
              {o.kategorija && ` · ${o.kategorija}`}
            </span>
            <span className="flex flex-wrap gap-2 pt-1">
              <span className={`px-2 py-0.5 text-[12px] font-bold ${o.aktivan && !o.sakriven ? "bg-[#eef8f2] text-[#1e5e3a]" : "bg-line-soft text-muted"}`}>
                <TX>{o.aktivan && !o.sakriven ? "Aktivan" : "Neaktivan"}</TX>
              </span>
              {jeIzdvojen(o) && <span className="bg-sun px-2 py-0.5 text-[12px] font-bold text-navy"><T>Izdvojen</T></span>}
            </span>
          </div>
        </div>
      </Kartica>

      <div className={`grid gap-3 ${osnovna ? "md:max-w-[360px]" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
        <Stat naslov="Pregledi" vrijednost={fmt(b.pregledi)} mali="Zadnjih 30 dana" />
        {!osnovna && <Stat naslov="Spašavanja" vrijednost={fmt(b.spasavanja)} mali={`${pct(b.spasavanja, b.pregledi)} posjetilaca`} />}
        {!osnovna && <Stat naslov="Upiti" vrijednost={fmt(b.upiti)} mali={`Konverzija ${((b.upiti / Math.max(1, b.pregledi)) * 100).toFixed(1).replace(".", ",")} %`} />}
        {!osnovna && <Stat naslov="Otvorene fotografije" vrijednost={fmt(fotoKlik)} mali={`${pct(fotoKlik, b.pregledi)} posjetilaca`} />}
      </div>

      <Kartica naslov="Pregledi po danima (30 dana)">
        <div className="flex h-[180px] items-end gap-[3px] md:gap-1" role="img" aria-label={`Pregledi oglasa u zadnjih 30 dana, najviše ${max} u jednom danu`}>
          {dani.map((v, i) => {
            const d = new Date(danas);
            d.setDate(d.getDate() - (29 - i));
            return (
              <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1" title={`${d.getDate()}.${d.getMonth() + 1}.: ${v} pregleda`}>
                <span className="w-full bg-blue" style={{ height: `${(v / max) * 145}px` }} />
                <span className="text-[10px] text-muted">{i % 3 === 2 ? `${d.getDate()}.` : " "}</span>
              </div>
            );
          })}
        </div>
        <p className="m-0 text-[14px] text-muted">
          <TF s={dosegOglasa(k.sifra) === "firma" ? "Oglas ima više pregleda od {a} % oglasa firme." : "Oglas ima više pregleda od {a} % vaših oglasa."} v={{ a: boljiOd }} />
        </p>
      </Kartica>

      {osnovna ? (
        <Kartica>
          <p className="m-0 flex items-center gap-2 text-[14px] text-muted">
            <Brava /> Izvori posjeta, uređaji i kontakti po oglasu dostupni su firmama.
          </p>
        </Kartica>
      ) : (
        <div className="grid items-start gap-5 md:grid-cols-2">
          <Kartica naslov="Odakle dolaze posjetioci">
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {izvori.map(([n, v]) => (
                <li key={n} className="flex flex-col gap-1">
                  <span className="flex justify-between gap-3 text-[14px]">
                    <span><TX>{n}</TX></span>
                    <span className="tabular-nums text-muted">
                      {fmt(v)} · {pct(v, b.pregledi)}
                    </span>
                  </span>
                  <span className="block h-2 bg-ice">
                    <span className="block h-full bg-blue" style={{ width: `${(v / maxIzv) * 100}%` }} />
                  </span>
                </li>
              ))}
            </ul>
            <p className="m-0 text-[13px] text-muted">Facebook i Instagram broje se iz linkova s oznakom izvora (Marketing → Objave za društvene mreže).</p>
          </Kartica>
          <div className="flex flex-col gap-5">
            <Kartica naslov="Kontakti">
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {kontakti.map(([n, v]) => (
                  <li key={n} className="flex justify-between gap-3 border-b border-line-soft pb-2 text-[14px] last:border-0 last:pb-0">
                    <span><TX>{n}</TX></span>
                    <strong className="tabular-nums text-navy"><TX>{fmt(v)}</TX></strong>
                  </li>
                ))}
              </ul>
            </Kartica>
            <Kartica naslov="Uređaji">
              <div className="flex h-3 overflow-hidden" role="img" aria-label={`Mobitel ${mobitel} %, računar ${100 - mobitel} %`}>
                <span className="block h-full bg-navy" style={{ width: `${mobitel}%` }} />
                <span className="block h-full bg-sky" style={{ width: `${100 - mobitel}%` }} />
              </div>
              <p className="m-0 flex justify-between text-[14px]">
                <span>Mobitel {mobitel} %</span>
                <span className="text-muted">Računar {100 - mobitel} %</span>
              </p>
            </Kartica>
          </div>
        </div>
      )}

      {!jeIzdvojen(o) && o.aktivan && ima(k.sifra, "izdvajanje") && (
        <Poruka tip="info">
          <T>Izdvojeni oglasi imaju u prosjeku oko 2,5 puta više pregleda.</T>{" "}
          <button type="button" className="cursor-pointer border-0 bg-transparent p-0 font-bold text-navy underline" onClick={() => idi("marketing")}>
            <T>Izdvojite ovaj oglas</T>
          </button>
          .
        </Poruka>
      )}
      <DemoNapomena><T>Demo: brojke su primjer. U pravoj verziji bilježe se stvarni pregledi, izvori posjeta i kontakti za svaki oglas.</T></DemoNapomena>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Marketing: izdvajanje oglasa, javni profil firme, Kvadrator TV

const datum = (iso: string) =>
  new Date(iso).toLocaleDateString("bs-BA", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
  });

function Zakljucano({ k, o }: { k: Korisnik; o: Opcija }) {
  return (
    <Kartica naslov={OPCIJE[o].naziv}>
      <p className="m-0 text-[15px] text-muted"><TX>{OPCIJE[o].opis}</TX></p>
      <p className="m-0 flex items-center gap-2 text-[14px] text-muted">
        <Brava /> <TX>{zasto(k, o)}</TX>
      </p>
    </Kartica>
  );
}

function Marketing({ s, k, idi }: { s: Stanje; k: Korisnik; idi: (t: Tab) => void }) {
  return (
    <div className="flex flex-col gap-5">
      {ima(k.sifra, "izdvajanje") ? <Izdvajanje s={s} k={k} idi={idi} /> : <Zakljucano k={k} o="izdvajanje" />}
      {ima(k.sifra, "objaveMreze") ? <ObjaveMreze s={s} k={k} oglasi={mojiOglasi(s, k)} idi={() => idi("podaci")} /> : <Zakljucano k={k} o="objaveMreze" />}
      {ima(k.sifra, "drustvene") ? <DrustveneMreze s={s} k={k} oglasi={mojiOglasi(s, k)} /> : <Zakljucano k={k} o="drustvene" />}
      <div className="grid items-start gap-5 md:grid-cols-2">
        {ima(k.sifra, "profilFirme") && s.firma ? (
          <Kartica naslov="Javni profil firme">
            <div className="flex items-center gap-3">
              {s.firma.logo ? (
                <span className="flex h-12 max-w-[140px] shrink-0 items-center border border-line bg-white px-2" aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.firma.logo.src} alt="" className="max-h-9 max-w-full object-contain" />
                </span>
              ) : (
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-navy text-[20px] font-bold text-white" aria-hidden="true">
                  <TX>{s.firma.naziv.charAt(0)}</TX>
                </span>
              )}
              <span>
                <span className="block font-bold"><TX>{s.firma.naziv}</TX></span>
                <span className="block text-[13px] text-muted">
                  <TX>{`${s.baza.oglasi.filter((o) => o.firmaId === s.firma!.id && o.aktivan && !o.sakriven).length} aktivnih oglasa`}</TX>
                  {s.firma.adresa && ` · ${s.firma.adresa}`}
                </span>
              </span>
            </div>
            <p className="m-0 text-[14px] text-muted"><T>Stranica firme s logom, opisom i svim oglasima. Naziv, adresu i logo uređujete u Mom profilu.</T></p>
            <button type="button" className={`${btnSek} self-start`} onClick={() => idi("podaci")}>
              <T>Uredi podatke firme</T>
            </button>
            <DemoNapomena><T>Demo: javna stranica firme još nije objavljena na sajtu.</T></DemoNapomena>
          </Kartica>
        ) : (
          <Zakljucano k={k} o="profilFirme" />
        )}
        {ima(k.sifra, "tv") ? <TvZahtjev s={s} k={k} /> : <Zakljucano k={k} o="tv" />}
      </div>
    </div>
  );
}

function Izdvajanje({ s, k, idi }: { s: Stanje; k: Korisnik; idi: (t: Tab) => void }) {
  const tj = useTr();
  const [poruka, setPoruka] = useState<{
    tip: "greska" | "uspjeh";
    t: string;
  } | null>(null);
  // besplatna izdvajanja se broje za cijelu firmu (firme s timom) ili za korisnika
  const ko = rastavi(k.sifra) && k.firmaId ? k.firmaId : k.id;
  const uPaketu = limiti(k.sifra, s.firma?.paket).izdvajanja;
  const preostalo = Math.max(0, uPaketu - besplatnihOvogMjeseca(s.baza, ko));
  const lista = mojiOglasi(s, k);
  const aktivni = lista.filter((o) => o.aktivan && !o.sakriven);
  const izdvojeni = lista.filter(jeIzdvojen);
  const stanje = stanjeKredita(s.baza, novcanik(k));
  const [manjak, setManjak] = useState(false);

  return (
    <Kartica naslov="Izdvajanje oglasa">
      <p className="m-0 text-[15px] text-muted"><T>Izdvojeni oglas se prikazuje na početnoj i na vrhu rezultata pretrage.</T></p>
      <div className="grid gap-3 sm:grid-cols-3 md:max-w-[900px]">
        <Stat naslov="Stanje kredita" vrijednost={fmtKrediti(stanje)} mali={rastavi(k.sifra) ? "Zajednički novčanik firme" : undefined} />
        <Stat
          naslov="Besplatna izdvajanja ovog mjeseca"
          vrijednost={`${preostalo} od ${uPaketu}`}
          mali={uPaketu ? "Uključeno u paket" : "Paket ne uključuje besplatna izdvajanja"}
        />
        <Stat naslov="Trenutno izdvojeni oglasi" vrijednost={String(izdvojeni.length)} />
      </div>
      {aktivni.length === 0 ? (
        <p className="m-0 text-muted"><T>Nemate aktivnih oglasa za izdvajanje.</T></p>
      ) : (
        <form
          className="grid gap-3 md:grid-cols-[2fr_1fr_auto] md:items-end"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const dana = Number(f.get("dana"));
            const r = izdvojiOglas(String(f.get("oglas")), dana, ko, uPaketu, k.id);
            setManjak(!r.ok && r.greska.startsWith("Nemate dovoljno kredita"));
            if (!r.ok) return setPoruka({ tip: "greska", t: r.greska });
            setPoruka({
              tip: "uspjeh",
              t: r.data.besplatno ? `Oglas je izdvojen na ${dana} dana (besplatno izdvajanje iz paketa).` : `Oglas je izdvojen na ${dana} dana. Naplaćeno je ${fmtKrediti(r.data.krediti)}.`,
            });
          }}
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="iz-oglas" className="text-sm font-bold">
              <T>Oglas</T>
            </label>
            <select id="iz-oglas" name="oglas" className={`${selectCls} h-[52px]`}>
              {aktivni.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.naslov}
                  {jeIzdvojen(o) ? ` (${tj("već izdvojen, produži")})` : ""}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="iz-dana" className="text-sm font-bold">
              <T>Trajanje</T>
            </label>
            <select id="iz-dana" name="dana" className={`${selectCls} h-[52px]`} defaultValue={7}>
              {IZDVAJANJE.map((t) => (
                <option key={t.dana} value={t.dana}>
                  {`${tj(`${t.dana} dana`)} · ${tj(preostalo > 0 ? "besplatno" : fmtKrediti(t.krediti))}`}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn-primary h-[52px] px-6 text-base">
            <T>Izdvoji</T>
          </button>
        </form>
      )}
      {poruka && <Poruka tip={poruka.tip}><TX>{poruka.t}</TX></Poruka>}
      {manjak && (
        <button type="button" className={`${btnSek} self-start`} onClick={() => idi("krediti")}>
          <TX>{smijeKupovati(k.sifra) ? "Kupi kredite" : "Pogledaj stanje kredita"}</TX>
        </button>
      )}
      {izdvojeni.length > 0 && (
        <ul className="m-0 list-none border-t border-line-soft p-0 pt-2">
          {izdvojeni.map((o) => (
            <li key={o.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-line-soft py-2.5">
              <span className="min-w-[200px] flex-1 text-[15px] font-bold"><TX>{o.naslov}</TX></span>
              <span className="bg-sun px-2 py-0.5 text-[12px] font-bold text-navy">Izdvojen do {datum(o.izdvojenDo!)}</span>
            </li>
          ))}
        </ul>
      )}
    </Kartica>
  );
}

function TvZahtjev({ s, k }: { s: Stanje; k: Korisnik }) {
  const tj = useTr();
  const [poslano, setPoslano] = useState(false);
  const lista = mojiOglasi(s, k).filter((o) => o.aktivan);
  return (
    <Kartica naslov="Kvadrator TV">
      <p className="m-0 text-[15px] text-muted"><T>Video predstavljanje nekretnine ili projekta na Kvadrator TV-u. Naš tim vas kontaktira radi dogovora o snimanju.</T></p>
      {poslano ? (
        <Poruka tip="uspjeh"><T>Zahtjev je poslan. Javićemo vam se u roku od dva radna dana.</T></Poruka>
      ) : (
        <form
          className="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            setPoslano(true);
          }}
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="tv-oglas" className="text-sm font-bold">
              <T>Šta predstavljamo</T>
            </label>
            <select id="tv-oglas" name="oglas" className={`${selectCls} h-[52px]`}>
              <option value="">{tj("Firmu ili projekat u cjelini")}</option>
              {lista.map((o) => (
                <option key={o.id} value={o.id}>
                  {tj(String(o.naslov))}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="tv-napomena" className="text-sm font-bold">
              <T>Napomena</T>
            </label>
            <textarea id="tv-napomena" name="napomena" rows={3} className="field h-auto resize-y px-3 py-2.5" placeholder={tj("Željeni termin, posebni zahtjevi…")} />
          </div>
          <button type="submit" className="btn-primary h-[52px] text-base md:self-start md:px-8">
            <T>Pošalji zahtjev</T>
          </button>
          <DemoNapomena><T>Demo: zahtjev se ne šalje.</T></DemoNapomena>
        </form>
      )}
    </Kartica>
  );
}

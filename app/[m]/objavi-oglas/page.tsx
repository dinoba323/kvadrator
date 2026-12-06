import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header2 } from "@/components/home2/Header2";
import { Footer2 } from "@/components/home2/Sections";
import { Photo } from "@/components/Photo";
import { isMarket, tr, type Market } from "@/lib/i18n";
import { CIJENA_PAKETA, IZDVAJANJE } from "@/lib/krediti";
import { PAKETI, limiti } from "@/lib/korisnici";

export const metadata: Metadata = {
  title: "Objavi besplatno oglas",
  description: "Privatna lica na Kvadratoru objavljuju do 3 oglasa besplatno. Saznajte kako objaviti oglas za stan, kuću, zemljište ili poslovni prostor.",
};

/**
 * Stranica za neregistrovane posjetioce ("Objavi besplatno oglas" u zaglavlju): koliko je oglasa besplatno,
 * kako objaviti dobar oglas i šta Kvadrator nudi. Brojevi dolaze iz pravila na sajtu (lib/korisnici.ts, lib/krediti.ts),
 * pa se stranica sama uskladi kad se limiti promijene.
 */
export default async function ObjaviOglasPage({ params }: PageProps<"/[m]/objavi-oglas">) {
  const { m } = await params;
  if (!isMarket(m)) notFound();
  const t = (s: string) => tr(m, s);
  const privatno = limiti("K_RK_0").oglasa;
  const pravno = limiti("K_PRO_0").oglasa;
  const izdvajanje = IZDVAJANJE[0];

  return (
    <div className="bg-white text-navy">
      <Header2 />
      <main className="pb-12 md:pb-16">
        <nav aria-label={t("Putanja")} className="max-w-[1200px] px-4 pt-3 text-[13px] text-muted md:px-8 md:pt-4">
          <Link href="/" className="text-muted">{t("Početna")}</Link>
          <span aria-hidden="true"> › </span>
          <span>{t("Objavi besplatno oglas")}</span>
        </nav>

        {/* uvod: lijevo prednosti i dugme, desno fotografija na plavoj podlozi (kao baner na početnoj) */}
        <section className="max-w-[1200px] px-4 pt-3 md:px-8 md:pt-5">
          <div className="grid gap-6 border border-[#c9a659] bg-[#fdf9ef] p-5 shadow-[0_2px_12px_rgba(201,166,89,0.18)] md:grid-cols-[1.15fr_1fr] md:gap-8 md:p-8">
            <div>
              <h1 className="m-0 text-[26px] font-normal leading-[1.15] text-[#333333] md:text-[36px]">{t("Kako objaviti oglas na Kvadratoru")}</h1>
              <ul className="m-0 mt-5 flex list-none flex-col gap-3 p-0 text-[15px] md:text-[16px]">
                <Prednost>
                  <strong className="h-display">
                    {t("Prva")} {privatno} {t("oglasa su besplatna.")}
                  </strong>{" "}
                  {t("Kao privatno lice istovremeno možete imati")} {privatno} {t("aktivna oglasa bez plaćanja.")}
                </Prednost>
                <Prednost>{t("Dobijate svoj nalog u kojem uređujete oglase i pratite upite kupaca i zakupaca.")}</Prednost>
                <Prednost>{t("Kroz poruke na Kvadratoru odgovarate na pitanja, šaljete dodatne informacije i dogovarate razgledanje.")}</Prednost>
                <Prednost>
                  {t("Želite više pregleda? Izdvojite oglas ispred ostalih, već od")} {izdvajanje.krediti} {t("kredita za")} {izdvajanje.dana} {t("dana.")}
                </Prednost>
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {/* obrazac u pet koraka: oglas se može pripremiti i prije prijave */}
                <Link href="/novi-oglas" className="btn-primary min-h-[52px] px-7 text-[16px]">
                  {t("Objavi oglas")}
                </Link>
                <Link href="/prijava" className="inline-flex min-h-[52px] items-center border border-navy bg-white px-6 text-[15px] text-navy no-underline hover:bg-ice">
                  {t("Već imam nalog: Prijava")}
                </Link>
              </div>
              <p className="m-0 mt-4 text-[14px] text-muted">
                {t("Agencija, investitor ili proizvođač montažnih kuća?")}{" "}
                <a href="#firme">{t("Pogledajte uslove za firme")}</a>
              </p>
            </div>
            <div className="relative hidden min-h-[300px] overflow-hidden bg-navy md:block">
              <Photo k="baner-zgrada" alt="" className="absolute inset-0" style={{ objectPosition: "70% 45%" }} />
              <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,51,102,0)_45%,rgba(0,51,102,0.9)_100%)]" />
              <p className="absolute inset-x-0 bottom-0 m-0 p-5 text-white">
                <span className="h-display block text-[34px] leading-none">{privatno}</span>
                <span className="text-[15px]">{t("besplatna aktivna oglasa za privatna lica")}</span>
              </p>
            </div>
          </div>
        </section>

        {/* koraci: šta pripremiti da se nekretnina što prije proda ili izda */}
        <section aria-labelledby="koraci" className="max-w-[1200px] px-4 pt-10 md:px-8 md:pt-14">
          <h2 id="koraci" className="m-0 text-[22px] font-normal leading-tight text-[#333333] md:text-[28px]">
            {t("Šta pripremiti za objavu oglasa")}
          </h2>
          <p className="m-0 mt-2 max-w-[760px] text-[15px] text-muted md:text-[16px]">
            {t("Četiri stvari odlučuju koliko brzo ćete prodati ili izdati nekretninu:")}
          </p>
          <ol className="m-0 mt-6 grid list-none gap-4 p-0 md:grid-cols-2 md:gap-5">
            {KORACI.map((k, i) => (
              <li key={k.naslov} className="flex gap-4 border border-sky bg-white p-5 md:p-6">
                <span className="h-display flex h-10 w-10 flex-none items-center justify-center bg-[#3399cc] text-[18px] text-white">{i + 1}</span>
                <div>
                  <h3 className="h-display m-0 text-[17px] leading-snug">{t(k.naslov)}</h3>
                  <ul className="m-0 mt-2 flex list-none flex-col gap-1.5 p-0 text-[15px] text-ink">
                    {k.stavke.map((s) => (
                      <li key={s}>{t(s)}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* koliko je oglasa besplatno, po vrsti korisnika */}
        <section id="firme" aria-labelledby="besplatno" className="max-w-[1200px] scroll-mt-4 px-4 pt-10 md:px-8 md:pt-14">
          <h2 id="besplatno" className="m-0 text-[22px] font-normal leading-tight text-[#333333] md:text-[28px]">
            {t("Koliko oglasa mogu objaviti besplatno?")}
          </h2>
          <p className="m-0 mt-2 max-w-[760px] text-[15px] text-muted md:text-[16px]">
            {t("Broj se odnosi na aktivne oglase. Kad prodate ili izdate nekretninu i ugasite oglas, mjesto se oslobađa za novi.")}
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3 md:gap-5">
            <Uslov m={m} naslov="Privatno lice" broj={privatno} opis="Prodajete, izdajete ili tražite nekretninu za sebe." istaknut />
            <Uslov m={m} naslov="Pravno lice" broj={pravno} opis="Firma s jednim korisnikom koja oglašava svoje nekretnine." />
            <Uslov
              m={m}
              naslov="Agencije i firme s timom"
              broj={PAKETI.osnovni.oglasa}
              opis={`${t("Besplatan paket Osnovni, do")} ${PAKETI.osnovni.tim} ${t("člana tima. Za više oglasa: Standard")} (${PAKETI.standard.oglasa} ${t("oglasa")}, ${CIJENA_PAKETA.standard} ${t("kredita mjesečno")}) ${t("ili Premium")} (${t("bez ograničenja")}, ${CIJENA_PAKETA.premium} ${t("kredita mjesečno")}).`}
            />
          </div>
        </section>

        {/* prednosti objave na Kvadratoru */}
        <section aria-labelledby="prednosti" className="max-w-[1200px] px-4 pt-10 md:px-8 md:pt-14">
          <h2 id="prednosti" className="m-0 text-[22px] font-normal leading-tight text-[#333333] md:text-[28px]">
            {t("Zašto objaviti oglas na Kvadratoru")}
          </h2>
          <ul className="m-0 mt-6 grid list-none gap-4 p-0 md:grid-cols-3 md:gap-5">
            {PREDNOSTI.map((p) => (
              <li key={p.naslov} className="border-t-4 border-[#3399cc] bg-ice p-5 md:p-6">
                <h3 className="h-display m-0 text-[17px] leading-snug">{t(p.naslov)}</h3>
                <p className="m-0 mt-2 text-[15px] text-ink">{t(p.tekst)}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* završni poziv: tamnoplava traka */}
        <section className="max-w-[1200px] px-4 pt-10 md:px-8 md:pt-14">
          <div className="flex flex-col gap-4 bg-navy p-6 text-white md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <h2 className="h-display m-0 text-[20px] leading-tight md:text-[24px]">{t("Spremni ste? Oglas je gotov za nekoliko minuta.")}</h2>
              <p className="m-0 mt-1 text-[15px] text-[#cfe3f2]">{t("Napravite besplatan nalog i objavite prvi oglas.")}</p>
            </div>
            <Link href="/registracija" className="h-display inline-flex min-h-[52px] flex-none items-center justify-center bg-sun px-7 text-[16px] text-navy no-underline">
              {t("Objavi besplatno oglas")}
            </Link>
          </div>
        </section>
      </main>
      <Footer2 m={m} />
    </div>
  );
}

function Prednost({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className="mt-0.5 flex-none text-[#3399cc]">
        <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-ink">{children}</span>
    </li>
  );
}

function Uslov({ m, naslov, broj, opis, istaknut = false }: { m: Market; naslov: string; broj: number; opis: string; istaknut?: boolean }) {
  return (
    <div className={`flex flex-col border bg-white p-5 md:p-6 ${istaknut ? "border-2 border-navy" : "border-sky"}`}>
      <h3 className="h-display m-0 text-[17px]">{tr(m, naslov)}</h3>
      <p className="m-0 mt-3 flex items-baseline gap-2">
        <span className="h-display text-[40px] leading-none">{broj}</span>
        <span className="text-[15px] text-muted">{tr(m, "besplatnih aktivnih oglasa")}</span>
      </p>
      <p className="m-0 mt-3 text-[15px] text-ink">{tr(m, opis)}</p>
    </div>
  );
}

const KORACI: { naslov: string; stavke: string[] }[] = [
  {
    naslov: "Dobre fotografije i, ako možete, tlocrt",
    stavke: [
      "Pripremite kvalitetne fotografije prije objave. Možete ih dodati i kasnije, ali oglas bez njih rijetko ko otvori.",
      "Naslovna fotografija je najvažnija: nju kupci prvu vide u rezultatima pretrage.",
      "Poredajte fotografije logičnim redom, kao da vodite kupca kroz nekretninu, i birajte vodoravne kadrove.",
      "I ručno nacrtan tlocrt pomaže da kupac zamisli raspored prostorija.",
    ],
  },
  {
    naslov: "Tačna lokacija",
    stavke: [
      "Upišite tačnu adresu ili označite nekretninu na mapi, da vas pronađu oni koji traže baš u tom naselju.",
      "Oglasi s lokacijom se prikazuju i u pretrazi na mapi.",
    ],
  },
  {
    naslov: "Realna cijena",
    stavke: [
      "Cijena u skladu s tržištem donosi više upita i bržu prodaju.",
      "Niste sigurni? Pogledajte cijene sličnih nekretnina u istom naselju na Kvadratoru.",
    ],
  },
  {
    naslov: "Karakteristike i dobar opis",
    stavke: [
      "Popunite površinu, broj soba, sprat, grijanje i ostale podatke: svaki podatak pomaže kupcu da odluči.",
      "Istaknite ono što se ne vidi na fotografijama: mirne komšije, blizinu škole, prevoza i trgovina.",
    ],
  },
];

const PREDNOSTI: { naslov: string; tekst: string }[] = [
  {
    naslov: "Vidljivost u cijeloj regiji",
    tekst: "Kvadrator pretražuju kupci i zakupci iz Bosne i Hercegovine, Hrvatske, Crne Gore i Srbije.",
  },
  {
    naslov: "Sve na jednom mjestu",
    tekst: "Oglase, upite i poruke vodite iz svog naloga, na računaru i na mobitelu.",
  },
  {
    naslov: "Više pregleda kad vam treba",
    tekst: `Izdvojen oglas je istaknut ispred ostalih, na ${IZDVAJANJE.map((x) => x.dana).join(", ").replace(/, (\d+)$/, " ili $1")} dana.`,
  },
];

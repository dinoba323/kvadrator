"use client";

import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { nadjiPoziv, registracija, type Provider } from "@/lib/auth/demo";
import { useNalog } from "@/lib/auth/useNalog";
import { GRUPE, jeFirma, nazivUloge, REGISTRACIJA, type Sifra } from "@/lib/korisnici";
import { DRUSTVENA_KLJUC } from "./Drustvena";
import { DemoNapomena, Kartica, Kvacica, Polje, Poruka, Ucitavanje } from "./ui";

import { T, TX } from "@/components/T";
/**
 * Registracija: korisnik bira vrstu (privatno lice, firma, agencija, institucija, novogradnja, montažne kuće).
 * Ko registruje firmu s više korisnika postaje njen vlasnik; članovi tima dolaze preko poziva (?poziv=kod).
 * Nakon prijave preko Googlea/Facebooka email je već poznat i lozinka nije potrebna.
 */
export function RegistracijaForma() {
  const router = useRouter();
  const { m } = useParams<{ m: string }>();
  const kod = useSearchParams().get("poziv") ?? "";
  const s = useNalog();
  const [sifra, setSifra] = useState<Sifra>("K_RK_0");
  const [drustvena, setDrustvena] = useState<{ provider: Exclude<Provider, "email">; email: string } | null>(null);
  const [greska, setGreska] = useState("");
  const [salje, setSalje] = useState(false);

  // podaci iz prijave preko Googlea/Facebooka (sessionStorage je dostupan tek u pregledniku)
  useEffect(() => {
    const x = sessionStorage.getItem(DRUSTVENA_KLJUC);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- jednokratno čitanje iz sessionStorage nakon hidratacije
    if (x) setDrustvena(JSON.parse(x));
  }, []);

  if (!s) return <Ucitavanje />;
  const poz = kod ? nadjiPoziv(kod) : null;

  if (kod && !poz)
    return (
      <Kartica naslov="Poziv nije važeći">
        <Poruka><T>Poziv je već iskorišten, otkazan ili ne postoji. Zatražite novi poziv od vlasnika firme.</T></Poruka>
        <Link href="/registracija"><T>Registracija bez poziva</T></Link>
      </Kartica>
    );

  const firma = !poz && jeFirma(sifra);
  const email = poz?.poziv.email ?? drustvena?.email;

  async function posalji(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lozinka = String(f.get("lozinka") ?? "");
    if (!drustvena && lozinka !== String(f.get("lozinka2"))) return setGreska("Lozinke se ne podudaraju.");
    if (!f.get("uslovi")) return setGreska("Za registraciju je potrebno prihvatiti uslove korištenja.");
    setSalje(true);
    const r = await registracija({
      sifra,
      ime: String(f.get("ime")),
      email: email ?? String(f.get("email")),
      telefon: String(f.get("telefon") ?? ""),
      lozinka: drustvena ? null : lozinka,
      provider: drustvena?.provider ?? "email",
      firma: firma ? { naziv: String(f.get("firma")), jib: String(f.get("jib")), adresa: String(f.get("adresa")) } : undefined,
      pozivKod: poz ? kod : undefined,
      trziste: m,
    });
    setSalje(false);
    if (!r.ok) return setGreska(r.greska);
    sessionStorage.removeItem(DRUSTVENA_KLJUC);
    router.push("/moj-profil");
  }

  return (
    <form onSubmit={posalji} className="flex flex-col gap-5">
      {poz?.firma?.grupa ? (
        <Kartica naslov="Poziv u tim">
          <Poruka tip="info">
            <strong><TX>{poz.firma.naziv}</TX></strong> vas poziva u svoj tim kao <strong><TX>{nazivUloge(poz.firma.grupa, poz.poziv.uloga)}</TX></strong> ({GRUPE[poz.firma.grupa].kratko.toLowerCase()}).
          </Poruka>
        </Kartica>
      ) : (
        <Kartica naslov="1. Vrsta korisnika">
          <fieldset className="m-0 grid gap-2.5 border-0 p-0 sm:grid-cols-2 lg:grid-cols-3">
            <legend className="sr-only"><T>Vrsta korisnika</T></legend>
            {REGISTRACIJA.map((r) => {
              const izabran = r.sifra === sifra;
              return (
                <label
                  key={r.sifra}
                  className={`relative flex cursor-pointer flex-col gap-1 border p-4 pr-10 transition-colors ${izabran ? "border-navy bg-ice" : "border-sky bg-white hover:bg-ice"}`}
                >
                  <input type="radio" name="vrsta" value={r.naziv} checked={izabran} onChange={() => setSifra(r.sifra)} className="sr-only" />
                  <span className="h-display text-[16px]"><TX>{r.naziv}</TX></span>
                  <span className="text-[14px] text-muted"><TX>{r.opis}</TX></span>
                  {izabran && (
                    <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center bg-navy text-white">
                      <Kvacica size={14} />
                    </span>
                  )}
                </label>
              );
            })}
          </fieldset>
          {jeFirma(sifra) && sifra !== "K_PRO_0" && (
            <p className="m-0 text-[14px] text-muted"><T>Postajete vlasnik/administrator firme i nakon registracije možete pozvati članove svog tima.</T></p>
          )}
          <p className="m-0 text-[13px] text-muted"><T>Vrstu korisnika naknadno može promijeniti Kvadrator, na vaš zahtjev.</T></p>
        </Kartica>
      )}

      <Kartica naslov={poz ? "Vaši podaci" : "2. Vaši podaci"}>
        <div className="grid gap-3 md:grid-cols-2">
          <Polje label="Ime i prezime" id="r-ime" name="ime" required autoComplete="name" />
          {email ? (
            <Polje label="Email" id="r-email" name="email" type="email" value={email} readOnly className="field bg-ice px-3" pomoc={drustvena ? `Potvrđen preko ${drustvena.provider === "google" ? "Googlea" : "Facebooka"}.` : undefined} />
          ) : (
            <Polje label="Email" id="r-email" name="email" type="email" required autoComplete="email" />
          )}
          <Polje label="Telefon" id="r-telefon" name="telefon" type="tel" autoComplete="tel" placeholder="+387 6x xxx xxx" />
        </div>
        {firma && (
          <div className="grid gap-3 border-t border-line-soft pt-4 md:grid-cols-2">
            <Polje label="Naziv firme" id="r-firma" name="firma" required autoComplete="organization" />
            <Polje label="ID broj (JIB)" id="r-jib" name="jib" required inputMode="numeric" pomoc="12 ili 13 cifara." />
            <div className="md:col-span-2">
              <Polje label="Adresa sjedišta" id="r-adresa" name="adresa" autoComplete="street-address" />
            </div>
          </div>
        )}
        {!drustvena && (
          <div className="grid gap-3 border-t border-line-soft pt-4 md:grid-cols-2">
            <Polje label="Lozinka" id="r-lozinka" name="lozinka" type="password" required minLength={8} autoComplete="new-password" pomoc="Najmanje 8 znakova." />
            <Polje label="Ponovite lozinku" id="r-lozinka2" name="lozinka2" type="password" required minLength={8} autoComplete="new-password" />
          </div>
        )}
        <label className="flex items-start gap-2.5 text-[15px]">
          <input type="checkbox" name="uslovi" className="mt-1 h-4 w-4 accent-[#003366]" />
          <span>
            <T>Prihvatam</T> <a href="#"><T>uslove korištenja</T></a> i <a href="#"><T>politiku privatnosti</T></a>.
          </span>
        </label>
        {greska && <Poruka><TX>{greska}</TX></Poruka>}
        <button type="submit" disabled={salje} className="btn-primary h-[52px] text-base disabled:opacity-60 md:self-start md:px-10">
          <TX>{salje ? "Registracija…" : "Registruj se"}</TX>
        </button>
        <DemoNapomena><T>Demo: nalog se čuva samo u ovom pregledniku, a email se ne potvrđuje. U pravoj verziji stiže email s linkom za potvrdu.</T></DemoNapomena>
      </Kartica>
      <p className="m-0 text-[15px]">
        <T>Već imate nalog?</T> <Link href="/prijava"><T>Prijavite se</T></Link>
      </p>
    </form>
  );
}

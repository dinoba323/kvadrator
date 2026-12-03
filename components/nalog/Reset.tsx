"use client";

import Link from "next/link";
import { useState } from "react";
import { postaviNovuLozinku, zatraziReset } from "@/lib/auth/demo";
import { DemoNapomena, Kartica, Polje, Poruka } from "./ui";

import { T, TX } from "@/components/T";
/** Zaboravljena lozinka: 1) email, 2) kod iz emaila i nova lozinka. */
export function ResetForma() {
  const [email, setEmail] = useState("");
  const [korak, setKorak] = useState<1 | 2 | 3>(1);
  const [demoKod, setDemoKod] = useState<string | null>(null);
  const [greska, setGreska] = useState("");

  function trazi(e: React.FormEvent) {
    e.preventDefault();
    const r = zatraziReset(email);
    if (!r.ok) return setGreska(r.greska);
    setDemoKod(r.data.kod);
    setGreska("");
    setKorak(2);
  }

  async function postavi(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("lozinka") !== f.get("lozinka2")) return setGreska("Lozinke se ne podudaraju.");
    const r = await postaviNovuLozinku(email, String(f.get("kod")), String(f.get("lozinka")));
    if (!r.ok) return setGreska(r.greska);
    setGreska("");
    setKorak(3);
  }

  return (
    <Kartica naslov="Zaboravljena lozinka">
      {korak === 1 && (
        <form onSubmit={trazi} className="flex flex-col gap-3">
          <p className="m-0 text-[15px] text-muted"><T>Upišite email adresu naloga i poslaćemo vam kod za postavljanje nove lozinke.</T></p>
          <Polje label="Email" id="z-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          {greska && <Poruka><TX>{greska}</TX></Poruka>}
          <button type="submit" className="btn-primary h-[52px] text-base">
            <T>Pošalji kod</T>
          </button>
        </form>
      )}
      {korak === 2 && (
        <form onSubmit={postavi} className="flex flex-col gap-3">
          <Poruka tip="info">Ako nalog s adresom {email} postoji, na nju je poslan kod od 6 cifara.</Poruka>
          {demoKod && <DemoNapomena>Demo (email se ne šalje): vaš kod je <strong><TX>{demoKod}</TX></strong>.</DemoNapomena>}
          <Polje label="Kod iz emaila" id="z-kod" name="kod" required inputMode="numeric" autoComplete="one-time-code" />
          <Polje label="Nova lozinka" id="z-lozinka" name="lozinka" type="password" required minLength={8} autoComplete="new-password" pomoc="Najmanje 8 znakova." />
          <Polje label="Ponovite novu lozinku" id="z-lozinka2" name="lozinka2" type="password" required minLength={8} autoComplete="new-password" />
          {greska && <Poruka><TX>{greska}</TX></Poruka>}
          <button type="submit" className="btn-primary h-[52px] text-base">
            <T>Postavi novu lozinku</T>
          </button>
        </form>
      )}
      {korak === 3 && (
        <>
          <Poruka tip="uspjeh"><T>Lozinka je promijenjena. Sada se možete prijaviti.</T></Poruka>
          <Link href="/prijava" className="btn-primary h-[52px] text-base">
            <T>Prijava</T>
          </Link>
        </>
      )}
      {korak !== 3 && (
        <Link href="/prijava" className="text-[15px]">
          <T>Nazad na prijavu</T>
        </Link>
      )}
    </Kartica>
  );
}

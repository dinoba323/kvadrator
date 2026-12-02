import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Header2 } from "@/components/home2/Header2";
import { Footer2 } from "@/components/home2/Sections";
import { RegistracijaForma } from "@/components/nalog/Registracija";
import { NaslovStranice, Ucitavanje } from "@/components/nalog/ui";
import { isMarket } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Registracija",
  description: "Napravite Kvadrator nalog: privatno lice, firma, agencija, institucija, novogradnja ili proizvođač montažnih kuća.",
};

export default async function RegistracijaPage({ params }: PageProps<"/[m]/registracija">) {
  const { m } = await params;
  if (!isMarket(m)) notFound();
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <main className="pb-12 md:pb-16">
        <NaslovStranice naslov="Registracija" opis="Odaberite vrstu korisnika i napravite nalog za nekoliko sekundi." />
        <div className="max-w-[1200px] px-4 md:px-8">
          {/* forma čita ?poziv= iz adrese, pa je u Suspense granici */}
          <Suspense fallback={<Ucitavanje />}>
            <RegistracijaForma />
          </Suspense>
        </div>
      </main>
      <Footer2 m={m} />
    </div>
  );
}

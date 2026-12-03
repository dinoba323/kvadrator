import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header2 } from "@/components/home2/Header2";
import { Footer2 } from "@/components/home2/Sections";
import { ResetForma } from "@/components/nalog/Reset";
import { NaslovStranice } from "@/components/nalog/ui";
import { isMarket } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Zaboravljena lozinka",
  robots: { index: false },
};

export default async function ZaboravljenaLozinkaPage({ params }: PageProps<"/[m]/zaboravljena-lozinka">) {
  const { m } = await params;
  if (!isMarket(m)) notFound();
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <main className="pb-12 md:pb-16">
        <NaslovStranice naslov="Nova lozinka" opis="Postavite novu lozinku za svoj Kvadrator nalog." />
        <div className="max-w-[560px] px-4 md:px-8">
          <ResetForma />
        </div>
      </main>
      <Footer2 m={m} />
    </div>
  );
}

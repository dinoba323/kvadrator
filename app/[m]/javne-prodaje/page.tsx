import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { KategorijaLanding } from "@/components/kategorije/KategorijaLanding";
import { JavniIzvori } from "@/components/javneProdaje/JavniIzvori";
import { Header2 } from "@/components/home2/Header2";
import { Footer2 } from "@/components/home2/Sections";
import { isMarket, tr, zemlja } from "@/lib/i18n";
import { JAVNE_PRODAJE, POGODNOSTI_PRODAJE, VRSTE_PRODAJE } from "@/lib/javneProdaje";
import { ucitajJavneIzvore } from "@/lib/konektori/arhiva";
import { lokacijaOglasa, regijeTrzista } from "@/lib/lokacija";

export async function generateMetadata({ params }: PageProps<"/[m]/javne-prodaje">): Promise<Metadata> {
  const { m } = await params;
  if (!isMarket(m)) return {};
  return { title: tr(m, "Javne prodaje i aukcije"), description: tr(m, "Sudske, javne, stečajne i porezne prodaje nekretnina, s datumom licitacije.") };
}

export default function JavneProdajePage({ params }: PageProps<"/[m]/javne-prodaje">) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <JavneProdaje params={params} />
    </Suspense>
  );
}

/**
 * Javne prodaje u istom rasporedu kao stranice kategorija: naslov u zlatnom okviru, filteri lijevo, kartice oglasa
 * (standardna kartica za kategorije, s datumom licitacije), a desno modul s oglasima javnih izvora.
 */
async function JavneProdaje({ params }: Pick<PageProps<"/[m]/javne-prodaje">, "params">) {
  const { m } = await params;
  if (!isMarket(m)) notFound();
  // oglasi konektora koji rade uživo (npr. Porezna uprava FBiH), iz trajne arhive
  const uzivo = await ucitajJavneIzvore({ samoNaStranici: true });
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <main className="pb-12 md:pb-16">
        {/* naslov u tankom zlatnom okviru, isti stil kao na stranicama kategorija */}
        <div className="max-w-[1920px] px-4 pb-4 pt-4 md:px-8 md:pb-6 md:pt-6">
          <div className="border border-[#c9a659] bg-[#fdf9ef] px-4 py-3 shadow-[0_2px_12px_rgba(201,166,89,0.18)] md:px-6 md:py-4">
            <h1 className="m-0 text-[24px] font-normal leading-[1.15] text-[#333333] md:text-[32px]">{tr(m, "Javne prodaje i aukcije")}</h1>
            <p className="m-0 mt-1 text-[14px] text-muted md:text-[15px]">{tr(m, "Sudske, javne, stečajne i porezne prodaje nekretnina, s datumom licitacije.")}</p>
          </div>
        </div>
        <KategorijaLanding
          kategorija="Javne prodaje"
          tipNaziv="Vrsta prodaje"
          tipovi={VRSTE_PRODAJE}
          pogodnosti={POGODNOSTI_PRODAJE}
          sobe
          bezVrste
          regije={regijeTrzista(zemlja(m))}
          items={JAVNE_PRODAJE.map((x) => ({
            ...x,
            title: tr(m, x.title),
            loc: tr(m, x.loc),
            ...lokacijaOglasa(zemlja(m), tr(m, x.loc)),
            price: tr(m, x.price),
          }))}
          desno={<JavniIzvori uzivo={uzivo} />}
        />
      </main>
      <Footer2 m={m} />
    </div>
  );
}

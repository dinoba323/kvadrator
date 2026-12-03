import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { KategorijaLanding } from "@/components/kategorije/KategorijaLanding";
import { Header2 } from "@/components/home2/Header2";
import { Footer2 } from "@/components/home2/Sections";
import { demoPonude } from "@/lib/demoOglasi";
import { isMarket, tr, zemlja } from "@/lib/i18n";
import { getKategorija, KATEGORIJE } from "@/lib/kategorije";
import { lokacijaOglasa, regijeTrzista } from "@/lib/lokacija";

/** Landing stranice kategorija (/kuce, /zemljista, /za-odmor…); stanovi i luksuzne nekretnine imaju svoje stranice. */
export function generateStaticParams() {
  return KATEGORIJE.map((k) => ({ kategorija: k.path }));
}

export async function generateMetadata({ params }: PageProps<"/[m]/[kategorija]">): Promise<Metadata> {
  const { kategorija, m } = await params;
  const k = getKategorija(kategorija);
  if (!k || !isMarket(m)) return {};
  return { title: tr(m, k.naslov), description: tr(m, k.opis) };
}

export default function KategorijaPage({ params }: PageProps<"/[m]/[kategorija]">) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <Kategorija params={params} />
    </Suspense>
  );
}

async function Kategorija({ params }: Pick<PageProps<"/[m]/[kategorija]">, "params">) {
  const { kategorija, m } = await params;
  const k = getKategorija(kategorija);
  if (!k || !isMarket(m)) notFound();
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <main className="pb-12 md:pb-16">
        {/* naslov u tankom zlatnom okviru, isti stil kao na stranici stanova */}
        <div className="max-w-[1920px] px-4 pb-4 pt-4 md:px-8 md:pb-6 md:pt-6">
          <div className="border border-[#c9a659] bg-[#fdf9ef] px-4 py-3 shadow-[0_2px_12px_rgba(201,166,89,0.18)] md:px-6 md:py-4">
            <h1 className="m-0 text-[24px] font-normal leading-[1.15] text-[#333333] md:text-[32px]">{tr(m, k.naslov)}</h1>
            <p className="m-0 mt-1 text-[14px] text-muted md:text-[15px]">{tr(m, k.opis)}</p>
          </div>
        </div>
        {/* prevode se samo tekstovi, lokacije i cijene; vrsta, tip i pogodnosti ostaju isti zbog filtera */}
        <KategorijaLanding
          kategorija={k.naslov}
          tipNaziv={k.tipNaziv}
          tipovi={k.tipovi}
          pogodnosti={k.pogodnosti}
          sobe={k.sobe}
          regije={regijeTrzista(zemlja(m))}
          items={[
            ...k.items.map((x) => ({
              ...x,
              title: tr(m, x.title),
              loc: tr(m, x.loc),
              // regija i mjesto iz tabele lokacija države (za filter)
              ...lokacijaOglasa(zemlja(m), tr(m, x.loc)),
              price: tr(m, x.price),
              oldPrice: x.oldPrice && tr(m, x.oldPrice),
            })),
            // kuće i zemljišta: demo oglas u svakom mjestu države (bez premještanja, samo jezik i valuta)
            ...demoPonude(zemlja(m), k.id).map((x) => ({ ...x, title: tr(m, x.title, { premjesti: false }), price: tr(m, x.price, { premjesti: false }) })),
          ]}
        />
      </main>
      <Footer2 m={m} />
    </div>
  );
}

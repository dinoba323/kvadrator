import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header2 } from "@/components/home2/Header2";
import { Footer2 } from "@/components/home2/Sections";
import { StanoviLanding } from "@/components/stanovi/StanoviLanding";
import { isMarket, tr } from "@/lib/i18n";
import { STANOVI } from "@/lib/stanovi";

export const metadata: Metadata = {
  title: "Stanovi",
  description: "Stanovi za prodaju i najam: garsonjere, dvosobni, trosobni i veći stanovi.",
};

export default async function StanoviPage({ params }: PageProps<"/[m]/stanovi">) {
  const { m } = await params;
  if (!isMarket(m)) notFound();
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <main className="pb-12 md:pb-16">
        {/* naslov u tankom zlatnom okviru, isti stil kao izdvojene nekretnine na početnoj */}
        <div className="max-w-[1920px] px-4 pb-4 pt-4 md:px-8 md:pb-6 md:pt-6">
          <div className="border border-[#c9a659] bg-[#fdf9ef] px-4 py-3 shadow-[0_2px_12px_rgba(201,166,89,0.18)] md:px-6 md:py-4">
            <h1 className="m-0 text-[24px] font-normal leading-[1.15] text-[#333333] md:text-[32px]">Stanovi</h1>
            <p className="m-0 mt-1 text-[14px] text-muted md:text-[15px]">Stanovi za prodaju i najam, od garsonjera do penthausa.</p>
          </div>
        </div>
        {/* prevode se samo tekstovi i cijene; tip stana, pogodnosti i fotografije ostaju isti zbog filtera */}
        <StanoviLanding
          items={STANOVI.map((x) => ({
            ...x,
            title: tr(m, x.title),
            loc: tr(m, x.loc),
            price: tr(m, x.price),
            oldPrice: x.oldPrice && tr(m, x.oldPrice),
          }))}
        />
      </main>
      <Footer2 m={m} />
    </div>
  );
}

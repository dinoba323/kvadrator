import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Header2 } from "@/components/home2/Header2";
import { Footer2 } from "@/components/home2/Sections";
import { InvestitorLanding } from "@/components/investitor/InvestitorLanding";
import { isMarket, localize } from "@/lib/i18n";
import { getInvestitor, INVESTITORI } from "@/lib/investitori";

/** Proizvođači montažnih kuća (isti podaci kao investitori, s tipovima kuća umjesto projekata). */
const proizvodjac = (slug: string) => {
  const i = getInvestitor(slug);
  return i?.vrsta === "montazne" ? i : undefined;
};

export function generateStaticParams() {
  return INVESTITORI.filter((i) => i.vrsta === "montazne").map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[m]/montazne-kuce/[slug]">): Promise<Metadata> {
  const { m, slug } = await params;
  const p = proizvodjac(slug);
  if (!p || !isMarket(m)) return {};
  const i = localize(m, p);
  return {
    title: `${i.naziv} – montažne kuće`,
    description: `${i.naziv}: tipovi montažnih kuća s modelima i cijenama, reference i kontakt prodaje. ${i.opis}`,
  };
}

/** Stranica proizvođača montažnih kuća (/montazne-kuce/[slug]): ista stranica kao investitor, s tipovima kuća. */
export default function ProizvodjacPage({ params }: PageProps<"/[m]/montazne-kuce/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <Proizvodjac params={params} />
    </Suspense>
  );
}

async function Proizvodjac({ params }: Pick<PageProps<"/[m]/montazne-kuce/[slug]">, "params">) {
  const { m, slug } = await params;
  const p = proizvodjac(slug);
  if (!isMarket(m) || !p) notFound();
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <InvestitorLanding inv={localize(m, p)} />
      <Footer2 m={m} />
    </div>
  );
}

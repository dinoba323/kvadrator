import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Header2 } from "@/components/home2/Header2";
import { Footer2 } from "@/components/home2/Sections";
import { InvestitorLanding } from "@/components/investitor/InvestitorLanding";
import { isMarket, localize } from "@/lib/i18n";
import { getInvestitor, INVESTITORI } from "@/lib/investitori";

export function generateStaticParams() {
  return INVESTITORI.filter((i) => i.vrsta !== "montazne").map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[m]/investitor/[slug]">): Promise<Metadata> {
  const { m, slug } = await params;
  const inv = getInvestitor(slug);
  if (!inv || !isMarket(m)) return {};
  const i = localize(m, inv);
  return {
    title: `${i.naziv} – investitor, novogradnja`,
    description: `${i.naziv}: aktuelni i završeni projekti novogradnje, reference i kontakt prodaje. ${i.opis}`,
  };
}

/** Stranica investitora u novogradnji (/investitor/[slug]). */
export default function InvestitorPage({ params }: PageProps<"/[m]/investitor/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <Investitor params={params} />
    </Suspense>
  );
}

async function Investitor({ params }: Pick<PageProps<"/[m]/investitor/[slug]">, "params">) {
  const { m, slug } = await params;
  const inv = getInvestitor(slug);
  // proizvođači montažnih kuća imaju svoju stranicu (/montazne-kuce/[slug])
  if (!isMarket(m) || !inv || inv.vrsta === "montazne") notFound();
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <InvestitorLanding inv={localize(m, inv)} />
      <Footer2 m={m} />
    </div>
  );
}

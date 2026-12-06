import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Header2 } from "@/components/home2/Header2";
import { Footer2 } from "@/components/home2/Sections";
import { TipKuceLanding } from "@/components/investitor/TipKuce";
import { isMarket, localize } from "@/lib/i18n";
import { getInvestitor, INVESTITORI } from "@/lib/investitori";
import { tipSlug } from "@/lib/tipoviKuca";

const proizvodjac = (slug: string) => {
  const i = getInvestitor(slug);
  return i?.vrsta === "montazne" ? i : undefined;
};

/** Početni tipovi kuća; tipovi dodani u Alatima se iscrtavaju na zahtjev (podaci su u pregledniku). */
export function generateStaticParams() {
  return INVESTITORI.filter((i) => i.vrsta === "montazne").flatMap((i) => i.projekti.map((p) => ({ slug: i.slug, tip: tipSlug(p) })));
}

export async function generateMetadata({ params }: PageProps<"/[m]/montazne-kuce/[slug]/[tip]">): Promise<Metadata> {
  const { m, slug, tip } = await params;
  const p = proizvodjac(slug);
  if (!p || !isMarket(m)) return {};
  const i = localize(m, p);
  const t = i.projekti.find((x) => tipSlug(x) === tip);
  if (!t) return { title: `${i.naziv} – montažne kuće` };
  return {
    title: `${t.naziv} – montažna kuća, ${i.naziv}`,
    description: `${t.naziv}: ${t.opis} Površine ${t.povrsine}, cijena od ${t.cijenaOd}. Vizualizacije, tlocrti, varijacije i izvedeni objekti.`,
  };
}

/** Landing stranica tipa montažne kuće (/montazne-kuce/[proizvođač]/[tip]). */
export default function TipKucePage({ params }: PageProps<"/[m]/montazne-kuce/[slug]/[tip]">) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <TipKuce params={params} />
    </Suspense>
  );
}

async function TipKuce({ params }: Pick<PageProps<"/[m]/montazne-kuce/[slug]/[tip]">, "params">) {
  const { m, slug, tip } = await params;
  const p = proizvodjac(slug);
  if (!isMarket(m) || !p) notFound();
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <TipKuceLanding inv={localize(m, p)} tip={tip} />
      <Footer2 m={m} />
    </div>
  );
}

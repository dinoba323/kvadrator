import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Header2 } from "@/components/home2/Header2";
import { Footer2 } from "@/components/home2/Sections";
import { ModelKuce } from "@/components/investitor/TipKuce";
import { isMarket, localize } from "@/lib/i18n";
import { getInvestitor, INVESTITORI } from "@/lib/investitori";
import { pocetneJedinice } from "@/lib/jedinice";
import { modelSlug, tipSlug } from "@/lib/tipoviKuca";

const proizvodjac = (slug: string) => {
  const i = getInvestitor(slug);
  return i?.vrsta === "montazne" ? i : undefined;
};

/** Početni modeli početnih tipova kuća; ostali se iscrtavaju na zahtjev. */
export function generateStaticParams() {
  return INVESTITORI.filter((i) => i.vrsta === "montazne").flatMap((i) =>
    i.projekti.flatMap((p) => pocetneJedinice(p).map((j) => ({ slug: i.slug, tip: tipSlug(p), model: modelSlug(j) }))),
  );
}

export async function generateMetadata({ params }: PageProps<"/[m]/montazne-kuce/[slug]/[tip]/[model]">): Promise<Metadata> {
  const { m, slug, tip, model } = await params;
  const p = proizvodjac(slug);
  if (!p || !isMarket(m)) return {};
  const i = localize(m, p);
  const t = i.projekti.find((x) => tipSlug(x) === tip);
  const j = t && pocetneJedinice(t).find((x) => modelSlug(x) === model);
  if (!t || !j) return { title: `${i.naziv} – montažne kuće` };
  return {
    title: `${j.oznaka} – montažna kuća ${j.detalji.povrsina} m², ${i.naziv}`,
    description: `Model ${j.oznaka} (tip ${t.naziv}): tlocrt s mjerama, karakteristike, materijali i šta je uključeno u cijenu.`,
  };
}

/** Stranica modela montažne kuće (/montazne-kuce/[proizvođač]/[tip]/[model]). */
export default function ModelKucePage({ params }: PageProps<"/[m]/montazne-kuce/[slug]/[tip]/[model]">) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <Model params={params} />
    </Suspense>
  );
}

async function Model({ params }: Pick<PageProps<"/[m]/montazne-kuce/[slug]/[tip]/[model]">, "params">) {
  const { m, slug, tip, model } = await params;
  const p = proizvodjac(slug);
  if (!isMarket(m) || !p) notFound();
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <ModelKuce inv={localize(m, p)} tip={tip} model={model} />
      <Footer2 m={m} />
    </div>
  );
}

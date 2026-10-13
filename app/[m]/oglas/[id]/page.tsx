import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { OglasView2 } from "@/components/oglas2/OglasView2";
import { isMarket, localize } from "@/lib/i18n";
import { getOglas, OGLASI } from "@/lib/oglasi";

export function generateStaticParams() {
  return OGLASI.map((o) => ({ id: o.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[m]/oglas/[id]">): Promise<Metadata> {
  const { id, m } = await params;
  const found = getOglas(id);
  if (!found || !isMarket(m)) return {};
  const oglas = localize(m, found);
  return {
    title: `${oglas.title} – ${oglas.vrstaLabel.toLowerCase()}`,
    description: `${oglas.title}, ${oglas.location}. ${oglas.price.main}.`,
  };
}

export default function OglasPage({ params }: PageProps<"/[m]/oglas/[id]">) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-sand" />}>
      <Oglas params={params} />
    </Suspense>
  );
}

async function Oglas({ params }: Pick<PageProps<"/[m]/oglas/[id]">, "params">) {
  const { id, m } = await params;
  const oglas = getOglas(id);
  if (!oglas || !isMarket(m)) notFound();
  return <OglasView2 oglas={localize(m, oglas)} m={m} />;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArhivaOglasa } from "@/components/nalog/OglasDemoStranica";
import { isMarket } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Arhiva oglasa",
  robots: { index: false, follow: false },
};

/** Interni pregled oglasa iz profila, i nakon što je prodan, završen ili obrisan (samo prodavac i Kvadrator). */
export default function ArhivaOglasaPage({ params }: PageProps<"/[m]/alati/oglas/[id]">) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-sand" />}>
      <Arhiva params={params} />
    </Suspense>
  );
}

async function Arhiva({ params }: Pick<PageProps<"/[m]/alati/oglas/[id]">, "params">) {
  const { id, m } = await params;
  if (!isMarket(m)) notFound();
  return <ArhivaOglasa id={id} m={m} />;
}

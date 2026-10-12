import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { OglasView } from "@/components/oglas/OglasView";
import { getOglas, OGLASI } from "@/lib/oglasi";

export function generateStaticParams() {
  return OGLASI.map((o) => ({ id: o.slug }));
}

export async function generateMetadata({ params }: PageProps<"/oglas/[id]">): Promise<Metadata> {
  const { id } = await params;
  const oglas = getOglas(id);
  if (!oglas) return {};
  return {
    title: `${oglas.title} – ${oglas.vrsta === "najam" ? "najam" : "prodaja"}`,
    description: `${oglas.title}, ${oglas.location}. ${oglas.price.main}.`,
  };
}

export default function OglasPage({ params }: PageProps<"/oglas/[id]">) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-sand" />}>
      <Oglas params={params} />
    </Suspense>
  );
}

async function Oglas({ params }: Pick<PageProps<"/oglas/[id]">, "params">) {
  const { id } = await params;
  const oglas = getOglas(id);
  if (!oglas) notFound();
  return <OglasView oglas={oglas} />;
}

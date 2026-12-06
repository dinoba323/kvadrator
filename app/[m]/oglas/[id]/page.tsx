import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JavniDemoOglas } from "@/components/nalog/OglasDemoStranica";
import { OglasView2 } from "@/components/oglas2/OglasView2";
import { isMarket, localize, type Market, zemlja } from "@/lib/i18n";
import { entitetRegije, lokacijaOglasa } from "@/lib/lokacija";
import { getOglas, OGLASI, type Oglas } from "@/lib/oglasi";

export function generateStaticParams() {
  return OGLASI.map((o) => ({ id: o.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[m]/oglas/[id]">): Promise<Metadata> {
  const { id, m } = await params;
  const found = getOglas(id);
  if (!isMarket(m)) return {};
  // oglasi objavljeni u profilu (demo baza u pregledniku) ne idu u pretragu
  if (!found) return { title: "Oglas", robots: { index: false } };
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
  if (!isMarket(m)) notFound();
  // nije primjer oglasa: oglas objavljen u profilu (o-…) ili jedinica projekta (j-…); prikazuje se samo dok je aktivan
  if (!oglas) {
    if (!id.startsWith("o-") && !id.startsWith("j-")) notFound();
    return <JavniDemoOglas id={id} m={m} />;
  }
  return <OglasView2 oglas={saLokacijom(m, localize(m, oglas))} m={m} />;
}

/**
 * Red "Županija / Kanton / Entitet" iz tabele lokacija države (regija i, u BiH, entitet ili distrikt),
 * umjesto teksta iz primjera oglasa koji se za druge države samo premješta.
 */
function saLokacijom(m: Market, oglas: Oglas): Oglas {
  const { regija } = lokacijaOglasa(zemlja(m), oglas.location);
  if (!regija) return oglas;
  const dd = [regija, entitetRegije(zemlja(m), regija)].filter(Boolean).join(", ");
  return { ...oglas, groups: oglas.groups.map((g) => ({ ...g, rows: g.rows.map((r) => (r.dt.startsWith("Županija") ? { ...r, dd } : r)) })) };
}

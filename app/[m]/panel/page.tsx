import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Header2 } from "@/components/home2/Header2";
import { Footer2 } from "@/components/home2/Sections";
import { Panel } from "@/components/nalog/Panel";
import { isMarket } from "@/lib/i18n";
import { ucitajJavneIzvore } from "@/lib/konektori/arhiva";

export const metadata: Metadata = {
  title: "Kontrolni panel",
  robots: { index: false },
};

export default async function PanelPage({ params }: PageProps<"/[m]/panel">) {
  const { m } = await params;
  if (!isMarket(m)) notFound();
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <main className="pb-12 md:pb-16">
        {/* dok se učitava stanje konektora javnih prodaja, panel radi s demo vrijednostima */}
        <Suspense fallback={<Panel />}>
          <PanelSaIzvorima />
        </Suspense>
      </main>
      <Footer2 m={m} />
    </div>
  );
}

/** Panel sa stvarnim stanjem konektora javnih prodaja i cijelom arhivom njihovih oglasa. */
async function PanelSaIzvorima() {
  return <Panel uzivo={await ucitajJavneIzvore()} />;
}

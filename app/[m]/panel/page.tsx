import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header2 } from "@/components/home2/Header2";
import { Footer2 } from "@/components/home2/Sections";
import { Panel } from "@/components/nalog/Panel";
import { isMarket } from "@/lib/i18n";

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
        <Panel />
      </main>
      <Footer2 m={m} />
    </div>
  );
}

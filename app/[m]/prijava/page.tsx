import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header2 } from "@/components/home2/Header2";
import { Footer2 } from "@/components/home2/Sections";
import { DemoNalozi, PrijavaForma } from "@/components/nalog/Prijava";
import { NaslovStranice } from "@/components/nalog/ui";
import { isMarket } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Prijava",
  description: "Prijava na Kvadrator nalog.",
  robots: { index: false },
};

export default async function PrijavaPage({ params }: PageProps<"/[m]/prijava">) {
  const { m } = await params;
  if (!isMarket(m)) notFound();
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <main className="pb-12 md:pb-16">
        <NaslovStranice naslov="Prijava" opis="Prijavite se na svoj Kvadrator nalog." />
        <div className="grid max-w-[1200px] items-start gap-5 px-4 md:grid-cols-[minmax(0,480px)_minmax(0,1fr)] md:gap-8 md:px-8">
          <PrijavaForma />
          <DemoNalozi />
        </div>
      </main>
      <Footer2 m={m} />
    </div>
  );
}

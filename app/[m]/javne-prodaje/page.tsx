import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header2 } from "@/components/home2/Header2";
import { Aukcije, Footer2 } from "@/components/home2/Sections";
import { isMarket } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Javne prodaje i aukcije",
  description: "Sudske i javne prodaje nekretnina, s datumom licitacije.",
};

export default async function JavneProdajePage({ params }: PageProps<"/[m]/javne-prodaje">) {
  const { m } = await params;
  if (!isMarket(m)) notFound();
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <Aukcije m={m} />
      <Footer2 m={m} />
    </div>
  );
}

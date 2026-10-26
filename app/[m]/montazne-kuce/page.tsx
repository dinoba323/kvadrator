import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header2 } from "@/components/home2/Header2";
import { Footer2, Montazne } from "@/components/home2/Sections";
import { isMarket } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Montažne kuće",
  description: "Montažne kuće i njihovi modeli na jednom mjestu.",
};

export default async function MontazneKucePage({ params }: PageProps<"/[m]/montazne-kuce">) {
  const { m } = await params;
  if (!isMarket(m)) notFound();
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <Montazne m={m} />
      <Footer2 m={m} />
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header2 } from "@/components/home2/Header2";
import { Footer2, Montazne } from "@/components/home2/Sections";
import { InvestitoriTraka } from "@/components/investitor/InvestitorLanding";
import { PretragaModela } from "@/components/investitor/PretragaModela";
import { isMarket, localize } from "@/lib/i18n";
import { INVESTITORI } from "@/lib/investitori";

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
      {/* modeli kuća svih proizvođača, s filterima po prostorijama, etažama, površini i cijeni */}
      <PretragaModela />
      {/* proizvođači s vlastitim stranicama (tipovi kuća s modelima, reference) */}
      <InvestitoriTraka investitori={localize(m, INVESTITORI.filter((i) => i.vrsta === "montazne"))} naslov="Proizvođači" />
      <Footer2 m={m} />
    </div>
  );
}

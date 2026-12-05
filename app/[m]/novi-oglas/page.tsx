import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header2 } from "@/components/home2/Header2";
import { Footer2 } from "@/components/home2/Sections";
import { NoviOglas } from "@/components/objava/NoviOglas";
import { isMarket } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Objavi oglas",
  robots: { index: false },
};

/** Objava oglasa u pet koraka (prijavljeni korisnici; bez naloga se oglas može pripremiti, a objava traži prijavu). */
export default async function NoviOglasPage({ params }: PageProps<"/[m]/novi-oglas">) {
  const { m } = await params;
  if (!isMarket(m)) notFound();
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <main className="pb-12 md:pb-16">
        <NoviOglas />
      </main>
      <Footer2 m={m} />
    </div>
  );
}

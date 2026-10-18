import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header2 } from "@/components/home2/Header2";
import { Footer2 } from "@/components/home2/Sections";
import { TvHome } from "@/components/tv/TvHome";
import { isMarket, localize } from "@/lib/i18n";
import { EPIZODE, TV_TAGS } from "@/lib/tv";

export const metadata: Metadata = {
  title: "Kvadrator TV",
  description: "Video obilasci nekretnina, kvartovi i savjeti za kupce. Nove epizode svake sedmice.",
};

export default async function TvPage({ params }: PageProps<"/[m]/tv">) {
  const { m } = await params;
  if (!isMarket(m)) notFound();
  const all = localize(m, EPIZODE);
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <TvHome videos={all.filter((e) => !e.short)} shorts={all.filter((e) => e.short)} tags={localize(m, [...TV_TAGS])} />
      <Footer2 m={m} />
    </div>
  );
}

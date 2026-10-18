import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header2 } from "@/components/home2/Header2";
import { Footer2 } from "@/components/home2/Sections";
import { Watch } from "@/components/tv/Watch";
import { isMarket, localize } from "@/lib/i18n";
import { EPIZODE, getEpizoda } from "@/lib/tv";

export function generateStaticParams() {
  return EPIZODE.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[m]/tv/[slug]">): Promise<Metadata> {
  const { slug, m } = await params;
  const e = getEpizoda(slug);
  if (!e || !isMarket(m)) return {};
  const l = localize(m, e);
  return { title: `${l.title} – Kvadrator TV`, description: l.desc[0] };
}

export default async function WatchPage({ params }: PageProps<"/[m]/tv/[slug]">) {
  const { slug, m } = await params;
  const found = getEpizoda(slug);
  if (!found || !isMarket(m)) notFound();
  const all = localize(m, EPIZODE);
  const e = localize(m, found);
  // sljedeće: prvo ista tema, pa ostale duge epizode
  const longs = all.filter((x) => !x.short && x.slug !== e.slug);
  const next = [...longs.filter((x) => x.tag === e.tag), ...longs.filter((x) => x.tag !== e.tag)].slice(0, 8);
  const shorts = all.filter((x) => x.short && x.slug !== e.slug).slice(0, 6);
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <Watch e={e} next={next} shorts={shorts} />
      <Footer2 m={m} />
    </div>
  );
}

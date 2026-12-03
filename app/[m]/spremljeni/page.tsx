import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Header2 } from "@/components/home2/Header2";
import { Footer2 } from "@/components/home2/Sections";
import { Spremljeni } from "@/components/nalog/Spremljeni";
import { isMarket } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Spremljeni oglasi",
  robots: { index: false },
};

export default async function SpremljeniPage({ params }: PageProps<"/[m]/spremljeni">) {
  const { m } = await params;
  if (!isMarket(m)) notFound();
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <main className="pb-12 md:pb-16">
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Spremljeni />
        </Suspense>
      </main>
      <Footer2 m={m} />
    </div>
  );
}

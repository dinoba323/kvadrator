import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header2 } from "@/components/home2/Header2";
import { Footer2, Novogradnja } from "@/components/home2/Sections";
import { isMarket } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Novogradnja",
  description: "Stanovi u izgradnji, s rokom useljenja.",
};

export default async function NovogradnjaPage({ params }: PageProps<"/[m]/novogradnja">) {
  const { m } = await params;
  if (!isMarket(m)) notFound();
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <Novogradnja m={m} />
      <Footer2 m={m} />
    </div>
  );
}

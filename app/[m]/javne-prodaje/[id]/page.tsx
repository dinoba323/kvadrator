import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Header2 } from "@/components/home2/Header2";
import { Footer2 } from "@/components/home2/Sections";
import { isMarket, tr, ZEMLJE } from "@/lib/i18n";
import { idOglasa, istekao, oglasiIzvora, VRSTE_IZVORA, type OglasIzvora } from "@/lib/javneProdaje";
import { ucitajJavneIzvore } from "@/lib/konektori/arhiva";

/** Oglas javnog izvora po id-u: stvarni oglasi konektora (arhiva) i primjeri ostalih izvora. */
async function nadji(id: string): Promise<OglasIzvora | undefined> {
  const uzivo = await ucitajJavneIzvore();
  return ZEMLJE.flatMap((z) => oglasiIzvora(z, uzivo)).find((o) => idOglasa(o) === id);
}

export async function generateMetadata({ params }: PageProps<"/[m]/javne-prodaje/[id]">): Promise<Metadata> {
  const { id, m } = await params;
  if (!isMarket(m)) return {};
  const o = await nadji(id);
  if (!o) return { title: tr(m, "Javne prodaje i aukcije") };
  return { title: `${tr(m, o.naslov)} – ${tr(m, o.tip)}`, description: `${tr(m, o.naslov)}, ${o.mjesto}. ${tr(m, o.izvor)}.` };
}

export default function OglasIzvoraPage({ params }: PageProps<"/[m]/javne-prodaje/[id]">) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <OglasIzvoraStranica params={params} />
    </Suspense>
  );
}

/**
 * Stranica jednog oglasa javne prodaje (sud, porezna uprava…): podaci izvučeni iz oglasa institucije i tek ovdje
 * link na originalni oglas (PDF). Stil kao stranice kategorija: naslov u zlatnom okviru, kartice s tankim okvirom.
 */
async function OglasIzvoraStranica({ params }: Pick<PageProps<"/[m]/javne-prodaje/[id]">, "params">) {
  const { id, m } = await params;
  if (!isMarket(m)) notFound();
  const o = await nadji(id);
  if (!o) notFound();
  const t = (s: string) => tr(m, s);
  const isteklo = istekao(o);
  const podaci: [string, string | undefined][] = [
    ["Vrsta prodaje", t(o.tip)],
    ["Mjesto", o.mjesto],
    ["Površina", o.povrsina],
    ["Prodaje", o.ured ? t(o.ured) : t(o.izvor)],
    ["Vrsta izvora", t(VRSTE_IZVORA.find((v) => v.id === o.vrsta)?.naziv ?? "")],
    ["Objavljeno", o.objavljeno],
    [isteklo ? "Isteklo" : "Datum prodaje / rok", o.istice],
  ];

  return (
    <div className="bg-white text-navy">
      <Header2 />
      <main className="pb-12 md:pb-16">
        <div className="max-w-[1400px] px-4 pb-4 pt-4 md:px-8 md:pb-6 md:pt-6">
          <Link href="/javne-prodaje" className="mb-3 inline-block text-[14px] text-blue no-underline hover:underline">
            ← {t("Javne prodaje i aukcije")}
          </Link>
          <div className="border border-[#c9a659] bg-[#fdf9ef] px-4 py-3 shadow-[0_2px_12px_rgba(201,166,89,0.18)] md:px-6 md:py-4">
            <p className="m-0 text-[12px] font-bold uppercase tracking-[0.12em] text-blue">{t(o.izvor)}</p>
            <h1 className="m-0 mt-1 text-[24px] font-normal leading-[1.15] text-[#333333] md:text-[32px]">
              {t(o.naslov)}
              {o.povrsina && <span className="text-muted">, {o.povrsina}</span>}
            </h1>
            <p className="m-0 mt-1 text-[14px] text-muted md:text-[15px]">{o.mjesto}</p>
          </div>
        </div>

        <div className="max-w-[1400px] px-4 md:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
            <section className="flex min-w-0 flex-1 flex-col gap-5 border border-sky bg-white p-5 md:p-7">
              {o.opis && (
                <div>
                  <h2 className="h-display m-0 text-[20px] leading-tight md:text-[22px]">{t("Opis")}</h2>
                  <p className="m-0 mt-2 text-[16px] leading-relaxed text-[#333333]">{o.opis}</p>
                </div>
              )}
              <dl className="m-0 grid gap-px border border-sky bg-sky sm:grid-cols-2">
                {podaci
                  .filter(([, v]) => v)
                  .map(([n, v]) => (
                    <div key={n} className="bg-white px-4 py-3">
                      <dt className="text-[12px] uppercase tracking-wide text-muted">{t(n)}</dt>
                      <dd className="m-0 mt-1 text-[16px] text-[#333333]">{v}</dd>
                    </div>
                  ))}
              </dl>
            </section>

            <aside className="flex w-full flex-none flex-col gap-4 border border-sky bg-white p-5 lg:sticky lg:top-4 lg:w-[360px]">
              <span className={`self-start border px-2 py-0.5 text-[12px] font-bold uppercase tracking-wide ${isteklo ? "border-[#8e2a1f]/40 text-[#8e2a1f]" : "border-navy/25 text-navy"}`}>
                {t(isteklo ? "Istekao" : o.tip)}
              </span>
              <div>
                <p className="m-0 text-[13px] text-muted">{t(o.cijena ? "Početna cijena" : "Cijena")}</p>
                <p className="h-display m-0 mt-1 text-[28px] text-navy">{o.cijena || t("Po ponudi")}</p>
              </div>
              <p className="m-0 text-[14px] text-[#333333]">
                {t(isteklo ? "Isteklo" : "Ističe")}: <span className="font-bold">{o.istice}</span>
              </p>
              {o.link && (
                <a href={o.link} target="_blank" rel="noopener noreferrer" className="btn-primary h-[52px] px-6 text-base">
                  {t("Originalni oglas (PDF)")}
                </a>
              )}
              <p className="m-0 text-[12px] leading-snug text-muted">
                {t("Podaci su preuzeti iz oglasa institucije. Mjerodavan je originalni oglas objavljen kod izvora.")}
              </p>
            </aside>
          </div>
        </div>
      </main>
      <Footer2 m={m} />
    </div>
  );
}

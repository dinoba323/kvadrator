import type { Metadata } from "next";
import { Montserrat, Questrial } from "next/font/google";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { MobileNav } from "@/components/home2/MobileNav";
import { isMarket, jezik, JEZIK_INFO, ZEMLJE } from "@/lib/i18n";
import { SKRIPTA_TEME } from "@/lib/temaSkripta";
import "../globals.css";

const questrial = Questrial({
  variable: "--font-questrial",
  weight: "400",
  subsets: ["latin", "latin-ext"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  weight: ["600", "700"],
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: {
    default: "Kvadrator – oglasnik nekretnina",
    template: "%s | Kvadrator",
  },
  description:
    "Stanovi, kuće, zemljišta i poslovni prostori za prodaju i najam u BiH, Hrvatskoj, Crnoj Gori i Srbiji.",
};

export function generateStaticParams() {
  // unaprijed samo zemlje na svom jeziku; ostale kombinacije zemlje i jezika ("hr-en") se prave na zahtjev
  return ZEMLJE.map((m) => ({ m }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[m]">) {
  const { m } = await params;
  if (!isMarket(m)) notFound();
  return (
    <html lang={JEZIK_INFO[jezik(m)].html} className={`${questrial.variable} ${montserrat.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* tamna tema iz prošle posjete, prije prvog crtanja (data-tema na <html>, zato suppressHydrationWarning) */}
        <script dangerouslySetInnerHTML={{ __html: SKRIPTA_TEME }} />
      </head>
      <body>
        {/* na računaru je sadržaj svake stranice najviše 1380px širok, centriran */}
        <div className="mx-auto w-full max-w-[1380px]">{children}</div>
        {/* donja traka na mobitelu, na svim stranicama */}
        {/* usePathname: na stranicama s parametrima iz URL-a (npr. arhiva oglasa) mora biti u Suspense */}
        <Suspense fallback={null}>
          <MobileNav m={m} />
        </Suspense>
      </body>
    </html>
  );
}

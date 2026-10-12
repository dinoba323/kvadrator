import type { Metadata } from "next";
import { Montserrat, Questrial } from "next/font/google";
import "./globals.css";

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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bs" className={`${questrial.variable} ${montserrat.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}

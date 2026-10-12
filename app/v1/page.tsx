import type { Metadata } from "next";
import Link from "next/link";
import { CategoryIcon } from "@/components/brand/CategoryIcon";
import { BLUE, CornerMark, Diamond, HeartIcon, MARK_F, MARK_L, MARK_R, Mark, NAVY, WHITE } from "@/components/brand/icons";
import { Logo } from "@/components/brand/Logo";
import { CtaBanner } from "@/components/home/CtaBanner";
import { Steps } from "@/components/home/Steps";
import { SimpleHeader } from "@/components/layout/SimpleHeader";
import { Photo } from "@/components/Photo";
import { V1Search } from "@/components/v1/V1Search";
import { DEMO_OGLAS_ID, DEMO_OGLAS_NAJAM_ID, V1_FEATURED } from "@/lib/listings";
import { OGLAS_PO_KATEGORIJI } from "@/lib/oglasPoKategoriji";

export const metadata: Metadata = {
  title: "Početna – prva verzija",
};

const OGLAS = `/oglas/${DEMO_OGLAS_ID}`;
const OGLAS_NAJAM = `/oglas/${DEMO_OGLAS_NAJAM_ID}`;

const TILES = [
  { id: "stanovi", label: "Stanovi", sub: "Prodaja i najam", href: OGLAS_PO_KATEGORIJI.stanovi },
  { id: "kuce", label: "Kuće", sub: "Prodaja i najam", href: OGLAS_PO_KATEGORIJI.kuce },
  { id: "novogradnja", label: "Novogradnja", sub: "Stanovi u izgradnji", href: "#" },
  { id: "poslovni", label: "Poslovni prostori", sub: "Uredi i lokali", href: OGLAS_PO_KATEGORIJI.poslovni },
  { id: "zemljista", label: "Zemljišta", sub: "Parcele i placevi", href: OGLAS_PO_KATEGORIJI.zemljista },
  { id: "garaze", label: "Garaže", sub: "Garaže i parkinzi", href: OGLAS_PO_KATEGORIJI.garaze },
] as const;

function FeatureIcon({ kind }: { kind: "data" | "photos" | "contact" }) {
  if (kind === "data") return <CategoryIcon id="turisticki" width={40} height={44} />;
  if (kind === "contact") return <Mark width={40} height={44} />;
  return (
    <svg viewBox="-72 -8 144 158" width="40" height="44" aria-hidden="true">
      <polygon fill={BLUE} points={MARK_L} />
      <polygon fill={BLUE} points={MARK_R} />
      <polygon fill={NAVY} points={MARK_F} />
      <polygon fill={WHITE} points="-50.0,41.5 -50.0,67.5 -24.0,52.5 -24.0,26.5" />
      <polygon fill={WHITE} points="24.0,26.5 24.0,52.5 50.0,67.5 50.0,41.5" />
    </svg>
  );
}

const FEATURES = [
  { kind: "data", bg: "bg-ice", title: "Podaci na prvom mjestu", text: "Kat, grijanje, energetski razred, pričuva i pravni status – sve je u oglasu, ne tek na telefonu." },
  { kind: "photos", bg: "bg-sand", title: "Fotografije koje govore", text: "Galerija, tlocrt i video uz svaki oglas, da stan upoznate prije razgledanja." },
  { kind: "contact", bg: "bg-ice", title: "Direktan kontakt", text: "Upit ide odmah privatnom oglašivaču ili agenciji, a status oglasa uvijek je ažuran." },
] as const;

export default function V1Home() {
  return (
    <div className="bg-white text-navy">
      <SimpleHeader
        ctaHref="#koraci"
        nav={[
          { href: OGLAS, label: "Prodaja" },
          { href: OGLAS_NAJAM, label: "Najam" },
          { href: "#kategorije", label: "Novogradnja" },
          { href: "#pretraga", label: "Tražim stan" },
        ]}
      />

      <section className="relative overflow-hidden bg-navy">
        <Photo k="hero" alt="Dnevni boravak sa izlazom na balkon" className="absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: "linear-gradient(90deg,rgba(0,51,102,0.84) 0%,rgba(0,51,102,0.5) 50%,rgba(0,51,102,0.1) 100%)" }}
        />
        <div className="relative mx-auto max-w-[1200px] px-6 pb-[104px] pt-24">
          <p className="m-0 mb-4 text-sm uppercase tracking-[0.14em] text-sky">Oglasnik nekretnina</p>
          <h1 className="h-display m-0 mb-3 max-w-[640px] text-[40px] leading-[1.08] text-white sm:text-[56px]">
            Pronađite svoj <span className="text-blue">kvadrat</span>.
          </h1>
          <p className="m-0 mb-8 max-w-[520px] text-lg leading-normal text-white">
            Stanovi za prodaju i najam, od privatnih oglašivača i agencija – s podacima koje tražite prije prvog poziva.
          </p>
          <V1Search />
        </div>
      </section>

      <section id="izdvojeno" className="bg-sand px-6 py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div>
              <h2 className="h-display m-0 mb-1.5 text-4xl leading-[1.15]">Izdvojeni oglasi</h2>
              <p className="m-0 text-lg text-muted">Stanovi koje su oglašivači istaknuli ovog tjedna.</p>
            </div>
            <Link href={OGLAS} className="font-bold">Svi oglasi ›</Link>
          </div>
          <div className="flex flex-wrap gap-6">
            {V1_FEATURED.map((l) => (
              <Link
                key={l.title}
                href={l.href}
                className="card flex flex-[1_1_260px] flex-col overflow-hidden rounded-[20px] bg-white text-navy no-underline shadow-[0_8px_24px_rgba(0,51,102,0.10)]"
              >
                <div className={`relative flex h-[220px] items-center justify-center ${l.bg === "sky" ? "bg-sky" : "bg-ice"}`}>
                  <Photo k={l.photo} alt={l.photoAlt} />
                  <span className="absolute left-3 top-3 rounded-[10px] bg-navy px-3 py-[5px] text-[13px] font-bold text-white">{l.badge}</span>
                  <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white">
                    <HeartIcon label="Spremi oglas" />
                  </span>
                </div>
                <div className="flex flex-col gap-1.5 px-4 pb-5 pt-4">
                  <span className="h-display text-[26px]">{l.price}</span>
                  <span className="text-base font-bold">{l.title}</span>
                  <span className="flex items-center gap-2 text-sm text-muted">
                    <Diamond width={14} height={10} />
                    {l.loc}
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-x-3.5 gap-y-1 border-t border-line pt-3 text-sm font-bold text-ink">
                    {l.facts.map((f) => (
                      <span key={f}>{f}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <p className="m-0 mt-6 text-sm text-muted">Primjeri oglasa i fotografije su ilustrativni.</p>
        </div>
      </section>

      <section id="kategorije" className="relative overflow-hidden border-t border-line bg-white">
        <CornerMark width={260} height={293} style={{ right: -70, top: -60 }} colors={["#eaf4fb", "#eaf4fb", "#f6f1e9"]} />
        <div className="relative mx-auto max-w-[1200px] px-6 pb-[72px] pt-14">
          <h2 className="h-display m-0 mb-2 text-[28px] leading-[1.15]">Pretražite po vrsti nekretnine</h2>
          <p className="m-0 mb-6 text-base text-muted">Odaberite kategoriju i suzite pretragu na ono što tražite.</p>
          <div className="flex flex-wrap gap-4">
            {TILES.map((t) => (
              <Link
                key={t.id}
                href={t.href}
                {...(t.href.startsWith("/oglas/") ? { target: "_blank", rel: "noopener" } : {})}
                className="tile flex flex-[1_1_140px] flex-col items-center gap-1 rounded-[20px] bg-ice px-2.5 py-4 text-navy no-underline"
              >
                <div className="flex h-20 items-center justify-center">
                  <CategoryIcon id={t.id} width={56} />
                </div>
                <span className="h-display text-base">{t.label}</span>
                <span className="text-sm text-muted">{t.sub}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Steps
        wide={false}
        photo="hero"
        photoAlt="Svijetao dnevni boravak s izlazom na balkon"
        intro="Isti obrazac za prodaju i najam; polja koja se ne odnose na vaš oglas se ne prikazuju."
        steps={[
          { title: "Osnovni podaci", text: "Vrsta oglasa, tip stana, cijena, površina, broj soba i lokacija." },
          { title: "Detalji i fotografije", text: "Kat, stanje, grijanje, energetski razred, balkon i parking – uz fotografije, tlocrt ili video." },
          { title: "Objava i upiti", text: "Upite primate preko platforme, a status oglasa mijenjate u rezerviran ili prodan." },
        ]}
      />

      <section className="mx-auto max-w-[1200px] px-6 pb-[72px] pt-6">
        <h2 className="h-display m-0 mb-10 max-w-[640px] text-4xl leading-[1.15]">Oglasnik koji vam kaže sve prije prvog poziva</h2>
        <div className="flex flex-wrap gap-6">
          {FEATURES.map((f) => (
            <div key={f.title} className={`flex flex-[1_1_300px] flex-col gap-3.5 rounded-[20px] p-7 ${f.bg}`}>
              <div className="flex h-[72px] w-[72px] items-center justify-center rounded-[18px] bg-white">
                <FeatureIcon kind={f.kind} />
              </div>
              <h3 className="h-display m-0 text-[22px]">{f.title}</h3>
              <p className="m-0 text-ink">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner
        wide={false}
        title="Imate stan za prodaju ili najam?"
        text="Objavite oglas besplatno i dođite do kupaca i podstanara koji traže baš takav kvadrat."
        photo="trpez"
        photoAlt="Dnevni boravak s trpezarijom"
      />

      <footer className="border-t border-sky bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap gap-x-16 gap-y-8 px-6 pb-8 pt-14">
          <div className="flex flex-[2_1_280px] flex-col gap-3">
            <Logo height={40} />
            <p className="m-0 max-w-[320px] text-muted">Oglasnik nekretnina: stanovi za prodaju, najam i potražnju.</p>
          </div>
          <div className="flex flex-[1_1_160px] flex-col gap-1">
            <span className="mb-2 font-bold">Oglasnik</span>
            <Link href={OGLAS} className="py-1.5 no-underline">Prodaja stanova</Link>
            <Link href={OGLAS_NAJAM} className="py-1.5 no-underline">Najam stanova</Link>
            <a href="#kategorije" className="py-1.5 no-underline">Novogradnja</a>
            <a href="#pretraga" className="py-1.5 no-underline">Tražim stan</a>
          </div>
          <div className="flex flex-[1_1_160px] flex-col gap-1">
            <span className="mb-2 font-bold">Pomoć</span>
            <a href="#koraci" className="py-1.5 no-underline">Kako objaviti oglas</a>
            <a href="#" className="py-1.5 no-underline">Pravila oglašavanja</a>
            <a href="#" className="py-1.5 no-underline">Kontakt</a>
          </div>
        </div>
        <div className="mx-auto max-w-[1200px] px-6 pb-10 text-sm text-muted">© 2026 Kvadrator. Sva prava zadržana.</div>
      </footer>
    </div>
  );
}

import Link from "next/link";
import { CategoryIcon } from "@/components/brand/CategoryIcon";
import { BLUE, ChevronIcon, Diamond, MARK_F, MARK_L, NAVY, NumberDiamond } from "@/components/brand/icons";
import { Logo } from "@/components/brand/Logo";
import { SimpleHeader } from "@/components/layout/SimpleHeader";
import { Photo } from "@/components/Photo";
import type { AttrGroup, Oglas } from "@/lib/oglasi";
import { InquiryForm } from "./InquiryForm";
import { MapCard } from "./MapCard";

const CARD = "rounded-[20px] bg-white shadow-[0_8px_24px_rgba(0,51,102,0.08)]";

function Proposal() {
  return (
    <span className="ml-2 rounded-full bg-ice px-1.5 py-px text-[11px] font-bold uppercase tracking-[0.04em] text-navy">prijedlog</span>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="h-display m-0 flex items-center gap-3 text-[28px] leading-[1.2]">
      <Diamond width={18} height={13} />
      {children}
    </h2>
  );
}

function KeyFactIcon({ icon }: { icon: Oglas["keyFacts"][number]["icon"] }) {
  switch (icon) {
    case "area":
      return (
        <svg viewBox="-72 30 144 80" width="32" height="18" aria-hidden="true" style={{ flex: "none" }}>
          <polygon fill={NAVY} points="57.2,70.0 0.0,103.0 -57.2,70.0 0.0,37.0" />
        </svg>
      );
    case "rooms":
      return <CategoryIcon id="stanovi" width={28} height={31} style={{ flex: "none" }} />;
    case "floor":
      return <CategoryIcon id="turisticki" width={28} height={31} style={{ flex: "none" }} />;
    case "year":
      return (
        <svg viewBox="-72 -8 144 158" width="28" height="31" aria-hidden="true" style={{ flex: "none" }}>
          <polygon fill={BLUE} points={MARK_L} />
          <polygon fill={BLUE} points="5.8,38.0 5.8,66.0 63.1,99.1 63.1,71.1" />
          <polygon fill={BLUE} points="5.8,10.0 5.8,32.0 35.9,49.4 35.9,27.4" />
          <polygon fill={NAVY} points={MARK_F} />
        </svg>
      );
  }
}

function Accordion({ group }: { group: AttrGroup }) {
  return (
    <details className={`acc mb-5 block break-inside-avoid px-6 ${CARD}`} open={group.open}>
      <summary className="h-display flex min-h-16 cursor-pointer items-center gap-2.5 text-lg">
        <Diamond />
        {group.title}
        {group.proposal && <Proposal />}
        <span className="ml-auto font-sans text-sm font-normal text-muted">{group.rows.length}</span>
        <ChevronIcon />
      </summary>
      <dl className="m-0">
        {group.rows.map((r, i) => (
          <div
            key={`${r.dt}-${i}`}
            className={`flex justify-between gap-4 py-2.5 ${i < group.rows.length - 1 ? "border-b border-line-soft" : ""}`}
          >
            <dt className="text-muted">
              {r.dt}
              {r.proposal && <Proposal />}
            </dt>
            <dd className="m-0 text-right font-bold">{r.dd}</dd>
          </div>
        ))}
      </dl>
      <div className="h-3" />
    </details>
  );
}

export function OglasView({ oglas }: { oglas: Oglas }) {
  const { vrstaLabel } = oglas;
  const [main, ...rest] = oglas.photos;
  const thumbs = rest.slice(0, 4);

  return (
    <div className="bg-sand text-navy">
      <SimpleHeader
        ctaHref="/#koraci"
        nav={[
          { href: "/", label: "Prodaja" },
          { href: "/", label: "Najam" },
          { href: "/", label: "Novogradnja" },
          { href: "/", label: "Tražim nekretninu" },
        ]}
      />

      <nav aria-label="Putanja" className="mx-auto flex max-w-[1200px] flex-wrap gap-x-2 gap-y-1 px-6 pb-1 pt-5 text-sm text-muted">
        <Link href="/">Početna</Link>
        <span aria-hidden="true">›</span>
        <Link href="/">Nekretnine</Link>
        <span aria-hidden="true">›</span>
        <Link href="/oglasi">{oglas.catLabel}</Link>
        <span aria-hidden="true">›</span>
        <Link href="/">{vrstaLabel}</Link>
        <span aria-hidden="true">›</span>
        <span>{oglas.crumbCity}</span>
      </nav>

      <main className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-10 px-6 pb-[72px] pt-4">
        <div className="flex min-w-0 flex-[999_1_600px] flex-col gap-10">
          <section aria-label="Naslov oglasa" className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-navy px-3.5 py-[5px] text-[13px] font-bold text-white">{vrstaLabel}</span>
              {oglas.badges.map((b) => (
                <span key={b} className="rounded-full bg-sky px-3.5 py-[5px] text-[13px] font-bold">{b}</span>
              ))}
            </div>
            <h1 className="h-display m-0 text-[32px] leading-[1.1] sm:text-[44px]">{oglas.title}</h1>
            <p className="m-0 flex items-center gap-2.5 text-[17px] text-muted">
              <Diamond width={18} height={13} fill={NAVY} />
              {oglas.location}
            </p>
          </section>

          <section aria-label="Fotografije" className="flex flex-col gap-3">
            <div className="relative flex h-[320px] items-center justify-center overflow-hidden rounded-3xl bg-sky sm:h-[480px]">
              <Photo k={main.k} alt={main.alt} />
              <span className="absolute bottom-4 left-4 rounded-full bg-white px-3.5 py-[7px] text-sm font-bold">1 / {oglas.photoCount}</span>
              <div className="absolute bottom-4 right-4 flex gap-2">
                <span className="rounded-full bg-white px-3.5 py-[7px] text-sm font-bold">Tlocrt</span>
                <span className="rounded-full bg-white px-3.5 py-[7px] text-sm font-bold">Video</span>
                <span className="rounded-full bg-white px-3.5 py-[7px] text-sm font-bold">360°</span>
              </div>
            </div>
            {thumbs.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {thumbs.map((p) => (
                <div key={p.alt} className="h-[88px] flex-[1_1_100px] overflow-hidden rounded-[14px] bg-ice">
                  <Photo k={p.k} alt={p.alt} />
                </div>
              ))}
              <div className="flex h-[88px] flex-[1_1_100px] items-center justify-center rounded-[14px] bg-navy text-lg font-bold text-white">
                +{oglas.photoCount - thumbs.length - 1}
              </div>
            </div>
            )}
          </section>

          <section aria-label="Ključni podaci" className="flex flex-wrap gap-4">
            {oglas.keyFacts.map((f) => (
              <div key={f.value} className="flex flex-[1_1_200px] items-center gap-3.5 rounded-[18px] bg-ice px-5 py-4">
                <KeyFactIcon icon={f.icon} />
                <div>
                  <div className="h-display text-xl leading-[1.2]">{f.value}</div>
                  <div className="text-sm text-muted">{f.sub}</div>
                </div>
              </div>
            ))}
          </section>

          <section aria-label="Opis" className={`flex flex-col gap-3 px-8 py-7 ${CARD}`}>
            <SectionTitle>Opis</SectionTitle>
            {oglas.description.map((p) => (
              <p key={p} className="m-0 text-[17px] text-ink">{p}</p>
            ))}
          </section>

          <section aria-label="Podaci o oglasu" className="flex flex-col gap-5">
            <SectionTitle>Podaci o oglasu</SectionTitle>
            <p className="m-0 -mt-2 text-muted">
              {oglas.attrCount} atributa u {oglas.groups.length} grupa, prema katalogu atributa za kategoriju {oglas.catLabel}.
            </p>
            <div className="gap-x-5" style={{ columns: "2 320px" }}>
              {oglas.groups.map((g) => (
                <Accordion key={g.title} group={g} />
              ))}
            </div>
          </section>
        </div>

        <div className="flex flex-[1_1_340px] flex-col gap-6 self-start">
          <aside aria-label="Cijena i kontakt" className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_18px_44px_rgba(0,51,102,0.16)]">
            <div className="flex flex-col gap-1.5 border-b border-line-soft bg-ice p-6">
              <span className="text-sm text-muted">{vrstaLabel}</span>
              <span className="h-display text-[40px] leading-[1.1]">{oglas.price.main}</span>
              <span className="text-base text-muted">{oglas.price.sub}</span>
              {oglas.price.old && (
                <span className="flex items-center gap-2.5 text-[15px] text-muted">
                  <span className="line-through">{oglas.price.old}</span>
                  <span className="rounded-full bg-navy px-2.5 py-0.5 text-[13px] font-bold text-white">{oglas.price.discount}</span>
                </span>
              )}
            </div>
            <div className="flex flex-col gap-4 border-b border-line-soft p-6">
              <div className="flex items-center gap-3.5">
                <NumberDiamond
                  label={oglas.advertiser.private ? "Privatna osoba" : "Agencija"}
                  text={oglas.advertiser.private ? "V" : "A"}
                  width={48}
                  height={36}
                />
                <div>
                  <div className="font-bold">{oglas.advertiser.name}</div>
                  <div className="text-sm text-muted">{oglas.advertiser.role}</div>
                </div>
              </div>
              <a href={`tel:${oglas.advertiser.phone.replace(/\s/g, "")}`} className="btn btn-primary flex min-h-[52px]">
                Pozovi {oglas.advertiser.phone}
              </a>
              <a
                href="#"
                className="btn h-display flex min-h-[52px] items-center justify-center rounded-[10px] border-2 border-navy bg-white text-navy no-underline"
              >
                Spremi oglas
              </a>
            </div>
            <InquiryForm defaultMessage={oglas.inquiry} />
            <div className="flex flex-col gap-0.5 px-6 pb-5 pt-4 text-sm text-muted">
              <span>Šifra oglasa: {oglas.code}</span>
              <span>Objavljeno: {oglas.published}</span>
              <span>Ažurirano: {oglas.updated}</span>
              <a href="#" className="mt-2">Prijavi oglas</a>
            </div>
          </aside>

          <MapCard
            area={oglas.mapArea}
            pin={oglas.price.pin}
            nearby={oglas.nearby}
            labels={oglas.mapLabels}
            directions={oglas.directions}
          />
        </div>
      </main>

      <footer className="border-t border-line-soft bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-8">
          <Logo height={36} />
          <span className="text-sm text-muted">© 2026 Kvadrator. Sva prava zadržana.</span>
        </div>
      </footer>
    </div>
  );
}

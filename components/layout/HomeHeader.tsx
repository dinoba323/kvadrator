import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ChatIcon, Diamond, HeartIcon, NAVY } from "@/components/brand/icons";

const REGIONS = ["Sve regije", "Bosna i Hercegovina", "Hrvatska", "Crna Gora", "Srbija"];

const NAV = [
  { href: "#ponuda", label: "Prodaja" },
  { href: "#ponuda", label: "Najam" },
  { href: "#projekti", label: "Novogradnja" },
  { href: "#projekti", label: "Aukcije" },
  { href: "#tv", label: "Kvadrator TV" },
];

function IconBadge({ href, label, count, children }: { href: string; label: string; count: number; children: React.ReactNode }) {
  return (
    <a href={href} aria-label={label} className="relative flex h-[42px] w-[42px] items-center justify-center rounded-full bg-ice">
      {children}
      <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-navy text-[11px] font-bold text-white">
        {count}
      </span>
    </a>
  );
}

export function HomeHeader() {
  return (
    <header className="border-b border-sky bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-6 gap-y-2 px-6 py-3">
        <Link href="/" aria-label="Kvadrator – početna" className="flex no-underline">
          <Logo height={42} />
        </Link>
        <label className="flex h-[42px] items-center gap-2 rounded-full bg-ice pl-3.5 pr-1.5 text-sm font-bold">
          <span className="sr-only">Regija</span>
          <Diamond width={14} height={10} fill={NAVY} />
          <select aria-label="Regija" className="h-10 border-0 bg-transparent pr-1.5 [field-sizing:content] text-sm font-bold text-navy outline-none">
            {REGIONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
        <nav aria-label="Glavna navigacija" className="flex grow flex-wrap gap-x-6 text-[15px]">
          {NAV.map((n) => (
            <a key={n.label} href={n.href} className="py-3 no-underline">
              {n.label}
            </a>
          ))}
        </nav>
        <IconBadge href="#" label="Poruke, 1 nova" count={1}>
          <ChatIcon />
        </IconBadge>
        <IconBadge href="#" label="Spremljene nekretnine, 3" count={3}>
          <HeartIcon />
        </IconBadge>
        <a href="#koraci" className="btn-primary min-h-11 px-[22px]">
          Objavi oglas
        </a>
        <a href="#" className="inline-flex min-h-11 items-center px-1.5 font-bold no-underline">
          Prijava
        </a>
      </div>
    </header>
  );
}

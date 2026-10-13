import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ChatIcon, HeartIcon } from "@/components/brand/icons";

const NAV = [
  { href: "#pretraga", label: "Prodaja" },
  { href: "#pretraga", label: "Najam" },
  { href: "#novogradnja", label: "Novogradnja" },
  { href: "#montazne", label: "Montažne kuće" },
  { href: "#aukcije", label: "Aukcije" },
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

/** Zaglavlje nove početne: puni meni na računaru, a na mobitelu logo, objava i izbornik. */
export function Header2() {
  return (
    <header className="sticky top-0 z-20 border-b border-sky bg-white md:static">
      <div className="mx-auto flex max-w-[1240px] items-center gap-2.5 px-4 py-2.5 md:gap-8 md:px-6 md:py-3.5">
        <Link href="/" aria-label="Kvadrator – početna" className="mr-auto flex no-underline md:mr-0">
          <span className="md:hidden">
            <Logo height={30} />
          </span>
          <span className="hidden md:block">
            <Logo height={42} />
          </span>
        </Link>
        <nav aria-label="Glavna navigacija" className="hidden grow flex-wrap gap-x-6 text-[15px] md:flex">
          {NAV.map((n) => (
            <a key={n.label} href={n.href} className="py-3 no-underline hover:underline">
              {n.label}
            </a>
          ))}
        </nav>
        <span className="hidden items-center gap-2.5 md:flex">
          <IconBadge href="#" label="Poruke, 1 nova" count={1}>
            <ChatIcon />
          </IconBadge>
          <IconBadge href="#" label="Spremljene nekretnine, 3" count={3}>
            <HeartIcon />
          </IconBadge>
          <a href="#" className="inline-flex min-h-11 items-center px-1.5 font-bold no-underline hover:underline">
            Prijava
          </a>
        </span>
        <a href="#" className="btn-primary min-h-11 rounded-xl px-3.5 text-sm md:px-[22px] md:text-[15px]">
          Objavi oglas
        </a>
        <details className="relative md:hidden">
          <summary aria-label="Izbornik" className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl bg-ice [&::-webkit-details-marker]:hidden">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="#003366" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </summary>
          <nav aria-label="Glavna navigacija" className="absolute right-0 top-[52px] flex w-56 flex-col rounded-2xl bg-white p-2 shadow-[0_18px_44px_rgba(0,51,102,0.2)]">
            {[...NAV, { href: "#", label: "Prijava" }].map((n) => (
              <a key={n.label} href={n.href} className="rounded-xl px-3 py-2.5 no-underline hover:bg-ice">
                {n.label}
              </a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}

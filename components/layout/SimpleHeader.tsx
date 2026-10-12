import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

export type NavLink = { href: string; label: string };

/** Header prve verzije početne i stranice oglasa (max. širina 1200 px). */
export function SimpleHeader({ nav, ctaHref }: { nav: NavLink[]; ctaHref: string }) {
  return (
    <header className="border-b border-sky bg-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-10 gap-y-2 px-6 py-3.5">
        <Link href="/" aria-label="Kvadrator – početna" className="flex no-underline">
          <Logo height={44} />
        </Link>
        <nav aria-label="Glavna navigacija" className="flex grow flex-wrap gap-x-7 text-[15px]">
          {nav.map((n) => (
            <Link key={n.label} href={n.href} className="py-3 no-underline">
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href={ctaHref} className="btn-primary min-h-11 px-[22px]">
          Objavi oglas
        </Link>
      </div>
    </header>
  );
}

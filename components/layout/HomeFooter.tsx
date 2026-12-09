import { Logo } from "@/components/brand/Logo";

const CATEGORIES = ["Stanovi", "Kuće", "Zemljišta", "Luksuzne nekretnine", "Poslovni prostori"];

export function HomeFooter() {
  return (
    <footer className="border-t border-line-soft bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-wrap gap-x-14 gap-y-8 px-6 pb-7 pt-14">
        <div className="flex flex-[2_1_280px] flex-col gap-3.5">
          <Logo height={40} />
          <p className="m-0 max-w-[340px] text-muted">
            Oglasnik nekretnina za Jugoistočnu Evropu: stanovi, kuće, zemljišta, poslovni prostori i turistički smještaj.
          </p>
        </div>
        <div className="flex flex-[1_1_150px] flex-col gap-1">
          <span className="mb-2 font-bold">Kategorije</span>
          {CATEGORIES.map((c) => (
            <a key={c} href="#kategorije" className="py-[5px] no-underline">
              {c}
            </a>
          ))}
        </div>
        <div className="flex flex-[1_1_150px] flex-col gap-1">
          <span className="mb-2 font-bold">Pomoć</span>
          <a href="#koraci" className="py-[5px] no-underline">Kako objaviti oglas</a>
          <a href="#" className="py-[5px] no-underline">Pravila oglašavanja</a>
          <a href="#" className="py-[5px] no-underline">Kontakt</a>
        </div>
        <div className="flex flex-[1_1_200px] flex-col gap-1">
          <span className="mb-2 font-bold">Korisnička podrška</span>
          <span className="text-muted">Ponedjeljak – subota, 08:00 – 20:00</span>
          <a href="mailto:info@kvadrator.com" className="py-[5px]">info@kvadrator.com</a>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1280px] flex-wrap gap-x-7 gap-y-2 px-6 pb-9 text-sm text-muted">
        <span>© 2026 Kvadrator. Sva prava zadržana.</span>
        <a href="#">Uvjeti korištenja</a>
        <a href="#">Privatnost podataka</a>
        <a href="#">Kolačići</a>
      </div>
    </footer>
  );
}

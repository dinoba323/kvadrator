import { Diamond } from "@/components/brand/icons";

const REGIONS = [
  { name: "Bosna i Hercegovina", bg: "bg-ice", cities: ["Sarajevo", "Banja Luka", "Mostar", "Tuzla", "Zenica", "Bijeljina"] },
  { name: "Hrvatska", bg: "bg-sand", cities: ["Zagreb", "Split", "Rijeka", "Dubrovnik", "Istra", "Zadar"] },
  { name: "Crna Gora", bg: "bg-ice", cities: ["Budva", "Tivat", "Kotor", "Podgorica", "Herceg Novi"] },
  { name: "Srbija", bg: "bg-sand", cities: ["Beograd", "Novi Sad", "Niš", "Zlatibor", "Kopaonik"] },
];

export function Regions() {
  return (
    <section id="regije" className="mx-auto max-w-[1280px] px-6 pb-[72px] pt-10">
      <div className="mb-7">
        <h2 className="h-display m-0 mb-1.5 text-[34px] leading-[1.15]">Pretraga po regijama</h2>
        <p className="m-0 text-[17px] text-muted">Isti oglasnik za cijelu regiju – odaberite državu i grad.</p>
      </div>
      <div className="flex flex-wrap gap-5">
        {REGIONS.map((r) => (
          <div key={r.name} className={`flex flex-[1_1_260px] flex-col gap-3.5 rounded-[20px] p-[26px] ${r.bg}`}>
            <h3 className="h-display m-0 flex items-center gap-2.5 text-xl">
              <Diamond width={18} height={13} />
              {r.name}
            </h3>
            <div className="flex flex-wrap gap-2">
              {r.cities.map((c) => (
                <a key={c} href="#" className="rounded-full bg-white px-3.5 py-[7px] text-sm font-bold no-underline">
                  {c}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

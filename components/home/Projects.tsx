import { CornerMark } from "@/components/brand/icons";
import { Photo } from "@/components/Photo";
import type { PhotoKey } from "@/lib/photos";

type Project = { tag: string; title: string; text: string; photo?: PhotoKey };

const PROJECTS: Project[] = [
  { tag: "Novogradnja", title: "Stanovi u izgradnji", text: "Investitori, faze gradnje i planirani rokovi useljenja.", photo: "vrata" },
  { tag: "Montažne kuće", title: "Brza i energetski učinkovita gradnja", text: "Cijena po m², rok isporuke i vrsta konstrukcije.", photo: "trpez" },
  { tag: "Javne prodaje i aukcije", title: "Sudske i javne prodaje", text: "Početna cijena, datum aukcije i dokumentacija na jednom mjestu." },
];

export function Projects() {
  return (
    <section id="projekti" className="bg-white px-6 pb-12 pt-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-8">
          <h2 className="h-display m-0 mb-1.5 text-[34px] leading-[1.15]">Projekti i posebne ponude</h2>
          <p className="m-0 text-[17px] text-muted">Novogradnja, montažne kuće i javne prodaje – odvojeno od klasičnih oglasa.</p>
        </div>
        <div className="flex flex-wrap gap-6">
          {PROJECTS.map((p) => (
            <a
              key={p.tag}
              href="#"
              className="proj relative flex h-[340px] flex-[1_1_300px] flex-col justify-end overflow-hidden rounded-3xl bg-navy text-white no-underline"
            >
              {p.photo ? (
                <>
                  <Photo k={p.photo} alt={p.tag} className="absolute inset-0" />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(0deg,rgba(0,51,102,0.92) 0%,rgba(0,51,102,0.15) 70%)" }}
                  />
                </>
              ) : (
                <CornerMark width={330} height={372} style={{ right: -40, top: -30, opacity: 0.35 }} colors={["#3399cc", "#3399cc", "#d3e8f5"]} />
              )}
              <div className="relative p-6">
                <span className="mb-2.5 inline-block rounded-full bg-blue px-3 py-1 text-[13px] font-bold text-navy">{p.tag}</span>
                <div className="h-display mb-1.5 text-2xl leading-[1.2]">{p.title}</div>
                <div className="text-[15px] text-sky">{p.text}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

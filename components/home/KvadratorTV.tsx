import { NAVY } from "@/components/brand/icons";
import { Photo } from "@/components/Photo";
import type { PhotoKey } from "@/lib/photos";

const VIDEOS: { photo: PhotoKey; kind: string; title: string; duration: string }[] = [
  { photo: "kuhinja", kind: "Vodič", title: "Vodič kroz kupovinu stana u novogradnji 2026", duration: "12:45" },
  { photo: "hero", kind: "Video tura", title: "Luksuzna vila – ekskluzivni video obilazak", duration: "08:20" },
  { photo: "vrata", kind: "Pravni savjeti", title: "Pravni savjeti: kako sigurno provjeriti ZK izvadak", duration: "14:30" },
];

export function KvadratorTV() {
  return (
    <section id="tv" className="bg-navy px-6 py-20 text-white">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <h2 className="h-display m-0 mb-1.5 text-[34px] leading-[1.15] text-white">Kvadrator TV</h2>
            <p className="m-0 text-[17px] text-sky">Video ture, analize tržišta i pravni savjeti.</p>
          </div>
          <a href="#" className="font-bold text-white">Svi videi ›</a>
        </div>
        <div className="flex flex-wrap gap-6">
          {VIDEOS.map((v) => (
            <a key={v.title} href="#" className="proj flex flex-[1_1_300px] flex-col gap-3 text-white no-underline">
              <div className="relative h-[210px] overflow-hidden rounded-[20px] bg-ink">
                <Photo k={v.photo} alt={v.title} />
                <div aria-hidden="true" className="absolute inset-0 bg-[rgba(0,51,102,0.28)]" />
                <span className="absolute left-1/2 top-1/2 flex h-[60px] w-[60px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white">
                  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                    <polygon fill={NAVY} points="8,5 19,12 8,19" />
                  </svg>
                </span>
                <span className="absolute bottom-3 right-3 rounded-lg bg-navy px-2.5 py-[3px] text-[13px] font-bold">{v.duration}</span>
              </div>
              <span className="text-[13px] uppercase tracking-[0.08em] text-sky">{v.kind}</span>
              <span className="h-display text-[19px] leading-[1.3]">{v.title}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

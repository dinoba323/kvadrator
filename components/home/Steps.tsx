import { NumberDiamond } from "@/components/brand/icons";
import { Photo } from "@/components/Photo";
import type { PhotoKey } from "@/lib/photos";

type Step = { title: string; text: string };

/** "Objavite oglas u tri koraka" – fotografija lijevo, koraci desno. */
export function Steps({
  photo,
  photoAlt,
  intro,
  steps,
  wide,
}: {
  photo: PhotoKey;
  photoAlt: string;
  intro: string;
  steps: Step[];
  /** Redizajn (1280 px) ili prva verzija (1200 px). */
  wide: boolean;
}) {
  return (
    <section
      id="koraci"
      className={`mx-auto flex flex-wrap items-center gap-12 px-6 ${wide ? "max-w-[1280px] pb-10 pt-[88px]" : "max-w-[1200px] pb-24 pt-[72px]"}`}
    >
      <div className={`flex-[1_1_380px] overflow-hidden rounded-[28px] bg-sky ${wide ? "h-[460px]" : "h-[480px]"}`}>
        <Photo k={photo} alt={photoAlt} />
      </div>
      <div className={`flex flex-[1_1_420px] flex-col ${wide ? "gap-[26px]" : "gap-7"}`}>
        <div>
          <h2 className={`h-display m-0 leading-[1.15] ${wide ? "mb-1.5 text-[34px]" : "mb-2 text-4xl"}`}>Objavite oglas u tri koraka</h2>
          <p className={`m-0 text-muted ${wide ? "text-[17px]" : "text-lg"}`}>{intro}</p>
        </div>
        {steps.map((s, i) => (
          <div key={s.title} className="flex items-start gap-5">
            <NumberDiamond label={`Korak ${i + 1}`} text={String(i + 1)} width={wide ? 60 : 64} height={wide ? 45 : 48} />
            <div>
              <h3 className={`h-display m-0 mb-1 ${wide ? "text-[21px]" : "text-[22px]"}`}>{s.title}</h3>
              <p className="m-0 text-muted">{s.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

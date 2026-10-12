import { Photo } from "@/components/Photo";
import type { PhotoKey } from "@/lib/photos";

/** Završni poziv na objavu oglasa s kosim rezom fotografije. */
export function CtaBanner({
  title,
  text,
  photo,
  photoAlt,
  wide,
}: {
  title: string;
  text: string;
  photo: PhotoKey;
  photoAlt: string;
  wide: boolean;
}) {
  return (
    <section className="overflow-hidden bg-sky">
      <div className={`mx-auto flex flex-wrap items-stretch ${wide ? "max-w-[1280px]" : "max-w-[1200px]"}`}>
        <div className="flex flex-[1_1_420px] flex-col justify-center px-6 py-[72px]">
          <h2 className="h-display m-0 mb-4 text-[32px] leading-[1.15] sm:text-[40px]">{title}</h2>
          <p className="m-0 mb-7 max-w-[520px] text-lg text-ink">{text}</p>
          <a href="#koraci" className="btn-primary min-h-[52px] self-start px-[30px]">
            Objavi oglas
          </a>
        </div>
        <div className={`relative flex-[1_1_420px] ${wide ? "min-h-[320px]" : "min-h-[340px]"}`}>
          <Photo
            k={photo}
            alt={photoAlt}
            className="absolute inset-0"
            style={{ clipPath: "polygon(16% 0,100% 0,100% 100%,0 100%)" }}
          />
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { BareRow } from "@/components/home2/ScrollRow";
import type { Epizoda } from "@/lib/tv";
import { ChannelMark, ShortCard, VideoCard } from "./TvParts";

/**
 * Početna Kvadrator TV-a, po uzoru na YouTube kanal: zaglavlje kanala, filteri po temi,
 * mreža videa i traka kratkih videa.
 */
export function TvHome({ videos, shorts, tags }: { videos: Epizoda[]; shorts: Epizoda[]; tags: readonly string[] }) {
  const [tag, setTag] = useState<string>("Sve");
  const shown = tag === "Sve" ? videos : videos.filter((v) => v.tag === tag);
  const shortsShown = tag === "Sve" ? shorts : shorts.filter((v) => v.tag === tag);

  return (
    <main className="pb-14">
      {/* zaglavlje kanala */}
      <section aria-label="Kanal" className="bg-sun">
        <div className="flex max-w-[1920px] flex-wrap items-center gap-4 px-4 py-6 md:gap-6 md:px-8 md:py-10">
          <ChannelMark size={88} />
          <div className="min-w-0 flex-[1_1_280px]">
            <h1 className="h-display m-0 text-[30px] leading-none md:text-[44px]">Kvadrator TV</h1>
            <p className="m-0 mt-2 text-[15px] md:text-lg">
              Video obilasci nekretnina, kvartovi i savjeti za kupce. Nove epizode svake sedmice.
            </p>
            <p className="m-0 mt-1 text-sm">
              {videos.length} videa · {shorts.length} kratkih
            </p>
          </div>
          <a href="#" className="btn-primary min-h-12 px-6 text-base">
            Prati kanal
          </a>
        </div>
      </section>

      {/* filteri */}
      <nav aria-label="Teme" className="sticky top-[61px] z-10 border-b border-line-soft bg-white md:top-0">
        <div className="track !gap-2 !py-3">
          {["Sve", ...tags].map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tag === t}
              onClick={() => setTag(t)}
              className={`h-9 whitespace-nowrap px-3.5 text-[14px] font-bold ${tag === t ? "bg-navy text-white" : "bg-ice text-navy hover:bg-sky"}`}
            >
              {t}
            </button>
          ))}
        </div>
      </nav>

      {/* kratki videi */}
      {shortsShown.length > 0 && (
        <section aria-label="Kratko" className="pt-6 md:pt-8">
          <h2 className="h-display m-0 mb-3 flex items-center gap-3 px-4 text-xl md:px-8 md:text-2xl">
            <span aria-hidden="true" className="h-3.5 w-3.5 bg-sun" />
            Kratko
          </h2>
          <BareRow label="Kratki videi">
            {shortsShown.map((e) => (
              <ShortCard key={e.slug} e={e} />
            ))}
          </BareRow>
        </section>
      )}

      {/* svi videi */}
      <section aria-label="Videi" className="pt-6 md:pt-8">
        <h2 className="h-display m-0 mb-4 flex items-center gap-3 px-4 text-xl md:px-8 md:text-2xl">
          <span aria-hidden="true" className="h-3.5 w-3.5 bg-navy" />
          {tag === "Sve" ? "Sve epizode" : tag}
        </h2>
        {shown.length ? (
          <div className="grid max-w-[1920px] gap-x-4 gap-y-8 px-4 sm:grid-cols-2 md:px-8 lg:grid-cols-3 xl:grid-cols-4">
            {shown.map((e) => (
              <VideoCard key={e.slug} e={e} />
            ))}
          </div>
        ) : (
          <p className="m-0 px-4 text-muted md:px-8">Za ovu temu još nema dugih epizoda.</p>
        )}
      </section>
    </main>
  );
}

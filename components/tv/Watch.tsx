"use client";

import Link from "next/link";
import { useState } from "react";
import { Photo } from "@/components/Photo";
import type { Epizoda } from "@/lib/tv";
import { ChannelMark, PlayIcon, ShortCard, VideoCard } from "./TvParts";

/** Plejer: YouTube kada video ima ID, inače naslovna slika i poruka da video stiže uskoro. */
function Player({ e }: { e: Epizoda }) {
  const [started, setStarted] = useState(false);
  const ratio = e.short ? "mx-auto aspect-[9/16] h-[72vh] max-h-[760px] max-w-full" : "aspect-video w-full";
  if (started && e.youtube) {
    return (
      <div className={`${ratio} bg-black`}>
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${e.youtube}?autoplay=1`}
          title={e.title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <div className={`relative ${ratio} overflow-hidden bg-black`}>
      <Photo k={e.photo} alt={e.title} />
      <div className="absolute inset-0 bg-[rgba(0,20,40,0.35)]" />
      {started ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[rgba(0,30,60,0.75)] p-6 text-center text-white" role="status">
          <span className="h-display text-xl md:text-2xl">Video stiže uskoro</span>
          <span className="text-[15px]">Epizoda je u montaži. Pratite kanal da je ne propustite.</span>
        </div>
      ) : (
        <button type="button" onClick={() => setStarted(true)} aria-label={`Pusti: ${e.title}`} className="absolute inset-0 flex items-center justify-center">
          <PlayIcon size={84} />
        </button>
      )}
      <span className="absolute bottom-3 right-3 bg-black/75 px-2 py-0.5 text-[13px] font-bold text-white">{e.dur}</span>
    </div>
  );
}

export function Watch({ e, next, shorts }: { e: Epizoda; next: Epizoda[]; shorts: Epizoda[] }) {
  const [more, setMore] = useState(false);
  const [copied, setCopied] = useState(false);

  return (
    <main className="flex max-w-[1920px] flex-wrap items-start gap-x-8 gap-y-8 px-0 pb-14 pt-0 md:px-8 md:pt-6">
      <div className="flex min-w-0 flex-[999_1_640px] flex-col gap-4">
        <Player e={e} />
        <div className="flex flex-col gap-3 px-4 md:px-0">
          <h1 className="h-display m-0 text-[20px] leading-[1.25] md:text-[26px]">{e.title}</h1>

          {/* kanal i akcije */}
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/tv" className="flex items-center gap-3 text-navy no-underline">
              <ChannelMark size={44} />
              <span className="flex flex-col">
                <span className="h-display text-[16px]">Kvadrator TV</span>
                <span className="text-[13px] text-muted">Nekretnine, kvartovi i savjeti</span>
              </span>
            </Link>
            <a href="#" className="btn-primary ml-1 min-h-10 px-4 text-[15px]">
              Prati
            </a>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(window.location.href).then(() => setCopied(true));
              }}
              className="ml-auto flex min-h-10 items-center gap-2 bg-ice px-4 text-[15px] font-bold text-navy"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M14 5l7 7-7 7M21 12H9a6 6 0 0 0-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
              </svg>
              {copied ? "Link kopiran" : "Podijeli"}
            </button>
          </div>

          {/* opis */}
          <div className="bg-ice p-3.5 text-[15px] md:p-4">
            <p className="m-0 font-bold">
              {e.tag} · {e.date}
            </p>
            <div className={more ? "" : "line-clamp-2"}>
              {e.desc.map((p) => (
                <p key={p} className="m-0 mt-1.5 leading-relaxed">
                  {p}
                </p>
              ))}
              {e.chapters && (
                <ol className="m-0 mt-3 flex list-none flex-col gap-1 p-0">
                  {e.chapters.map((c) => (
                    <li key={c.t}>
                      <span className="mr-2 font-bold text-sky">{c.t}</span>
                      {c.label}
                    </li>
                  ))}
                </ol>
              )}
              {e.oglas && (
                <p className="m-0 mt-3">
                  <Link href={`/oglas/${e.oglas}`} className="font-bold">
                    Pogledajte oglas iz videa ›
                  </Link>
                </p>
              )}
            </div>
            <button type="button" onClick={() => setMore(!more)} className="mt-1.5 border-0 bg-transparent p-0 text-[15px] font-bold text-navy">
              {more ? "Prikaži manje" : "…više"}
            </button>
          </div>

          {/* kratki videi ispod (kao na YouTubeu) */}
          {shorts.length > 0 && (
            <section aria-label="Kratko" className="mt-2">
              <h2 className="h-display m-0 mb-3 flex items-center gap-2.5 text-lg">
                <span aria-hidden="true" className="h-3 w-3 bg-sun" />
                Kratko
              </h2>
              <div className="flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none]">
                {shorts.map((s) => (
                  <ShortCard key={s.slug} e={s} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* sljedeće */}
      <aside aria-label="Sljedeće" className="flex w-full min-w-0 flex-[1_1_360px] flex-col gap-3 px-4 md:px-0">
        <h2 className="h-display m-0 flex items-center gap-2.5 text-lg">
          <span aria-hidden="true" className="h-3 w-3 bg-navy" />
          Sljedeće
        </h2>
        {next.map((n) => (
          <VideoCard key={n.slug} e={n} compact />
        ))}
        <Link href="/tv" className="h-display mt-1 flex min-h-11 items-center justify-center bg-ice text-[15px] no-underline">
          Sve epizode
        </Link>
      </aside>
    </main>
  );
}

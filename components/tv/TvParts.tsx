import Link from "next/link";
import { Photo } from "@/components/Photo";
import type { Epizoda } from "@/lib/tv";

/** Znak kanala: kvadrat s Kvadrator kockom. */
export function ChannelMark({ size = 48 }: { size?: number }) {
  return (
    <span className="flex flex-none items-center justify-center bg-navy" style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 74 84" width={size * 0.58} height={size * 0.66}>
        <path fill="#3399cc" d="M33.6 0v38.8L0 58.1V19.4zM74 19.4v38.7L40.4 38.8V0z" />
        <path fill="#ffffff" d="M70.6 64.1L37 83.5 3.5 64.1 37 44.7z" />
      </svg>
    </span>
  );
}

export function PlayIcon({ size = 56 }: { size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <rect width="48" height="48" fill="#ffc93c" />
      <path d="M19 14l15 10-15 10z" fill="#003366" />
    </svg>
  );
}

/** Kartica videa kao na YouTubeu: sličica 16:9, trajanje u uglu, naslov i podaci ispod. */
export function VideoCard({ e, compact = false }: { e: Epizoda; compact?: boolean }) {
  if (compact) {
    return (
      <Link href={`/tv/${e.slug}`} className="group flex gap-2.5 text-navy no-underline">
        <div className="relative aspect-video w-[168px] flex-none overflow-hidden bg-navy">
          <Photo k={e.photo} alt="" />
          <span className="absolute bottom-1 right-1 bg-black/75 px-1.5 py-0.5 text-[12px] font-bold text-white">{e.dur}</span>
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <span className="h-display line-clamp-2 text-[14px] leading-[1.3] group-hover:underline">{e.title}</span>
          <span className="text-[12px] text-muted">Kvadrator TV</span>
          <span className="text-[12px] text-muted">
            {e.tag} · {e.date}
          </span>
        </div>
      </Link>
    );
  }
  return (
    <Link href={`/tv/${e.slug}`} className="group flex flex-col gap-2.5 text-navy no-underline">
      <div className="relative aspect-video overflow-hidden bg-navy">
        <Photo k={e.photo} alt="" />
        <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
          <PlayIcon size={52} />
        </span>
        <span className="absolute bottom-1.5 right-1.5 bg-black/75 px-1.5 py-0.5 text-[12px] font-bold text-white">{e.dur}</span>
      </div>
      <div className="flex gap-3">
        <ChannelMark size={36} />
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="h-display line-clamp-2 text-[15px] leading-[1.3] group-hover:underline">{e.title}</span>
          <span className="text-[13px] text-muted">Kvadrator TV</span>
          <span className="text-[13px] text-muted">
            {e.tag} · {e.date}
          </span>
        </div>
      </div>
    </Link>
  );
}

/** Kratki vertikalni video (kao YouTube Shorts). */
export function ShortCard({ e }: { e: Epizoda }) {
  return (
    <Link href={`/tv/${e.slug}`} className="group flex w-[150px] flex-none flex-col gap-2 text-navy no-underline md:w-[200px]">
      <div className="relative aspect-[9/16] overflow-hidden bg-navy">
        <Photo k={e.photo} alt="" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent from-55% to-[rgba(0,51,102,0.7)]" />
        <span className="h-display absolute inset-x-0 bottom-0 p-2.5 text-[14px] leading-[1.25] text-white">{e.title}</span>
      </div>
      <span className="text-[12px] text-muted">
        {e.tag} · {e.dur}
      </span>
    </Link>
  );
}

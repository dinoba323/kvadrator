"use client";

import "leaflet/dist/leaflet.css";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useTr } from "@/lib/useTrziste";
import type { Map as LMap, Marker } from "leaflet";
import { Photo } from "@/components/Photo";
import { kategorijaIzNaslova, m2IzTeksta } from "@/lib/kategorijaIzNaslova";
import { SrceDugme } from "@/components/nalog/SpremiDugme";
import type { MapListing } from "@/lib/mapa";

import { T } from "@/components/T";
const VRSTE = ["Prodaja", "Najam", "Zakup"];

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** Oznaka na mapi: cijena u bijelom "balonu", tamnoplava kad je oglas označen. */
function pinHtml(price: string, active: boolean) {
  const cls = active ? "bg-navy text-white" : "bg-white text-[#333333]";
  return `<span class="${cls} inline-block -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-bold shadow-[0_2px_8px_rgba(0,0,0,0.3)]">${esc(price)}</span>`;
}

/**
 * Pretraga na mapi: lijevo lista oglasa koji su u vidljivom dijelu mape, desno mapa s cijenama.
 * Pomjeranje ili zumiranje mape osvježava listu; prelazak mišem preko kartice označi oglas na mapi.
 */
export function MapSearch({ items }: { items: MapListing[] }) {
  const t = useTr();
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const markers = useRef(new Map<string, Marker>());
  const [vrsta, setVrsta] = useState("");
  const [visible, setVisible] = useState<string[] | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  const shown = items.filter((x) => !vrsta || x.vrsta === vrsta);

  // mapa se pravi jednom; Leaflet treba window, pa se učitava tek u pregledniku
  useEffect(() => {
    let cancelled = false;
    let m: LMap | undefined;
    const mks = markers.current;
    import("leaflet").then((L) => {
      if (cancelled || !box.current) return;
      m = L.map(box.current, { zoomControl: true, scrollWheelZoom: true });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(m);
      const update = () => {
        const b = m!.getBounds();
        setVisible(items.filter((x) => b.contains([x.lat, x.lng])).map((x) => x.slug));
      };
      m.on("moveend", update);
      m.fitBounds(L.latLngBounds(items.map((x) => [x.lat, x.lng] as [number, number])), { padding: [40, 40] });
      map.current = m;
      update();
      setReady(true);
    });
    return () => {
      cancelled = true;
      m?.remove();
      map.current = null;
      mks.clear();
      setReady(false);
    };
  }, [items]);

  // oznake prate filter vrste
  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    import("leaflet").then((L) => {
      const m = map.current;
      if (cancelled || !m) return;
      markers.current.forEach((mk) => mk.remove());
      markers.current.clear();
      for (const x of items.filter((i) => !vrsta || i.vrsta === vrsta)) {
        const mk = L.marker([x.lat, x.lng], {
          icon: L.divIcon({ className: "", html: pinHtml(x.price, false), iconSize: [0, 0] }),
          title: x.title,
          keyboard: false,
        })
          .on("click", () => document.getElementById(`m-${x.slug}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" }))
          .on("mouseover", () => setActive(x.slug))
          .on("mouseout", () => setActive(null))
          .addTo(m);
        markers.current.set(x.slug, mk);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [items, vrsta, ready]);

  // označeni oglas: tamna oznaka i iznad ostalih
  useEffect(() => {
    import("leaflet").then((L) => {
      markers.current.forEach((mk, slug) => {
        const x = items.find((i) => i.slug === slug)!;
        const on = slug === active;
        mk.setIcon(L.divIcon({ className: "", html: pinHtml(x.price, on), iconSize: [0, 0] }));
        mk.setZIndexOffset(on ? 1000 : 0);
      });
    });
  }, [active, items]);

  const list = visible ? shown.filter((x) => visible.includes(x.slug)) : shown;

  return (
    <div className="flex flex-col md:h-[calc(100vh-72px)] md:flex-row">
      <section aria-label="Oglasi na mapi" className="order-2 flex flex-col md:order-1 md:w-[440px] md:flex-none lg:w-[520px]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-4 py-3 md:px-6">
          <h1 className="m-0 text-[18px] font-normal text-[#333333]">
            Pretraga na mapi <span className="text-muted">· {list.length} {list.length === 1 ? "oglas" : "oglasa"}</span>
          </h1>
          <label htmlFor="mapa-vrsta" className="sr-only">
            <T>Vrsta oglasa</T>
          </label>
          <select
            id="mapa-vrsta"
            value={vrsta}
            onChange={(e) => setVrsta(e.target.value)}
            className="h-9 cursor-pointer rounded-lg border border-sky bg-white px-3 text-[15px] text-navy outline-none"
          >
            <option value="">{t("Sve vrste")}</option>
            {VRSTE.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>
        <ul className="m-0 grid list-none grid-cols-2 gap-3 overflow-y-auto p-4 md:flex-1 md:px-6">
          {list.map((x) => (
            <li key={x.slug} id={`m-${x.slug}`} className="relative" onMouseEnter={() => setActive(x.slug)} onMouseLeave={() => setActive(null)}>
              <Link
                href={`/oglas/${x.slug}`}
                className={`flex flex-col overflow-hidden rounded-lg bg-white text-[#333333] no-underline shadow-[0_1px_4px_rgba(0,0,0,0.12)] ${active === x.slug ? "ring-2 ring-navy" : ""}`}
              >
                <span className="relative block aspect-[4/3] bg-ice">
                  <Photo k={x.photo} alt="" />
                  <span className="absolute bottom-0 right-0 bg-neutral-700/60 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                    {x.vrsta}
                  </span>
                </span>
                <span className="flex flex-col gap-1 p-2.5">
                  <span className="h-display line-clamp-2 text-[13px] leading-[1.25]">{x.title}</span>
                  <span className="truncate text-[12px]">{x.loc}</span>
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="text-[12px]">{x.area}</span>
                    <span className="h-display whitespace-nowrap text-[13px]">{x.price}</span>
                  </span>
                </span>
              </Link>
              <SrceDugme mali className="right-2 top-2" o={{ slug: x.slug, title: x.title, loc: x.loc, vrsta: x.vrsta, kategorija: kategorijaIzNaslova(x.title), m2: m2IzTeksta(x.area), povrsina: x.area, price: x.price, dana: -1, photos: [x.photo] }} />
            </li>
          ))}
          {list.length === 0 && <li className="col-span-2 py-8 text-center text-[15px] text-muted">{t("Nema oglasa u ovom dijelu mape. Pomjerite ili umanjite mapu.")}</li>}
        </ul>
      </section>
      <div className="relative order-1 h-[55vh] md:order-2 md:h-auto md:flex-1">
        <div ref={box} className="absolute inset-0 z-0" role="region" aria-label="Mapa oglasa" />
      </div>
    </div>
  );
}

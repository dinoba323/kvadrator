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
import { GRADOVI } from "@/lib/gradovi";

import { T } from "@/components/T";
const VRSTE = ["Prodaja", "Najam", "Zakup"];

/**
 * Oznaka na mapi: tamnoplava tačka s bijelim rubom na tačnoj lokaciji (centar tačke je lokacija).
 * Označen oglas (miš preko tačke ili kartice u listi): tačka malo veća i pulsira svijetloplavim krugom.
 */
function tackaHtml(active: boolean) {
  const vel = active ? "h-[18px] w-[18px]" : "h-[14px] w-[14px]";
  const puls = active ? `<span class="absolute inset-[-3px] animate-ping rounded-full bg-[#3399cc] opacity-75 motion-reduce:hidden"></span>` : "";
  return `<span class="relative block ${vel} -translate-x-1/2 -translate-y-1/2 cursor-pointer">${puls}<span class="relative block h-full w-full rounded-full border-2 border-white bg-navy shadow-[0_1px_5px_rgba(0,0,0,0.5)]"></span></span>`;
}

/** Visina kartice iznad tačke (px), da se zna stane li iznad ili mora ispod tačke. */
/**
 * Esri oznake su slike (narandžaste ceste, crni nazivi s bijelim rubom), pa se boje mijenjaju filterom:
 * sivo, pa obrnuto i stišan kontrast: nazivi bijeli sa sivom sjenom, ceste u nijansama sive.
 */
const SIVE_OZNAKE = "[filter:grayscale(1)_invert(1)_contrast(0.6)_brightness(1.25)]";

/**
 * Ceste i nazivi ulica: svaki piksel postaje bijel, a prozirnost ovisi o tamnoći (filter #bijele-ulice niže).
 * Crna slova su neprozirno bijela, bijeli rub oko slova nestaje, a narandžaste ceste su svijetle, poluprozirne.
 */
const BIJELE_ULICE = "[filter:url(#bijele-ulice)]";

const VISINA_KARTICE = 230;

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
  // oglas čija je tačka pod mišem i položaj tačke u mapi (px): iznad nje se prikazuje kartica
  const [kartica, setKartica] = useState<{ x: MapListing; px: number; py: number } | null>(null);
  const hover = useRef<MapListing | null>(null);
  const [ready, setReady] = useState(false);
  // sloj mape (prekidač Mapa / Satelit u gornjem desnom uglu); satelit je uključen na početku
  const [sloj, setSloj] = useState<"mapa" | "satelit">("satelit");
  const slojevi = useRef<{ mapa: import("leaflet").Layer; satelit: import("leaflet").Layer } | null>(null);
  // prevod za nazive na mapi (slojevi u prekidaču, države); ref, da promjena jezika ne pravi mapu iznova
  const prevod = useRef((s: string) => s);
  useEffect(() => {
    prevod.current = t;
  }, [t]);

  const shown = items.filter((x) => !vrsta || x.vrsta === vrsta);

  // mapa se pravi jednom; Leaflet treba window, pa se učitava tek u pregledniku
  useEffect(() => {
    let cancelled = false;
    let m: LMap | undefined;
    const mks = markers.current;
    // granice država, kantona i županija (lib/granice.json, pravi ih scripts/napravi-granice.mjs) učitavaju se tek s mapom
    Promise.all([import("leaflet"), import("@/lib/granice.json")]).then(([L, { default: granice }]) => {
      if (cancelled || !box.current) return;
      const tr = prevod.current;
      m = L.map(box.current, { zoomControl: false, scrollWheelZoom: true });
      const ulice = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      });
      // satelitski snimci (Esri World Imagery) s nazivima mjesta i granicama preko njih, osnovni sloj mape;
      // nazivi samo do zuma 13, jer ih Esri na većem zumu šalje uvećane (preveliki natpisi preko ulica)
      const esri = "https://server.arcgisonline.com/ArcGIS/rest/services";
      const satelit = L.layerGroup([
        L.tileLayer(`${esri}/World_Imagery/MapServer/tile/{z}/{y}/{x}`, {
          maxZoom: 19,
          attribution: "Snimci &copy; Esri, Maxar, Earthstar Geographics",
        }),
        // ceste i ulice s nazivima (Esri World Transportation), tek od zuma 12 (grad ili naselje),
        // jer na pregledu cijele zemlje mreža cesta prekrije snimak; boje kroz SIVE_OZNAKE
        L.tileLayer(`${esri}/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}`, { minZoom: 12, maxZoom: 19, className: BIJELE_ULICE }),
        // Esri granice (s općinama) i nazivi mjesta tek od zuma 11; do tada vlastite granice ispod
        L.tileLayer(`${esri}/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}`, { minZoom: 11, maxZoom: 13, className: SIVE_OZNAKE }),
      ]).addTo(m);

      // vlastite granice država, kantona BiH i županija Hrvatske do zuma 10: bijele linije sa sjenkom (države deblje), nazivi na bosanskom
      const pano = m.createPane("granice");
      pano.style.zIndex = "450";
      pano.style.pointerEvents = "none";
      const opcije = { pane: "granice", interactive: false } as const;
      const naziv = (tacka: number[], html: string) =>
        L.marker(tacka as [number, number], { ...opcije, keyboard: false, icon: L.divIcon({ className: "", iconSize: [0, 0], html }) });
      const tekst = "block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center text-white [text-shadow:0_0_3px_#000,0_1px_4px_#000]";
      // izvor granica u uglu mape (podaci za Hrvatsku, Srbiju i Crnu Goru su pod licencom ODbL)
      const vlastite = L.featureGroup([], { attribution: 'Granice: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' });
      // županije isto kao kantoni (Grad Zagreb je bez naziva: tu je naziv grada)
      const regije: { naziv: string; linije: number[][][]; tacka?: number[] }[] = [...granice.kantoni, ...granice.zupanije];
      for (const k of regije) {
        vlastite.addLayer(L.polyline(k.linije as [number, number][][], { ...opcije, color: "#ffffff", weight: 1.2, opacity: 0.75 }));
        if (!k.tacka) continue;
        // nazivi kantona i županija od zuma 8 (na manjem zumu se preklapaju)
        vlastite.addLayer(naziv(k.tacka, `<span class="${tekst} max-w-[140px] whitespace-normal text-[11px] leading-tight in-[.bez-kantona]:hidden">${k.naziv}</span>`));
      }
      for (const d of granice.drzave) {
        vlastite.addLayer(L.polyline(d.linije as [number, number][][], { ...opcije, color: "#000000", weight: 4.5, opacity: 0.3 }));
        vlastite.addLayer(L.polyline(d.linije as [number, number][][], { ...opcije, color: "#ffffff", weight: 2.2, opacity: 0.95 }));
        // nazivi država do zuma 7 (od zuma 8 su tu nazivi kantona)
        vlastite.addLayer(naziv(d.tacka, `<span class="${tekst} h-display text-[13px] uppercase tracking-[0.12em] in-[.sa-kantonima]:hidden">${tr(d.naziv)}</span>`));
      }
      // veći gradovi: bijela tačka i naziv desno od nje; manji gradovi tek na većem zumu (lib/gradovi.ts)
      const skriven = { 1: "in-[.bez-gradova]:hidden", 2: "in-[.bez-kantona]:hidden", 3: "in-[.bez-malih]:hidden" } as const;
      for (const g of GRADOVI) {
        const vel = g.nivo === 1 ? "text-[13px] font-bold" : "text-[12px] font-semibold";
        vlastite.addLayer(
          naziv(
            [g.lat, g.lng],
            `<span class="relative block ${skriven[g.nivo]}"><span class="absolute -left-[3.5px] -top-[3.5px] h-[7px] w-[7px] rounded-full border border-black/60 bg-white"></span><span class="absolute left-[7px] top-0 -translate-y-1/2 whitespace-nowrap text-white [text-shadow:0_0_3px_#000,0_1px_4px_#000] ${vel}">${g.naziv}</span></span>`,
          ),
        );
      }
      satelit.addLayer(vlastite);
      const granicePoZumu = () => {
        const z = m!.getZoom();
        pano.style.display = z <= 10 ? "" : "none";
        pano.classList.toggle("bez-kantona", z < 8);
        pano.classList.toggle("sa-kantonima", z >= 8);
        pano.classList.toggle("bez-malih", z < 9);
        pano.classList.toggle("bez-gradova", z < 7);
      };
      m.on("zoomend", granicePoZumu);

      slojevi.current = { mapa: ulice, satelit };
      const update = () => {
        const b = m!.getBounds();
        setVisible(items.filter((x) => b.contains([x.lat, x.lng])).map((x) => x.slug));
      };
      m.on("moveend", update);
      // kartica prati tačku dok se mapa pomjera ili zumira
      m.on("move zoom", () => {
        const x = hover.current;
        if (!x) return;
        const p = m!.latLngToContainerPoint([x.lat, x.lng]);
        setKartica({ x, px: p.x, py: p.y });
      });
      const sviOglasi = L.latLngBounds(items.map((x) => [x.lat, x.lng] as [number, number]));
      m.fitBounds(sviOglasi, { padding: [40, 40] });
      granicePoZumu();
      map.current = m;
      update();
      setReady(true);

      // početni prikaz oko približne lokacije korisnika (preglednik pita za dozvolu): mapa se centrira na korisnika i
      // zumira tako da se vide najbliži oglasi. Samo ako je korisnik u području oglasa odabrane zemlje (iz
      // inostranstva ostaje cijela zemlja) i ako mapu još nije sam pomjerio.
      let pomjerio = false;
      m.on("dragstart", () => (pomjerio = true));
      box.current.addEventListener("wheel", () => (pomjerio = true), { once: true, passive: true });
      if (items.length && "geolocation" in navigator)
        navigator.geolocation.getCurrentPosition(
          ({ coords }) => {
            if (cancelled || pomjerio || !m) return;
            const ja = L.latLng(coords.latitude, coords.longitude);
            // država oglasa: ona čije granice obuhvataju sredinu oglasa (pravougaonik granica, uz malo prostora)
            const drzava = granice.drzave
              .map((d) => L.latLngBounds(d.linije.flat() as [number, number][]))
              .find((b) => b.contains(sviOglasi.getCenter()));
            if (!(drzava ?? sviOglasi).pad(0.05).contains(ja)) return;
            const najblizi = [...items].sort((a, b) => ja.distanceTo([a.lat, a.lng]) - ja.distanceTo([b.lat, b.lng])).slice(0, 3);
            // granice simetrične oko korisnika, da on ostane u sredini mape
            const d = Math.max(...najblizi.map((x) => Math.max(Math.abs(x.lat - ja.lat), Math.abs(x.lng - ja.lng))), 0.02);
            m.fitBounds(L.latLngBounds([ja.lat - d, ja.lng - d], [ja.lat + d, ja.lng + d]), { padding: [40, 40], maxZoom: 13 });
          },
          () => {},
          { enableHighAccuracy: false, timeout: 10000, maximumAge: 30 * 60 * 1000 },
        );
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
          icon: L.divIcon({ className: "", html: tackaHtml(false), iconSize: [0, 0] }),
          alt: x.title,
          keyboard: false,
        })
          .on("click", () => document.getElementById(`m-${x.slug}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" }))
          .on("mouseover", () => {
            const p = m.latLngToContainerPoint([x.lat, x.lng]);
            hover.current = x;
            setActive(x.slug);
            setKartica({ x, px: p.x, py: p.y });
          })
          .on("mouseout", () => {
            hover.current = null;
            setActive(null);
            setKartica(null);
          })
          .addTo(m);
        markers.current.set(x.slug, mk);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [items, vrsta, ready]);

  // označeni oglas: tačka pulsira i iznad je ostalih
  useEffect(() => {
    import("leaflet").then((L) => {
      markers.current.forEach((mk, slug) => {
        const on = slug === active;
        mk.setIcon(L.divIcon({ className: "", html: tackaHtml(on), iconSize: [0, 0] }));
        mk.setZIndexOffset(on ? 1000 : 0);
      });
    });
  }, [active, items]);

  const list = visible ? shown.filter((x) => visible.includes(x.slug)) : shown;

  // kartica iznad tačke pod mišem (ispod tačke ako iznad nema mjesta)
  const h = kartica?.x;
  const tacka = kartica ? { x: kartica.px, y: kartica.py } : null;
  const ispod = tacka ? tacka.y < VISINA_KARTICE + 20 : false;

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
        {/* filter za BIJELE_ULICE: boja = 1 − 0,55 × svjetlina (slova bijela, ceste svijetlosive), alfa = 3 × (1 − svjetlina), pomnoženo prozirnošću pločice */}
        <svg aria-hidden="true" className="absolute h-0 w-0">
          <filter id="bijele-ulice" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="-0.117 -0.393 -0.04 0 1  -0.117 -0.393 -0.04 0 1  -0.117 -0.393 -0.04 0 1  -0.638 -2.146 -0.217 0 3" result="bijelo" />
            <feComposite in="bijelo" in2="SourceGraphic" operator="in" />
          </filter>
        </svg>
        {ready && (
          // uvećanje i umanjenje mape u gornjem lijevom uglu
          <div className="absolute left-3 top-3 z-[500] flex flex-col border border-sky bg-white shadow-[0_6px_18px_rgba(0,51,102,0.18)]">
            {([
              ["Uvećaj", "M12 5v14M5 12h14"],
              ["Umanji", "M5 12h14"],
            ] as const).map(([naziv, d], i) => (
              <button
                key={naziv}
                type="button"
                aria-label={t(naziv)}
                title={t(naziv)}
                onClick={() => (i ? map.current?.zoomOut() : map.current?.zoomIn())}
                className={`flex h-9 w-9 items-center justify-center border-0 bg-transparent text-navy hover:bg-ice ${i ? "border-t border-sky" : ""}`}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path d={d} fill="none" stroke="currentColor" strokeWidth="2.4" />
                </svg>
              </button>
            ))}
          </div>
        )}
        {ready && (
          <div role="group" aria-label={t("Sloj mape")} className="absolute right-3 top-3 z-[500] flex border border-sky bg-white shadow-[0_6px_18px_rgba(0,51,102,0.18)]">
            {(["satelit", "mapa"] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={sloj === v}
                onClick={() => {
                  const mp = map.current;
                  const sl = slojevi.current;
                  if (!mp || !sl || sloj === v) return;
                  mp.removeLayer(sl[sloj]);
                  sl[v].addTo(mp);
                  setSloj(v);
                }}
                className={`min-h-9 border-0 px-3 text-[14px] font-semibold ${sloj === v ? "bg-navy text-white" : "bg-transparent text-navy hover:bg-ice"}`}
              >
                {t(v === "mapa" ? "Mapa" : "Satelit")}
              </button>
            ))}
          </div>
        )}
        {h && tacka && (
          // pointer-events-none: kartica ne "krade" miša od tačke, pa ne treperi
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-[500] w-[220px] bg-white text-[#333333] shadow-[0_8px_24px_rgba(0,51,102,0.28)]"
            style={{ left: tacka.x, top: ispod ? tacka.y + 16 : tacka.y - 16, transform: `translate(-50%, ${ispod ? "0" : "-100%"})` }}
          >
            <span className="relative block aspect-[4/3] bg-ice">
              <Photo k={h.photo} alt="" />
              <span className="absolute bottom-0 right-0 bg-neutral-700/60 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">{h.vrsta}</span>
            </span>
            <span className="flex flex-col gap-1 px-2.5 py-2">
              <span className="h-display line-clamp-2 text-[13px] leading-[1.25]">{h.title}</span>
              <span className="flex items-baseline justify-between gap-2">
                <span className="text-[12px]">{h.area}</span>
                <span className="h-display whitespace-nowrap text-[14px] text-navy">{h.price}</span>
              </span>
            </span>
            {/* mali trokut prema tački */}
            <span className={`absolute left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-white ${ispod ? "-top-1.5" : "-bottom-1.5"}`} />
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import type { Map as LMap, Marker } from "leaflet";
import { useTr } from "@/lib/useTrziste";

/** Tačka u bojama sajta (tamnoplava s bijelim rubom), bez Leafletove ikone koju bundler ne nalazi. */
const PIN =
  '<span class="block h-7 w-7 -translate-x-1/2 -translate-y-full"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M12 22s-7-6.1-7-12a7 7 0 0 1 14 0c0 5.9-7 12-7 12z" fill="#003366" stroke="#fff" stroke-width="1.6"/><circle cx="12" cy="10" r="2.6" fill="#fff"/></svg></span>';

/**
 * Mala mapa za lokaciju oglasa: klik ili povlačenje tačke postavlja lokaciju. Kad se promijeni mjesto,
 * mapa se pomjeri na njega (`centar`); ako tačka još nije postavljena, prikazuje se samo centar mjesta.
 */
export function MapaLokacije({
  centar,
  zoom,
  tacka,
  postavi,
}: {
  centar: [number, number];
  zoom: number;
  tacka: [number, number] | null;
  postavi: (t: [number, number]) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const mapa = useRef<LMap | null>(null);
  const pin = useRef<Marker | null>(null);
  const L = useRef<typeof import("leaflet") | null>(null);
  const postaviRef = useRef(postavi);
  const t = useTr();
  useEffect(() => {
    postaviRef.current = postavi;
  });

  // mapa se pravi jednom; centar i tačka se mijenjaju u efektima ispod
  useEffect(() => {
    let otkazano = false;
    import("leaflet").then((Lf) => {
      if (otkazano || !box.current) return;
      L.current = Lf;
      const m = Lf.map(box.current, { scrollWheelZoom: false }).setView(centar, zoom);
      Lf.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(m);
      m.on("click", (e) => postaviRef.current([e.latlng.lat, e.latlng.lng]));
      mapa.current = m;
      if (tacka) postaviPin(tacka);
    });
    return () => {
      otkazano = true;
      mapa.current?.remove();
      mapa.current = null;
      pin.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mapa se pravi samo jednom
  }, []);

  function postaviPin(p: [number, number]) {
    const Lf = L.current;
    const m = mapa.current;
    if (!Lf || !m) return;
    if (!pin.current) {
      pin.current = Lf.marker(p, { draggable: true, icon: Lf.divIcon({ className: "", iconSize: [0, 0], html: PIN }) }).addTo(m);
      pin.current.on("dragend", () => {
        const ll = pin.current!.getLatLng();
        postaviRef.current([ll.lat, ll.lng]);
      });
    } else pin.current.setLatLng(p);
  }

  useEffect(() => {
    mapa.current?.setView(centar, zoom);
  }, [centar, zoom]);

  useEffect(() => {
    if (tacka) postaviPin(tacka);
    else if (pin.current) {
      pin.current.remove();
      pin.current = null;
    }
  }, [tacka]);

  return (
    <div className="relative">
      <div ref={box} className="z-0 h-[280px] w-full border border-sky bg-ice md:h-[340px]" role="region" aria-label={t("Mapa lokacije oglasa")} />
      <p className="m-0 mt-1.5 text-[13px] text-muted">{t("Kliknite na mapu ili povucite tačku na mjesto nekretnine.")}</p>
    </div>
  );
}

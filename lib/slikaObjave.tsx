/* eslint-disable @next/next/no-img-element -- slika se crta u next/og (Satori), ne u pregledniku */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ReactNode } from "react";
import { ImageResponse } from "next/og";
import { FORMATI, type Logo, type ZahtjevSlike } from "@/lib/objave";
import { PHOTO_SRC, SVG_PHOTOS, type PhotoKey } from "@/lib/photos";

/**
 * Slika oglasa za društvene mreže, crta se na serveru (next/og, bez vanjskih servisa), u bojama Kvadratora.
 * Pet gotovih predložaka i vlastiti predložak (pozadinska slika korisnika), za pet formata mreža.
 * Logo: firma s paketom ima svoj logo na istaknutom mjestu, a logo Kvadratora diskretno u donjem desnom uglu;
 * bez loga firme (privatna lica, besplatni korisnici) istaknut je logo Kvadratora.
 */

const NAVY = "#003366";
const SUN = "#ffc93c";
const MUTED = "#4a5f75";
/** Omjer širine i visine loga Kvadratora (public/logo.svg). */
const KV_OMJER = 392.36 / 83.46;

async function slikaSrc(k: PhotoKey) {
  const svg = SVG_PHOTOS[k];
  if (svg) return svg;
  const put = PHOTO_SRC[k] ?? PHOTO_SRC.glavna!;
  const b = await readFile(join(process.cwd(), "public", put));
  return `data:image/jpeg;base64,${b.toString("base64")}`;
}

let kvLogo: string | null = null;
async function kvadratorLogo() {
  kvLogo ??= `data:image/svg+xml;base64,${(await readFile(join(process.cwd(), "public", "logo.svg"))).toString("base64")}`;
  return kvLogo;
}

/** Skraćuje predug naslov da stane u dva-tri reda. */
const skrati = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

export async function slikaObjave(z: ZahtjevSlike) {
  const { width: w, height: h } = FORMATI[z.format];
  const u = Math.min(w, h) / 100;
  const hor = w / h > 1.2;
  const [foto, kv] = await Promise.all([slikaSrc(z.foto), kvadratorLogo()]);
  const firmin: Logo | null = z.logo?.src ? z.logo : null;
  const glavni: Logo = firmin ?? { src: kv, omjer: KV_OMJER };

  /** Glavni logo u zadanoj visini, ali ne širi od maxW (široki logotipi se smanje). */
  const logo = (visina: number, maxW: number) => {
    let lh = visina;
    let lw = visina * glavni.omjer;
    if (lw > maxW) [lw, lh] = [maxW, maxW / glavni.omjer];
    return <img src={glavni.src} alt="" width={lw} height={lh} />;
  };
  /** Logo na bijeloj pločici (za tamne i fotografske podloge). */
  const logoPlocica = (visina: number, maxW: number) => (
    <div style={{ display: "flex", alignSelf: "flex-start", background: "#ffffff", padding: `${1.4 * u}px ${2 * u}px` }}>{logo(visina, maxW)}</div>
  );
  const oznaka = (vel: number) =>
    z.oznaka ? <div style={{ display: "flex", alignSelf: "flex-start", background: SUN, color: NAVY, fontSize: vel, padding: `${0.5 * vel}px ${0.8 * vel}px` }}>{z.oznaka}</div> : null;
  const cijena = (vel: number, bg = NAVY, boja = "#ffffff") => (
    <div style={{ display: "flex", alignSelf: "flex-start", background: bg, color: boja, fontSize: vel, padding: `${0.3 * vel}px ${0.55 * vel}px` }}>{z.cijena}</div>
  );
  const naslov = (vel: number, boja: string, n = 60, centar = false) => (
    <div style={{ display: "flex", fontSize: vel, lineHeight: 1.12, color: boja, textAlign: centar ? "center" : "left", justifyContent: centar ? "center" : "flex-start" }}>{skrati(z.naslov, n)}</div>
  );
  const mjesto = (vel: number, boja: string) => (z.mjesto ? <div style={{ display: "flex", fontSize: vel, color: boja }}>{z.mjesto}</div> : null);
  const slika = (sw: number, sh: number, src = foto) => <img src={src} alt="" width={sw} height={sh} style={{ objectFit: "cover" }} />;

  let sadrzaj: ReactNode;
  switch (z.predlozak) {
    // ---------------------------------------------------------------------------------------------------------
    case "puna":
      sadrzaj = (
        <>
          <div style={{ position: "absolute", top: 0, left: 0, width: w, height: h, display: "flex" }}>{slika(w, h)}</div>
          <div style={{ position: "absolute", top: 0, left: 0, width: w, height: h, display: "flex", backgroundImage: "linear-gradient(to bottom, rgba(0,51,102,0) 35%, rgba(0,51,102,0.92) 100%)" }} />
          <div style={{ position: "absolute", top: 4 * u, left: 4 * u, display: "flex" }}>{logoPlocica(6 * u, 30 * u)}</div>
          <div style={{ position: "absolute", left: 5 * u, bottom: 5 * u, width: hor ? w * 0.62 : w - 10 * u, display: "flex", flexDirection: "column", gap: 1.8 * u }}>
            {oznaka(3 * u)}
            {naslov(hor ? 6.6 * u : 7 * u, "#ffffff")}
            {mjesto(3.6 * u, "rgba(255,255,255,0.85)")}
            {cijena(5.6 * u, SUN, NAVY)}
          </div>
        </>
      );
      break;

    // ---------------------------------------------------------------------------------------------------------
    case "okvir": {
      const pad = 3 * u;
      const gap = 1.5 * u;
      const zaglavlje = 13 * u;
      const podnozje = hor ? 20 * u : 22 * u;
      const fotoH = h - 2 * pad - zaglavlje - podnozje - 2 * gap;
      sadrzaj = (
        <div style={{ display: "flex", flexDirection: "column", width: w, height: h, background: NAVY, padding: pad, gap }}>
          <div style={{ display: "flex", height: zaglavlje, background: "#ffffff", alignItems: "center", justifyContent: "space-between", padding: `0 ${3 * u}px` }}>
            {logo(6.5 * u, w * 0.4)}
            {cijena(5 * u)}
          </div>
          <div style={{ display: "flex", position: "relative", height: fotoH }}>
            {slika(w - 2 * pad, fotoH)}
            <div style={{ position: "absolute", top: 2.5 * u, left: 2.5 * u, display: "flex" }}>{oznaka(3 * u)}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: podnozje, gap: 1.2 * u, paddingRight: 22 * u }}>
            {naslov(hor ? 5.6 * u : 6 * u, "#ffffff", 70)}
            {mjesto(3.4 * u, "rgba(255,255,255,0.8)")}
          </div>
        </div>
      );
      break;
    }

    // ---------------------------------------------------------------------------------------------------------
    case "cijena":
      sadrzaj = (
        <>
          <div style={{ position: "absolute", top: 0, left: 0, width: w, height: h, display: "flex" }}>{slika(w, h)}</div>
          <div style={{ position: "absolute", top: 4 * u, left: 4 * u, display: "flex" }}>{logoPlocica(6 * u, 30 * u)}</div>
          <div style={{ position: "absolute", left: 0, bottom: 0, width: w, display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", width: w, paddingLeft: 5 * u }}>
              <div style={{ display: "flex", flexDirection: "column", flexShrink: 0, background: SUN, color: NAVY, padding: `${2 * u}px ${3 * u}px`, gap: 0.6 * u }}>
                <div style={{ display: "flex", fontSize: 3 * u, whiteSpace: "nowrap" }}>{z.oznaka}</div>
                <div style={{ display: "flex", fontSize: hor ? 9 * u : 10 * u, lineHeight: 1, whiteSpace: "nowrap" }}>{z.cijena}</div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", width: w, background: NAVY, padding: `${3 * u}px ${24 * u}px ${3.5 * u}px ${5 * u}px`, gap: 1 * u }}>
              {naslov(hor ? 5 * u : 5.6 * u, "#ffffff", 70)}
              {mjesto(3.2 * u, "rgba(255,255,255,0.8)")}
            </div>
          </div>
        </>
      );
      break;

    // ---------------------------------------------------------------------------------------------------------
    case "minimal": {
      const bg = "#eaf4fb";
      if (hor) {
        const pad = 5 * u;
        const fw = w * 0.5;
        sadrzaj = (
          <div style={{ display: "flex", width: w, height: h, background: bg, padding: pad, gap: 5 * u }}>
            <div style={{ display: "flex", border: `${0.6 * u}px solid ${NAVY}` }}>{slika(fw - 1.2 * u, h - 2 * pad - 1.2 * u)}</div>
            <div style={{ display: "flex", flexDirection: "column", flex: 1, alignItems: "center", justifyContent: "center", gap: 2.2 * u }}>
              {logo(6.5 * u, w * 0.3)}
              {naslov(5.6 * u, NAVY, 60, true)}
              {mjesto(3.4 * u, MUTED)}
              <div style={{ display: "flex", fontSize: 7 * u, color: NAVY }}>{z.cijena}</div>
              <div style={{ display: "flex", fontSize: 3 * u, color: MUTED }}>{z.oznaka}</div>
            </div>
          </div>
        );
      } else {
        const pad = 6 * u;
        const fh = h * 0.48;
        sadrzaj = (
          <div style={{ display: "flex", flexDirection: "column", width: w, height: h, background: bg, padding: pad, alignItems: "center", gap: 3 * u }}>
            {logo(7 * u, w * 0.5)}
            <div style={{ display: "flex", border: `${0.6 * u}px solid ${NAVY}` }}>{slika(w - 2 * pad - 1.2 * u, fh)}</div>
            <div style={{ display: "flex", fontSize: 3.2 * u, color: MUTED }}>{z.oznaka}</div>
            {naslov(6.4 * u, NAVY, 60, true)}
            {mjesto(3.8 * u, MUTED)}
            <div style={{ display: "flex", fontSize: 8 * u, color: NAVY }}>{z.cijena}</div>
          </div>
        );
      }
      break;
    }

    // ---------------------------------------------------------------------------------------------------------
    case "vlastiti": {
      const v = z.vlastiti!;
      const pad = 5 * u;
      const tamna = v.podloga === "tamna";
      const svijetla = v.podloga === "svijetla";
      const boja = svijetla ? NAVY : "#ffffff";
      const sjena = v.podloga === "bez" ? "0 2px 12px rgba(0,0,0,0.65)" : undefined;
      const blok = (sirina: number) => (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: sirina,
            gap: 1.8 * u,
            padding: v.podloga === "bez" ? 0 : 3.5 * u,
            background: tamna ? "rgba(0,51,102,0.86)" : svijetla ? "rgba(255,255,255,0.9)" : "transparent",
            ...(sjena ? { textShadow: sjena } : {}),
          }}
        >
          {logoPlocica(5.5 * u, sirina * 0.6)}
          {naslov(hor ? 5.6 * u : 6.4 * u, boja, 70)}
          {mjesto(3.4 * u, boja)}
          {cijena(5.2 * u, SUN, NAVY)}
        </div>
      );
      const poravnanje = v.polozaj === "gore" ? "flex-start" : v.polozaj === "centar" ? "center" : "flex-end";
      let raspored: ReactNode;
      if (!v.sFotografijom) {
        raspored = (
          <div style={{ position: "absolute", top: 0, left: 0, width: w, height: h, display: "flex", flexDirection: "column", justifyContent: poravnanje, padding: pad }}>
            {blok(hor ? w * 0.55 : w - 2 * pad)}
          </div>
        );
      } else if (hor) {
        const fw = w * 0.44;
        raspored = (
          <div style={{ position: "absolute", top: 0, left: 0, width: w, height: h, display: "flex", padding: pad, gap: 4 * u }}>
            <div style={{ display: "flex", border: `${0.5 * u}px solid #ffffff` }}>{slika(fw, h - 2 * pad - u)}</div>
            <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: poravnanje }}>{blok(w - fw - 2 * pad - 5 * u)}</div>
          </div>
        );
      } else {
        const fh = h * 0.4;
        const fotoBlok = <div style={{ display: "flex", border: `${0.5 * u}px solid #ffffff` }}>{slika(w - 2 * pad - u, fh)}</div>;
        raspored = (
          <div style={{ position: "absolute", top: 0, left: 0, width: w, height: h, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: pad, gap: 3 * u }}>
            {v.polozaj === "gore" ? blok(w - 2 * pad) : fotoBlok}
            {v.polozaj === "gore" ? fotoBlok : blok(w - 2 * pad)}
          </div>
        );
      }
      sadrzaj = (
        <>
          <div style={{ position: "absolute", top: 0, left: 0, width: w, height: h, display: "flex" }}>{slika(w, h, v.slika)}</div>
          {raspored}
        </>
      );
      break;
    }

    // ---------------------------------------------------------------------------------------------------------
    default: {
      // klasični
      if (hor) {
        const fw = Math.round(w * 0.58);
        sadrzaj = (
          <div style={{ display: "flex", width: w, height: h, background: "#ffffff" }}>
            {slika(fw, h)}
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: w - fw, padding: `${7 * u}px ${6 * u}px ${6 * u}px` }}>
              {logo(8 * u, (w - fw) * 0.75)}
              <div style={{ display: "flex", flexDirection: "column", gap: 2.4 * u }}>
                {oznaka(3.8 * u)}
                {naslov(6.8 * u, NAVY, 54)}
                {mjesto(4 * u, MUTED)}
              </div>
              {cijena(6 * u)}
            </div>
          </div>
        );
      } else {
        const fh = Math.round(h * (z.format === "prica" ? 0.58 : 0.62));
        sadrzaj = (
          <div style={{ display: "flex", flexDirection: "column", width: w, height: h, background: "#ffffff" }}>
            <div style={{ display: "flex", position: "relative" }}>
              {slika(w, fh)}
              <div style={{ position: "absolute", top: 4 * u, left: 4 * u, display: "flex" }}>{oznaka(3.4 * u)}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "space-between", padding: `${4.5 * u}px ${5.5 * u}px ${5 * u}px` }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 1.6 * u }}>
                {logo(6.5 * u, w * 0.45)}
                <div style={{ display: "flex", height: 1.2 * u }} />
                {naslov(5.6 * u, NAVY, 60)}
                {mjesto(3.4 * u, MUTED)}
              </div>
              {cijena(5.2 * u)}
            </div>
          </div>
        );
      }
    }
  }

  return new ImageResponse(
    (
      <div style={{ width: w, height: h, display: "flex", position: "relative", background: "#ffffff", overflow: "hidden" }}>
        {sadrzaj}
        {/* firma sa svojim logom: logo Kvadratora diskretno i poluprozirno u donjem desnom uglu */}
        {firmin && (
          <div style={{ position: "absolute", right: 2.2 * u, bottom: 2.2 * u, display: "flex", background: "rgba(255,255,255,0.55)", padding: `${0.7 * u}px ${1.1 * u}px`, opacity: 0.8 }}>
            <img src={kv} alt="" width={3 * u * KV_OMJER} height={3 * u} />
          </div>
        )}
      </div>
    ),
    { width: w, height: h },
  );
}

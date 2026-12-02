"use client";

import {
  obradiLead,
  type DemoOglas,
  type Korisnik,
  type StatusLeada,
} from "@/lib/auth/demo";
import type { Stanje } from "@/lib/auth/useNalog";
import { rastavi } from "@/lib/korisnici";
import { DemoNapomena, Kartica, selectCls } from "./ui";

import { T, TF, TX } from "@/components/T";
import { useTr } from "@/lib/useTrziste";
type Mreza = "facebook" | "instagram";
const MREZE: Record<Mreza, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
};
const STATUSI: Record<StatusLeada, string> = {
  novi: "Novi",
  kontaktiran: "Kontaktiran",
  zatvoren: "Zatvoren",
};

const IMENA = [
  "Adnan Mujić",
  "Ivana Kovačević",
  "Marko Jurić",
  "Lejla Hasić",
  "Emir Delić",
  "Sanja Petrović",
  "Haris Begović",
  "Ana Marić",
  "Dženan Alić",
  "Maja Babić",
  "Kenan Hodžić",
  "Nina Pavlović",
];
const PORUKE = [
  "Da li je nekretnina još dostupna?",
  "Možemo li dogovoriti razgledanje ovu sedmicu?",
  "Kolika je konačna cijena, ima li prostora za dogovor?",
  "Zanima me da li je moguća kupovina kreditom.",
  "Koliki su mjesečni troškovi?",
  "Ima li parking ili garažu?",
];

function hash(s: string) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

type Lead = {
  id: string;
  ime: string;
  mreza: Mreza;
  oglas: DemoOglas;
  poruka: string;
  prije: number;
};

/** Demo upiti s društvenih mreža: po jedan za otprilike svaki drugi oglas firme, uvijek isti za isti oglas. */
function leadovi(oglasi: DemoOglas[]): Lead[] {
  return oglasi
    .filter((o) => hash(o.id) % 2 === 0 || jeNajnoviji(o, oglasi))
    .map((o) => {
      const h = hash(o.id + "lead");
      return {
        id: `lead-${o.id}`,
        ime: IMENA[h % IMENA.length],
        mreza: (h % 3 === 0 ? "instagram" : "facebook") as Mreza,
        oglas: o,
        poruka: PORUKE[(h >>> 4) % PORUKE.length],
        prije: (h >>> 8) % 9,
      };
    })
    .sort((a, b) => a.prije - b.prije);
}
const jeNajnoviji = (o: DemoOglas, sve: DemoOglas[]) => sve[0]?.id === o.id;

const dana = (n: number) =>
  n === 0 ? "danas" : n === 1 ? "jučer" : `prije ${n} dana`;

/** Marketing → Društvene mreže: upiti s Facebooka/Instagrama (dodjela agentu, status). Objave su u ObjaveMreze.tsx. */
export function DrustveneMreze({
  s,
  k,
  oglasi,
}: {
  s: Stanje;
  k: Korisnik;
  oglasi: DemoOglas[];
}) {
  const tj = useTr();
  const lista = leadovi(oglasi);
  const obrada = s.baza.leadovi ?? {};
  const agenti = s.baza.korisnici.filter(
    (x) => x.firmaId === k.firmaId && rastavi(x.sifra)?.uloga === 3,
  );
  const novih = lista.filter(
    (l) => (obrada[l.id]?.status ?? "novi") === "novi",
  ).length;

  return (
    <Kartica naslov="Upiti s društvenih mreža">
      <p className="m-0 text-[15px] text-muted">
        <T>Upiti koji stižu iz Facebook i Instagram oglasa. Dodijelite ih agentu i pratite status.</T> <T>Novih</T>:{" "}
        <strong className="text-navy">{novih}</strong>
      </p>
      {lista.length === 0 ? (
        <p className="m-0 text-muted"><T>Još nema upita.</T></p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse">
            <thead>
              <tr>
                {["Osoba", "Oglas i poruka", "Agent", "Status"].map((h) => (
                  <th
                    key={h}
                    className="border-b border-sky px-3 py-2.5 text-left text-[13px] font-bold uppercase tracking-wide text-muted"
                  >
                    <TX>{h}</TX>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lista.map((l) => {
                const ob = obrada[l.id] ?? {
                  status: "novi" as StatusLeada,
                  agentId: null,
                };
                return (
                  <tr
                    key={l.id}
                    className={ob.status === "novi" ? "bg-ice" : undefined}
                  >
                    <td className="border-b border-line-soft px-3 py-2.5 align-top text-[14px]">
                      <span className="block font-bold"><TX>{l.ime}</TX></span>
                      <span className="block text-[13px] text-muted">
                        {MREZE[l.mreza]} · <TX>{dana(l.prije)}</TX>
                      </span>
                    </td>
                    <td className="border-b border-line-soft px-3 py-2.5 align-top text-[14px]">
                      <span className="block"><TX>{l.oglas.naslov}</TX></span>
                      <span className="block text-[13px] text-muted">
                        „{l.poruka}”
                      </span>
                    </td>
                    <td className="border-b border-line-soft px-3 py-2.5 align-top">
                      <label htmlFor={`la-${l.id}`} className="sr-only">
                        <TF s="Agent za upit od {a}" v={{ a: l.ime }} />
                      </label>
                      <select
                        id={`la-${l.id}`}
                        className={`${selectCls} max-w-[200px]`}
                        value={ob.agentId ?? ""}
                        onChange={(e) =>
                          obradiLead(l.id, { agentId: e.target.value || null })
                        }
                      >
                        <option value="">{tj("Nije dodijeljen")}</option>
                        {agenti.map((a) => (
                          <option key={a.id} value={a.id}>
                            {tj(String(a.ime))}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="border-b border-line-soft px-3 py-2.5 align-top">
                      <label htmlFor={`ls-${l.id}`} className="sr-only">
                        <TF s="Status upita od {a}" v={{ a: l.ime }} />
                      </label>
                      <select
                        id={`ls-${l.id}`}
                        className={selectCls}
                        value={ob.status}
                        onChange={(e) =>
                          obradiLead(l.id, {
                            status: e.target.value as StatusLeada,
                          })
                        }
                      >
                        {(Object.keys(STATUSI) as StatusLeada[]).map((x) => (
                          <option key={x} value={x}>
                            {tj(String(STATUSI[x]))}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <DemoNapomena>
        <T>Demo: upiti su primjer. U pravoj verziji stižu iz Meta Lead Ads (Facebook i Instagram) preko povezanog naloga firme.</T>
      </DemoNapomena>
    </Kartica>
  );
}

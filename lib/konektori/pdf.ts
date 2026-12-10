import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";

/*
 * Čitanje PDF-a oglasa javne prodaje (porezne uprave, sudovi…): Claude čita PDF (i skenirane) i vraća samo
 * nepokretnu imovinu sa suštinskim podacima. Pravilo za sve konektore: na stranici se prikazuju samo nekretnine.
 * Radi samo kad je postavljen ANTHROPIC_API_KEY (svaki PDF se obrađuje jednom, rezultat ide u arhivu).
 */
export const citanjePdfUkljuceno = () => Boolean(process.env.ANTHROPIC_API_KEY);

export const VRSTE_NEKRETNINA = [
  "Stan",
  "Kuća",
  "Vikendica",
  "Poslovni prostor",
  "Poslovna zgrada",
  "Hala",
  "Skladište",
  "Garaža",
  "Građevinsko zemljište",
  "Poljoprivredno zemljište",
  "Zemljište",
  "Objekat",
] as const;

const Nekretnina = z.object({
  vrsta: z.enum(VRSTE_NEKRETNINA).describe("Vrsta nekretnine."),
  mjesto: z.string().describe("Grad ili naselje gdje se nekretnina nalazi, u nominativu (npr. Bugojno, Kakanj, Banja Luka)."),
  mjesto_lokativ: z.string().describe("Isto mjesto u lokativu, bez prijedloga (Bugojnu, Kaknju, Ilijašu, Banjoj Luci)."),
  adresa: z.string().nullable().describe("Ulica i broj ili lokalitet, ako su navedeni."),
  povrsina_m2: z.number().nullable().describe("Površina u m² (za više dijelova iste nekretnine zbir), ako je navedena."),
  cijena_km: z.number().nullable().describe("Početna ili najniža cijena u KM, ako je navedena."),
  opis: z.string().describe("Jedna do dvije rečenice na bosanskom: šta se prodaje, površina, udio, k.č. ili ZK uložak ako su bitni."),
});

const Izvuceno = z.object({
  ponisten: z.boolean().describe("true ako je ovo obavijest o poništenju ili odgodi prodaje."),
  tip_prodaje: z.enum(["Aukcija", "Direktna prodaja", "Licitacija", "Javno nadmetanje", "Prikupljanje ponuda"]).nullable(),
  datum_prodaje: z.string().nullable().describe("Datum održavanja prodaje ili roka za ponude, u obliku DD.MM.YYYY."),
  nekretnine: z.array(Nekretnina).describe("Samo nepokretna imovina; prazno ako je u oglasu samo pokretna imovina."),
});

export type IzvucenoIzPdf = z.infer<typeof Izvuceno>;

const UPUTA = `Čitaš službene oglase o prinudnoj, sudskoj ili javnoj prodaji imovine u BiH i regiji, za oglasnik nekretnina.
Izdvoji SAMO nepokretnu imovinu: stanove, kuće, poslovne prostore i zgrade, hale, skladišta, garaže, zemljišta, objekte.
Pokretnu imovinu (vozila, mašine, oprema, roba, namještaj, alat) potpuno izostavi.
Jedan zapis je jedna nekretnina, ili jedna grupa koja se prodaje zajedno (npr. kuća s dvorištem, više parcela u istoj grupi).
Mjesto je naselje ili grad gdje se nekretnina nalazi (iz lokaliteta, adrese ili katastarske općine), ne sjedište poreznog ureda ni dužnika, osim ako drugog podatka nema.
Ne izmišljaj podatke kojih nema u oglasu: tada stavi null.`;

/** Preuzima PDF i izdvaja nekretnine. Baca grešku kad PDF nije dostupan ili obrada ne uspije. */
export async function procitajPdf(link: string): Promise<IzvucenoIzPdf> {
  const r = await fetch(link, { signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error(`PDF nije dostupan (HTTP ${r.status})`);
  const data = Buffer.from(await r.arrayBuffer()).toString("base64");

  const client = new Anthropic();
  const odgovor = await client.beta.messages.parse({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    // ako model odbije zahtjev, API ga ponovi na zamjenskom modelu
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: "medium", format: betaZodOutputFormat(Izvuceno) },
    system: UPUTA,
    messages: [
      {
        role: "user",
        content: [
          { type: "document", source: { type: "base64", media_type: "application/pdf", data } },
          { type: "text", text: "Izdvoji nekretnine iz ovog oglasa." },
        ],
      },
    ],
  });
  if (odgovor.stop_reason === "refusal") throw new Error("Obrada PDF-a odbijena");
  if (odgovor.stop_reason === "max_tokens") throw new Error("Oglas je predugačak za jednu obradu");
  if (!odgovor.parsed_output) throw new Error("Odgovor nije u očekivanom obliku");
  return odgovor.parsed_output;
}

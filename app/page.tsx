import { CtaBanner } from "@/components/home/CtaBanner";
import { FeaturedListings } from "@/components/home/FeaturedListings";
import { HomeSearch } from "@/components/home/HomeSearch";
import { KvadratorTV } from "@/components/home/KvadratorTV";
import { Projects } from "@/components/home/Projects";
import { Regions } from "@/components/home/Regions";
import { Steps } from "@/components/home/Steps";
import { HomeFooter } from "@/components/layout/HomeFooter";
import { HomeHeader } from "@/components/layout/HomeHeader";

export default function Home() {
  return (
    <div className="bg-white text-navy">
      <HomeHeader />
      <HomeSearch />
      <Projects />
      <FeaturedListings />
      <Steps
        wide
        photo="glavna"
        photoAlt="Svijetao dnevni boravak"
        intro="Obrazac se prilagođava kategoriji – prikazuju se samo polja koja vrijede za vašu nekretninu."
        steps={[
          { title: "Odaberite kategoriju i osnovne podatke", text: "Vrsta oglasa, cijena, površina i lokacija s pinom na mapi." },
          { title: "Dodajte detalje i dokumente", text: "Atributi za vašu kategoriju, fotografije, tlocrt i dokumenti (ZK izvadak, energetski certifikat, dozvole)." },
          { title: "Objavite i primajte upite", text: "Poruke stižu preko platforme, a status oglasa mijenjate u rezerviran ili prodan." },
        ]}
      />
      <Regions />
      <KvadratorTV />
      <CtaBanner
        wide
        title="Imate nekretninu za prodaju ili najam?"
        text="Objavite oglas besplatno i dođite do kupaca i zakupaca u cijeloj regiji."
        photo="spavaca"
        photoAlt="Spavaća soba"
      />
      <HomeFooter />
    </div>
  );
}

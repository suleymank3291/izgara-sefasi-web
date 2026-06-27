import Navbar                from "@/components/Navbar";
import Hero                  from "@/components/Hero";
import Karsilama             from "@/components/Karsilama";
import UrunKategorileri     from "@/components/sections/UrunKategorileri";
import DogalTazeLezzetli     from "@/components/sections/DogalTazeLezzetli";
import LezzetBekliyor        from "@/components/sections/LezzetBekliyor";
import SosyalMedya           from "@/components/SosyalMedya";
import MusteriYorumlari      from "@/components/MusteriYorumlari";
import Footer                from "@/components/Footer";

export default function AnaSayfa() {
  return (
    <>
      <Navbar />
      <Hero />
      <Karsilama />
      <UrunKategorileri />
      <DogalTazeLezzetli />
      <LezzetBekliyor />
      <SosyalMedya />
      <MusteriYorumlari />
      <Footer />
    </>
  );
}

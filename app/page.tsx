import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import BestSellers from "@/components/BestSellers";
import TrendingCategories from "@/components/TrendingCategories";
import NewArrivals from "@/components/NewArrivals";
import Joggers from "@/components/Joggers";
import OversizedTeesHaul from "@/components/OversizedTeesHaul";
import PantsCargos from "@/components/PantsCargos";
import WardrobeEssentials from "@/components/WardrobeEssentials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <HeroBanner />
      <BestSellers />
      <TrendingCategories />
      <NewArrivals />
      <Joggers />
      <OversizedTeesHaul />
      <PantsCargos />
      <WardrobeEssentials />
      <Footer />
    </main>
  );
}

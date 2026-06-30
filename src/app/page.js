import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import TrendyPlants from "@/components/TrendyPlants";
import TopSellingPlants from "@/components/TopSellingPlants";
import CustomerReviews from "@/components/CustomerReviews";
import O2Plants from "@/components/O2Plants";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroBanner />
      <TrendyPlants />
      <TopSellingPlants />
      <CustomerReviews />
      <O2Plants />
      <Footer />
    </main>
  );
}

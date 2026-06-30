import { topSellingPlants } from "@/data/content";
import PlantCard from "./PlantCard";
import SectionTitle from "./SectionTitle";

export default function TopSellingPlants() {
  return (
    <section id="shop" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SectionTitle title="Our Top Selling Plants" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {topSellingPlants.map((plant) => (
          <PlantCard key={plant.id} {...plant} />
        ))}
      </div>
    </section>
  );
}

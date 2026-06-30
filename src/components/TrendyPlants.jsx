import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { trendyPlants } from "@/data/content";
import SectionTitle from "./SectionTitle";
import Button from "./Button";

export default function TrendyPlants() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <SectionTitle title="Our Trendy plants" />
      <div className="flex flex-col gap-6">
        {trendyPlants.map((plant) => (
          <div
            key={plant.id}
            className="relative flex flex-col sm:flex-row items-center bg-forest-900/60 border border-cream/10 rounded-xl2 overflow-hidden min-h-[14rem]"
          >
            {plant.imagePosition === "left" && (
              <div className="relative w-full sm:w-1/3 h-56 sm:h-[14rem] shrink-0">
                <Image
                  src={plant.image}
                  alt={plant.title}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}

            <div className="flex flex-col gap-3 p-6 sm:p-10 flex-1">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-cream">
                {plant.title}
              </h3>
              <p className="text-cream/60 text-sm font-body max-w-md">
                {plant.description}
              </p>
              <p className="font-display text-xl font-semibold text-cream mt-1">
                Rs. {plant.price}/-
              </p>
              <div className="flex items-center gap-3 mt-1">
                <Button variant="outline" size="sm">
                  Explore
                </Button>
                <Button variant="icon" aria-label={`Add ${plant.title} to cart`}>
                  <ShoppingBag size={16} />
                </Button>
              </div>
            </div>

            {plant.imagePosition === "right" && (
              <div className="relative w-full sm:w-1/3 h-56 sm:h-[14rem] shrink-0">
                <Image
                  src={plant.image}
                  alt={plant.title}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

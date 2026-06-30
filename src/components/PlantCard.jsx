import Image from "next/image";
import { ShoppingBag } from "lucide-react";

export default function PlantCard({ name, description, price, image }) {
  return (
    <article className="group flex flex-col bg-forest-900/50 border border-cream/10 rounded-xl2 overflow-hidden transition-all duration-300 hover:border-cream/25 hover:-translate-y-1">
      <div className="relative h-40 sm:h-48 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col gap-2 p-4">
        <h3 className="font-display text-base sm:text-lg font-semibold text-cream">
          {name}
        </h3>
        <p className="text-cream/55 text-xs leading-relaxed font-body line-clamp-3">
          {description}
        </p>
        <div className="flex items-center justify-between mt-1">
          <span className="font-display font-semibold text-cream">
            Rs. {price}/-
          </span>
          <button
            aria-label={`Add ${name} to cart`}
            className="p-2 rounded-full border border-cream/30 text-cream/80 hover:text-cream hover:border-cream/60 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
          >
            <ShoppingBag size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}

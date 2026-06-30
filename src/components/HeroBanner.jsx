import Image from "next/image";
import { Play, Star, ChevronRight } from "lucide-react";
import { heroFeatured, testimonialHighlight } from "@/data/content";
import Button from "./Button";

export default function HeroBanner() {
  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16">
      {/* Background bush image */}
      <div className="absolute inset-x-4 sm:inset-x-6 lg:inset-x-8 top-24 h-[26rem] sm:h-[30rem] rounded-xl2 overflow-hidden -z-10">
        <Image
          src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1400&auto=format&fit=crop"
          alt="A lush, dense green shrub"
          fill
          sizes="100vw"
          className="object-cover brightness-[0.65]"
          priority
        />
      </div>

      <div className="relative grid lg:grid-cols-[1.2fr_0.8fr] gap-8">
        {/* Left: heading */}
        <div className="flex flex-col gap-4 pt-6">
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-cream leading-[0.95]">
            Earth&apos;s Exhale
          </h1>
          <p className="text-cream/70 text-sm sm:text-base max-w-md font-body">
            &quot;Earth Exhale&quot; symbolizes the purity and vitality of the
            Earth&apos;s natural environment and its essential role in
            sustaining life.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <Button variant="solid" size="md">
              Buy Now
            </Button>
            <button className="flex items-center gap-2 text-cream/80 hover:text-cream text-sm font-body focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded-full">
              <span className="flex items-center justify-center w-9 h-9 rounded-full border border-cream/40">
                <Play size={14} className="fill-cream text-cream ml-0.5" />
              </span>
              Live Demo...
            </button>
          </div>
        </div>

        {/* Right: floating featured product card */}
        <div className="hidden lg:block">
          <div className="bg-forest-900/70 backdrop-blur-md border border-cream/10 rounded-xl2 p-5 max-w-xs ml-auto shadow-card">
            <div className="relative h-44 rounded-xl overflow-hidden mb-4 bg-forest-800">
              <Image
                src={heroFeatured.image}
                alt={heroFeatured.name}
                fill
                sizes="320px"
                className="object-cover"
              />
            </div>
            <p className="text-cream/60 text-xs font-body">{heroFeatured.category}</p>
            <div className="flex items-center justify-between mt-1">
              <h3 className="font-display text-lg text-cream">{heroFeatured.name}</h3>
              <ChevronRight size={18} className="text-cream/60" />
            </div>
            <Button variant="outline" size="sm" className="w-full mt-3">
              Buy Now
            </Button>
            <div className="flex items-center justify-center gap-1.5 mt-4">
              <span className="w-4 h-1 rounded-full bg-cream/70" />
              <span className="w-1.5 h-1 rounded-full bg-cream/30" />
              <span className="w-1.5 h-1 rounded-full bg-cream/30" />
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial floating card */}
      <div className="relative lg:absolute lg:bottom-10 lg:left-8 mt-6 lg:mt-0 max-w-xs">
        <div className="bg-forest-900/70 backdrop-blur-md border border-cream/10 rounded-xl2 p-5 shadow-card">
          <div className="flex items-center gap-3 mb-2">
            <div className="relative w-9 h-9 rounded-full overflow-hidden shrink-0">
              <Image
                src={testimonialHighlight.avatar}
                alt={testimonialHighlight.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-cream text-sm font-semibold font-body">
                {testimonialHighlight.name}
              </p>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={11}
                    className={
                      i < testimonialHighlight.rating
                        ? "fill-gold text-gold"
                        : "text-cream/20"
                    }
                  />
                ))}
              </div>
            </div>
          </div>
          <p className="text-cream/70 text-xs leading-relaxed font-body">
            {testimonialHighlight.quote}
          </p>
        </div>
      </div>
    </section>
  );
}

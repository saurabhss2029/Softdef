"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { o2Plants } from "@/data/content";
import SectionTitle from "./SectionTitle";
import Button from "./Button";

export default function O2Plants() {
  const [index, setIndex] = useState(0);
  const total = o2Plants.length;
  const current = o2Plants[index];

  function prev() {
    setIndex((i) => (i - 1 + total) % total);
  }
  function next() {
    setIndex((i) => (i + 1) % total);
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SectionTitle title="Our Best o2" />

      <div className="relative grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-center bg-forest-900/50 border border-cream/10 rounded-xl2 overflow-hidden px-6 sm:px-10 py-10 lg:py-0 lg:min-h-[22rem]">
        <div className="relative h-56 lg:h-72 rounded-xl overflow-hidden order-1">
          <Image
            src={current.image}
            alt={current.name}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover transition-opacity duration-300"
          />
        </div>

        <div className="flex flex-col gap-4 order-2">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-cream leading-snug">
            We Have Small And Best O2 Plants Collection&apos;s
          </h3>
          <p className="text-cream/60 text-sm font-body max-w-md">
            Oxygen-producing plants, often referred to as &quot;O2 plants,&quot;
            are those that release oxygen into the atmosphere through the
            process of photosynthesis.
          </p>
          <p className="text-cream/60 text-sm font-body max-w-md">
            Many plants can help filter out pollutants and toxins from the
            air, such as formaldehyde, benzene, and trichloroethylene. This
            makes the air cleaner and healthier to breathe.
          </p>

          <div className="flex items-center gap-4 mt-2">
            <Button variant="outline" size="md">
              Explore
            </Button>
            <div className="flex items-center gap-3 text-cream/70 text-sm font-body">
              <button
                onClick={prev}
                aria-label="Previous plant"
                className="p-1.5 rounded-full border border-cream/30 hover:border-cream/60 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              >
                <ChevronLeft size={16} />
              </button>
              <span>
                {String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
              </span>
              <button
                onClick={next}
                aria-label="Next plant"
                className="p-1.5 rounded-full border border-cream/30 hover:border-cream/60 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-1.5 mt-6">
        {o2Plants.map((p, i) => (
          <button
            key={p.id}
            onClick={() => setIndex(i)}
            aria-label={`Show ${p.name}`}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-6 bg-cream/80" : "w-1.5 bg-cream/30"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

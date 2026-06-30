import Image from "next/image";
import { Star } from "lucide-react";

export default function TestimonialCard({ name, rating, quote, avatar }) {
  return (
    <article className="flex flex-col gap-3 bg-forest-900/50 border border-cream/10 rounded-xl2 p-6 h-full">
      <div className="flex items-center gap-3">
        <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0">
          <Image src={avatar} alt={name} fill className="object-cover" />
        </div>
        <div>
          <p className="font-semibold text-cream text-sm font-body">{name}</p>
          <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={12}
                className={i < rating ? "fill-gold text-gold" : "text-cream/20"}
              />
            ))}
          </div>
        </div>
      </div>
      <p className="text-cream/60 text-sm leading-relaxed font-body">{quote}</p>
    </article>
  );
}

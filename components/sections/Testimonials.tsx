"use client";

import { FaStar } from "react-icons/fa6";
import { testimonials } from "@/data/site";
import { useFadeInStagger } from "@/hooks/useFadeInStagger";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  const gridRef = useFadeInStagger<HTMLDivElement>();

  return (
    <section className="px-5 py-16 sm:px-10 sm:py-24">
      <SectionHeading kicker="Stories From Clients" />

      <div ref={gridRef} className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {testimonials.map((testimonial) => (
          <div key={testimonial.name} className="rounded-2xl border border-white/10 bg-panel p-8">
            <div className="flex gap-1 text-coral">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <FaStar key={i} size={14} />
              ))}
            </div>
            <p className="mt-4 text-lg leading-relaxed text-neutral-200">
              &ldquo;{testimonial.quote}&rdquo;
            </p>
            <div className="mt-6">
              <p className="font-semibold text-neutral-50">{testimonial.name}</p>
              <p className="text-sm text-neutral-500">{testimonial.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

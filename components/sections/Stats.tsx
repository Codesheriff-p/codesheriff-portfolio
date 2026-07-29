"use client";

import { metrics } from "@/data/site";
import { useFadeInStagger } from "@/hooks/useFadeInStagger";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Stats() {
  const gridRef = useFadeInStagger<HTMLDivElement>();

  return (
    <section className="px-5 py-16 sm:px-10 sm:py-24">
      <SectionHeading kicker="My Expertise In Numbers" />

      <div ref={gridRef} className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="rounded-2xl border border-white/10 bg-panel p-6">
            <strong className="font-display text-3xl sm:text-4xl">{metric.value}</strong>
            <p className="mt-2 text-sm text-neutral-400">{metric.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

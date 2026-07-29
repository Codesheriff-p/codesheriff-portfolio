"use client";

import { processSteps } from "@/data/site";
import { useFadeInStagger } from "@/hooks/useFadeInStagger";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Process() {
  const gridRef = useFadeInStagger<HTMLDivElement>();

  return (
    <section id="process" className="px-5 py-16 sm:px-10 sm:py-24">
      <SectionHeading kicker="How It Works" />

      <div ref={gridRef} className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step) => (
          <div key={step.step} className="rounded-2xl border border-white/10 bg-panel p-6">
            <span className="font-display text-sm text-coral">{step.step}</span>
            <h3 className="mt-4 font-display text-lg">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-400">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

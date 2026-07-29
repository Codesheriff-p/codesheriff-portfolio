"use client";

import { services } from "@/data/site";
import { useFadeInStagger } from "@/hooks/useFadeInStagger";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  const listRef = useFadeInStagger<HTMLDivElement>({ x: -24, stagger: 0.12 });

  return (
    <section id="services" className="px-5 py-16 sm:px-10 sm:py-24">
      <SectionHeading kicker="Pro Services" align="left" />

      <div ref={listRef} className="mt-12 divide-y divide-white/10 border-y border-white/10">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              key={service.title}
              className="grid grid-cols-1 gap-5 py-8 sm:grid-cols-[2.5rem_1fr_auto] sm:items-center sm:gap-8"
            >
              <span className="font-display text-sm text-neutral-500">
                {String(index + 1).padStart(2, "0")}.
              </span>
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-coral/25 to-white/5">
                  <Icon size={22} className="text-coral" />
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl">{service.title}</h3>
                  <p className="mt-1 max-w-md text-sm text-neutral-400">{service.description}</p>
                </div>
              </div>
              <ul className="grid gap-1.5 text-sm text-neutral-400 sm:text-right">
                {service.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

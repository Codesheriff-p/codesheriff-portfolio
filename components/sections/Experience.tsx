"use client";

import { experience } from "@/data/site";
import { useFadeInStagger } from "@/hooks/useFadeInStagger";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  const listRef = useFadeInStagger<HTMLDivElement>({ x: -24, stagger: 0.12 });

  return (
    <section id="experience" className="px-5 py-16 sm:px-10 sm:py-24">
      <SectionHeading kicker="Experience" align="left" />

      <div ref={listRef} className="mt-12 divide-y divide-white/10 border-y border-white/10">
        {experience.map((role) => (
          <div
            key={role.role}
            className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-[1fr_2fr] sm:gap-10"
          >
            <div>
              <span className="text-sm font-semibold text-coral">{role.period}</span>
              <h3 className="mt-1 font-display text-lg sm:text-xl">{role.role}</h3>
              <p className="mt-1 text-sm text-neutral-500">{role.company}</p>
            </div>
            <div>
              <p className="text-sm leading-relaxed text-neutral-400">{role.description}</p>
              <ul className="mt-3 grid gap-1.5 text-sm text-neutral-400">
                {role.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

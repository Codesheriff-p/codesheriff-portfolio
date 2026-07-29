"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { stacks } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Stacks() {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!gridRef.current) return;
      const items = gridRef.current.querySelectorAll("[data-stack-item]");
      gsap.from(items, {
        opacity: 0,
        scale: 0.85,
        duration: 0.5,
        stagger: 0.05,
        ease: "back.out(1.7)",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 85%",
          toggleActions: "play none none none"
        }
      });
    },
    { scope: gridRef }
  );

  return (
    <section id="stack" className="px-5 py-12 sm:px-10 sm:py-16" aria-label="Technology stack">
      <SectionHeading kicker="Tools & Technologies I Use" align="left" />

      <div className="mt-14 flex flex-wrap items-center justify-center gap-4" ref={gridRef}>
        {stacks.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.name}
              data-stack-item
              title={item.name}
              className="group flex h-16 w-16 items-center justify-center rounded-xl border border-white/10 bg-panel transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-110 hover:border-coral/40 hover:shadow-lg hover:shadow-coral/10"
            >
              <Icon
                size={22}
                className="text-neutral-300 transition-colors group-hover:text-coral"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}

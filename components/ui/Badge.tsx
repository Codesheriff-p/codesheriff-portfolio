"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { profile } from "@/data/site";
import { starGeometry } from "@/lib/star";

const face = starGeometry(300, 252, 168, 7);
const engraving = starGeometry(300, 226, 157, 7);

export function Badge() {
  const rootRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(rootRef.current, {
          rotation: -28,
          scale: 0.9,
          duration: 1.6,
          ease: "elastic.out(1, 0.55)",
        });
        gsap.to(starRef.current, {
          rotation: 360 / 7,
          ease: "none",
          scrollTrigger: { start: 0, end: () => window.innerHeight, scrub: 0.6 },
        });
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="relative aspect-square w-full">
      <svg
        ref={starRef}
        viewBox="18 18 564 564"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <g className="fill-brass">
          <polygon points={face.path} strokeLinejoin="round" strokeWidth="14" className="stroke-brass" />
          {face.tips.map((tip) => (
            <circle key={`${tip.x}-${tip.y}`} cx={tip.x} cy={tip.y} r="27" />
          ))}
        </g>
        <g className="fill-none stroke-ink" strokeWidth="2.5">
          <polygon points={engraving.path} strokeLinejoin="round" />
          {face.tips.map((tip) => (
            <circle key={`${tip.x}-${tip.y}`} cx={tip.x} cy={tip.y} r="15" />
          ))}
        </g>
      </svg>
      <div className="absolute inset-[23.9%] overflow-hidden rounded-full border-[3px] border-ink bg-wall">
        <Image
          src="/images/hero-portrait.jpg"
          alt={`Illustrated portrait of ${profile.name}`}
          fill
          priority
          sizes="(min-width: 1024px) 340px, 50vw"
          className="scale-[1.18] object-cover object-[50%_30%]"
        />
      </div>
    </div>
  );
}

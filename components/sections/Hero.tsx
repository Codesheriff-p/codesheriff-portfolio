"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { profile } from "@/data/site";
import { useLocalClock } from "@/hooks/useLocalClock";

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const time = useLocalClock();

  useGSAP(
    () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-hero-status]", { opacity: 0, y: 12, duration: 0.5 })
        .from("[data-hero-title]", { opacity: 0, y: 24, duration: 0.6 }, "-=0.25")
        .from("[data-hero-headline]", { opacity: 0, duration: 0.5 }, "-=0.3")
        .from("[data-hero-visual]", { opacity: 0, x: -80, duration: 0.7 }, "-=0.35");
    },
    { scope: rootRef }
  );

  return (
    <section id="top" ref={rootRef} className="px-5 pb-16 pt-28 sm:px-10 sm:pt-32">
      <div
        data-hero-status
        className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-500 sm:flex-row sm:items-center sm:justify-between"
      >
        <span className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-coral" />
          {profile.availability}
        </span>
        <span suppressHydrationWarning>
          {profile.timezone}
          {time ? ` · ${time}` : ""}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-12">
        <div>
          <h1
            data-hero-title
            className="font-display text-[2.6rem] leading-[0.86] tracking-tight sm:text-[4.6rem] lg:text-[6.4rem]"
          >
            {profile.name.toUpperCase()}
            <sup className="ml-1 text-[0.28em] align-super">®</sup>
          </h1>

          <p data-hero-headline className="mt-3 max-w-xl text-base text-neutral-400 sm:text-lg">
            {profile.headline}
          </p>
        </div>

        <div data-hero-visual className="flex flex-col items-start gap-4 lg:items-center">
          <div className="relative aspect-square w-full max-w-[340px] overflow-hidden rounded-full bg-coral sm:max-w-[420px] lg:max-w-[600px]">
            <Image
              src="/images/hero-portrait.jpg"
              alt={`${profile.name}, ${profile.role}`}
              fill
              priority
              sizes="(min-width: 1024px) 600px, (min-width: 640px) 420px, 340px"
              className="object-cover object-center grayscale"
            />
            <div className="absolute inset-0 bg-coral mix-blend-multiply" aria-hidden="true" />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-black/25 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur">
            Building in public
          </div>
        </div>
      </div>
    </section>
  );
}

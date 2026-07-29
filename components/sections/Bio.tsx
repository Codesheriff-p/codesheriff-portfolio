"use client";

import { useFadeIn } from "@/hooks/useFadeIn";

export function Bio() {
  const ref = useFadeIn<HTMLParagraphElement>({ y: 20, start: "top 88%" });

  return (
    <section className="px-5 py-16 sm:px-10 sm:py-24">
      <p
        ref={ref}
        className="max-w-4xl text-2xl font-semibold leading-snug tracking-tight sm:text-3xl lg:text-4xl"
      >
        <span className="text-neutral-500">I take pride in building products that are </span>
        <span className="text-neutral-50">not only visually polished but also genuinely reliable.</span>
        <span className="text-neutral-500"> Every project has real users behind it, and I&rsquo;m focused on </span>
        <span className="text-neutral-50">shipping work that holds up in production.</span>
      </p>
    </section>
  );
}

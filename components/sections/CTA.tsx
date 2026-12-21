"use client";

import { Mail } from "lucide-react";
import { profile } from "@/data/site";
import { useFadeInStagger } from "@/hooks/useFadeInStagger";

export function CTA() {
  const ref = useFadeInStagger<HTMLElement>({
    y: 20,
    stagger: 0.1,
    start: "top 75%",
  });

  return (
    <section
      id="contact"
      ref={ref}
      className="px-5 py-20 text-center sm:px-10 sm:py-32"
    >
      <p className="font-display text-3xl leading-tight tracking-tight sm:text-5xl">
        Have an awesome idea?
        <br />
        Let&rsquo;s talk.
      </p>
      <a
        href="mailto:princeamaeze04@gmail.com"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-coral px-8 py-4 font-semibold text-white transition-transform hover:-translate-y-0.5"
      >
        <Mail size={18} />
        Send Mail
      </a>
    </section>
  );
}

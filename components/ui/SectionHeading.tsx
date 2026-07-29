"use client";

import { useFadeIn } from "@/hooks/useFadeIn";

interface SectionHeadingProps {
  kicker: string;
  align?: "center" | "left";
}

export function SectionHeading({ kicker, align = "center" }: SectionHeadingProps) {
  const ref = useFadeIn<HTMLParagraphElement>({ y: 16, start: "top 90%" });

  return (
    <p
      ref={ref}
      className={`font-display text-sm tracking-[0.2em] text-neutral-400 sm:text-base ${
        align === "center" ? "text-center" : "text-left"
      }`}
    >
      {kicker.toUpperCase()}
      <sup className="ml-0.5 text-[0.6em]">®</sup>
    </p>
  );
}

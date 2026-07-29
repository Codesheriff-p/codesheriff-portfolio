"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

interface FadeInOptions {
  y?: number;
  duration?: number;
  delay?: number;
  start?: string;
}

export function useFadeIn<T extends HTMLElement>(options: FadeInOptions = {}) {
  const ref = useRef<T>(null);
  const { y = 24, duration = 0.6, delay = 0, start = "top 85%" } = options;

  useGSAP(
    () => {
      if (!ref.current) return;
      gsap.from(ref.current, {
        opacity: 0,
        y,
        duration,
        delay,
        ease: "power2.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: ref.current,
          start,
          toggleActions: "play none none none"
        }
      });
    },
    { scope: ref }
  );

  return ref;
}

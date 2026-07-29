"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

interface FadeInStaggerOptions {
  selector?: string;
  x?: number;
  y?: number;
  duration?: number;
  stagger?: number;
  start?: string;
}

export function useFadeInStagger<T extends HTMLElement>(options: FadeInStaggerOptions = {}) {
  const ref = useRef<T>(null);
  const {
    selector = ":scope > *",
    x,
    y = x === undefined ? 28 : 0,
    duration = 0.6,
    stagger = 0.1,
    start = "top 80%"
  } = options;

  useGSAP(
    () => {
      if (!ref.current) return;
      const targets = ref.current.querySelectorAll(selector);
      if (!targets.length) return;
      gsap.from(targets, {
        opacity: 0,
        x,
        y,
        duration,
        stagger,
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

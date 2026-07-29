"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useGSAP(() => {
    if (!ref.current) return;
    const trigger = ScrollTrigger.create({
      start: 0,
      end: () => document.documentElement.scrollHeight - window.innerHeight,
      onUpdate: (self) => {
        gsap.set(ref.current, { scaleX: self.progress });
      }
    });
    return () => trigger.kill();
  }, []);

  return ref;
}

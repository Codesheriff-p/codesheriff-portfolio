"use client";

import { useEffect, useState } from "react";

export function useActiveSection(): string {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-spy]"));
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        const current = targets.find((target) => visible.has(target));
        if (current) setActive(current.id);
      },
      { rootMargin: "-45% 0px -54% 0px" }
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return active;
}

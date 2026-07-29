"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { navItems } from "@/data/site";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!ref.current || !open) return;
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
      );
    },
    { dependencies: [open], scope: ref }
  );

  if (!open) return null;

  return (
    <nav
      ref={ref}
      className="fixed inset-x-0 top-[57px] z-40 grid gap-1 border-b border-white/10 bg-ink/97 px-5 pb-5 pt-5 md:hidden"
      aria-label="Mobile navigation"
    >
      {navItems.map((item) => (
        <a
          key={item}
          href={`#${item.toLowerCase()}`}
          onClick={onClose}
          className="rounded-lg px-3 py-3.5 font-medium text-neutral-300 hover:bg-white/5 hover:text-neutral-50"
        >
          {item}
        </a>
      ))}
    </nav>
  );
}

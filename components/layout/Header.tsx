"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems, profile } from "@/data/site";
import { Star } from "@/components/ui/Star";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-wall">
      <div className="shell flex h-[4.5rem] items-center justify-between">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2 font-display text-xl font-bold tracking-[-0.04em]"
        >
          <Star className="h-8 w-8" />
          {profile.name}
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-medium decoration-2 underline-offset-8 hover:underline"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-ink px-5 py-2.5 font-semibold text-plaster transition-colors hover:bg-brass hover:text-ink"
          >
            Contact
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2.5 inline-flex h-11 w-11 items-center justify-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="shell absolute inset-x-0 top-full bg-wall pb-8 pt-2 md:hidden"
          aria-label="Mobile"
        >
          {[...navItems, { label: "Contact", href: "#contact" }].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 font-display text-3xl font-semibold tracking-[-0.03em]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

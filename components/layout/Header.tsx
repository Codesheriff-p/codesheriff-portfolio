"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "@/data/site";
import { MobileNav } from "./MobileNav";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-xl">
        <div className="flex items-center justify-between px-5 py-4 sm:px-10">
          <a
            className="font-display text-base tracking-tight text-neutral-50"
            href="#top"
            aria-label="CodeSheriff home"
          >
            CODESHERIFF<sup className="text-xs">®</sup>
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-neutral-400 transition-colors hover:text-neutral-50"
              >
                {item}
              </a>
            ))}
          </nav>

          <button
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-neutral-50 md:hidden"
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

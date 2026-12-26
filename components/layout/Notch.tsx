"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { navItems, profile, projects } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { Portrait } from "@/components/ui/Portrait";
import { ProjectTile } from "@/components/ui/ProjectTile";

export function Notch() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const active = useActiveSection();
  const project = projects.find((item) => item.slug === active);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header
      ref={ref}
      className="notch-ears fixed left-1/2 top-0 z-50 w-[19rem] -translate-x-1/2 rounded-b-[1.25rem] bg-black text-white"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((value) => !value)}
        className="flex h-11 w-full cursor-pointer items-center gap-2 px-4 text-sm font-bold outline-offset-[-4px] focus-visible:outline-white"
      >
        {project ? (
          <ProjectTile project={project} className="w-6 shrink-0" />
        ) : (
          <Portrait decorative sizes="24px" className="w-6 shrink-0" />
        )}
        <span className="truncate">{project?.title ?? profile.name}</span>
        <span className="ml-auto flex shrink-0 items-center gap-2 text-white/75">
          {project ? (
            project.year
          ) : (
            <>
              <span className="h-2 w-2 rounded-full bg-[#30d158]" />
              Open for work
            </>
          )}
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={`transition-transform ${open ? "rotate-180" : ""}`}
          />
        </span>
        <span className="sr-only">Menu</span>
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <nav id="site-menu" aria-label="Primary" inert={!open} className="overflow-hidden">
          <ul className="px-2 pb-3">
            {[...navItems, { label: "Contact", href: "#contact" }].map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2 text-lg font-extrabold outline-offset-[-3px] hover:bg-white hover:text-black focus-visible:outline-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

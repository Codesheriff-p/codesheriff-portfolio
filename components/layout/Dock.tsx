"use client";

import type { ReactNode } from "react";
import { projects, socials } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { ProjectTile } from "@/components/ui/ProjectTile";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const tile =
  "flex h-10 w-10 max-[359px]:h-8 max-[359px]:w-8 cursor-pointer items-center justify-center rounded-[26%] transition-transform duration-200 ease-out group-hover:-translate-y-1.5 group-hover:scale-110 sm:h-12 sm:w-12";

interface DockItemProps {
  label: string;
  className?: string;
  children: ReactNode;
}

function DockItem({ label, className = "", children }: DockItemProps) {
  return (
    <li className={`group relative ${className}`}>
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 mb-4 hidden -translate-x-1/2 whitespace-nowrap rounded-xl bg-fg px-3 py-1.5 text-sm font-bold text-on-fg opacity-0 transition-opacity group-hover:opacity-100 sm:block"
      >
        {label}
      </span>
    </li>
  );
}

export function Dock() {
  const active = useActiveSection();
  const expanded = active !== "top";

  return (
    <nav
      aria-label="Projects and links"
      className="fixed bottom-3 left-1/2 z-40 flex w-max -translate-x-1/2 items-center rounded-[1.4rem] border border-fg/10 bg-card/90 p-2 shadow-[0_10px_40px_rgb(0_0_0/0.18)] backdrop-blur-xl sm:rounded-[1.6rem] sm:p-2.5"
    >
      <div
        inert={!expanded}
        className={`grid transition-[grid-template-columns,opacity] duration-500 ease-out ${
          expanded ? "grid-cols-[1fr] opacity-100" : "grid-cols-[0fr] opacity-0"
        }`}
      >
        <ul className={`flex min-w-0 gap-1.5 sm:gap-2 ${expanded ? "" : "overflow-hidden"}`}>
          {projects.map((project) => (
            <DockItem key={project.slug} label={project.title}>
              <a
                href={`#${project.slug}`}
                aria-label={project.title}
                aria-current={active === project.slug ? "true" : undefined}
                className="block"
              >
                <ProjectTile project={project} className={tile} />
                {active === project.slug && (
                  <span className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-fg" />
                )}
              </a>
            </DockItem>
          ))}
          <li aria-hidden="true" className="mr-1.5 w-px sm:mr-2 shrink-0 bg-fg/15" />
        </ul>
      </div>
      <ul className="flex gap-1.5 sm:gap-2">
        {socials.map(({ label, href, icon: Icon, color }) => (
          <DockItem key={label} label={label} className={expanded ? "max-sm:hidden" : ""}>
            <a
              href={href}
              aria-label={label}
              {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className={`${tile} bg-well`}
              style={{ color }}
            >
              <Icon className="h-1/2 w-1/2" />
            </a>
          </DockItem>
        ))}
        <DockItem label="Light or dark">
          <ThemeToggle className={`${tile} bg-well text-[#f59e0b]`} />
        </DockItem>
      </ul>
    </nav>
  );
}

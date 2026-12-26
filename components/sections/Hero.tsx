"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { profile, projects, socials } from "@/data/site";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Portrait } from "@/components/ui/Portrait";
import { ProjectTile } from "@/components/ui/ProjectTile";

const arc = [
  { left: "7.6%", top: "54%", rotate: -9 },
  { left: "22%", top: "24%", rotate: 6 },
  { left: "50%", top: "13.7%", rotate: 0 },
  { left: "78%", top: "24%", rotate: -6 },
  { left: "92.4%", top: "54%", rotate: 9 },
];

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-tile]", {
          scale: 0,
          y: 90,
          duration: 0.9,
          delay: 0.25,
          stagger: 0.07,
          ease: "back.out(1.6)",
        });
      });
    },
    { scope: rootRef }
  );

  return (
    <section
      id="top"
      data-spy
      ref={rootRef}
      className="shell flex min-h-svh flex-col items-center justify-center pb-28 pt-20 text-center"
    >
      <div className="relative aspect-[58/30] w-full max-w-[36rem]">
        {projects.slice(0, arc.length).map((project, index) => (
          <div
            key={project.slug}
            className="absolute w-[14.5%] -translate-x-1/2 -translate-y-1/2"
            style={{ left: arc[index].left, top: arc[index].top }}
          >
            <div data-tile>
              <a
                href={`#${project.slug}`}
                aria-label={`See ${project.title}`}
                className="block transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:scale-105"
              >
                <span className="block" style={{ rotate: `${arc[index].rotate}deg` }}>
                  <ProjectTile project={project} />
                </span>
              </a>
            </div>
          </div>
        ))}
        <div className="absolute left-1/2 top-[72%] w-[38%] -translate-x-1/2 -translate-y-1/2">
          <Portrait sizes="220px" className="border-[5px] border-card shadow-lg shadow-black/15" />
        </div>
      </div>

      <h1 className="mt-9 sm:mt-12 max-w-[46rem] text-[2.3rem] leading-[1.06] tracking-[-0.045em] sm:text-6xl">
        I&rsquo;m {profile.name}. I build websites that hold up.
      </h1>
      <p className="mt-5 max-w-[34rem] text-lg text-muted">
        Software developer making clean, scalable web experiences for ambitious products.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-2.5">
        <a href="#contact" className="button bg-fg text-on-fg">
          Book a call
        </a>
        <CopyEmail label="Copy email" className="bg-card" />
      </div>
      <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
        {socials.map(({ label, href, icon: Icon, color }) => (
          <li key={label}>
            <a
              href={href}
              {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className="inline-flex items-center gap-2 py-1 text-[0.95rem] font-bold underline-offset-4 hover:underline"
            >
              <span style={{ color }}>
                <Icon size={17} />
              </span>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

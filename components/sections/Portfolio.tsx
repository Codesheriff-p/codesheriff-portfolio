"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects } from "@/data/site";
import { useFadeInStagger } from "@/hooks/useFadeInStagger";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Project } from "@/types";

function screenshotUrl(url: string) {
  return `https://image.thum.io/get/width/900/noanimate/${url}`;
}

function ProjectCard({ project }: { project: Project }) {
  const [screenshotFailed, setScreenshotFailed] = useState(false);

  return (
    <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
      <div className={`absolute inset-0 bg-gradient-to-br ${project.thumbnail}`} />

      {project.previewUrl && !screenshotFailed && (
        <Image
          src={screenshotUrl(project.previewUrl)}
          alt=""
          fill
          unoptimized
          onError={() => setScreenshotFailed(true)}
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

      <div className="absolute right-4 top-4 flex gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} source on GitHub`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition-colors hover:bg-coral hover:text-black"
        >
          <FaGithub size={16} />
        </a>
        {project.previewUrl && (
          <a
            href={project.previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open live preview of ${project.title}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition-colors hover:bg-coral hover:text-black"
          >
            <ExternalLink size={16} />
          </a>
        )}
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="font-display text-lg text-white sm:text-xl">{project.title}</h3>
        <div className="mt-1 flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-white/70">
          <span>{project.type}</span>
          <span>{project.year}</span>
        </div>
      </div>
    </div>
  );
}

export function Portfolio() {
  const gridRef = useFadeInStagger<HTMLDivElement>({ y: 32, stagger: 0.08 });

  return (
    <section id="work" className="px-5 py-16 sm:px-10 sm:py-24">
      <SectionHeading kicker="Featured Portfolio" />

      <div ref={gridRef} className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}

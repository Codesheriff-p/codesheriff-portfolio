import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects } from "@/data/site";
import { ProjectTile } from "@/components/ui/ProjectTile";
import type { Project } from "@/types";

function ProjectShots({ project, featured }: { project: Project; featured: boolean }) {
  return (
    <a
      href={project.previewUrl}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      aria-hidden="true"
      className={`group relative block overflow-hidden rounded-[1.25rem] bg-well sm:rounded-3xl ${
        featured ? "aspect-[4/3] lg:aspect-[2/1]" : "aspect-[4/3]"
      }`}
    >
      <div
        className={`absolute left-[6%] top-[10%] w-[82%] overflow-hidden rounded-xl shadow-xl shadow-black/20 ${
          featured ? "lg:w-[76%]" : ""
        }`}
      >
        <Image
          src={`/images/projects/${project.slug}-desktop.jpg`}
          alt=""
          width={2000}
          height={1250}
          sizes={featured ? "(min-width: 1160px) 850px, 80vw" : "(min-width: 1024px) 450px, 80vw"}
          className="h-auto w-full"
        />
      </div>
      <div
        className={`absolute bottom-[-6%] right-[5%] w-[24%] overflow-hidden rounded-[1.1rem] border-4 border-black shadow-2xl shadow-black/40 transition-transform duration-500 ease-out group-hover:-translate-y-[7%] sm:rounded-[1.5rem] sm:border-[6px] ${
          featured ? "lg:w-[18.5%]" : ""
        }`}
      >
        <Image
          src={`/images/projects/${project.slug}-mobile.jpg`}
          alt=""
          width={780}
          height={1688}
          sizes="(min-width: 1024px) 210px, 25vw"
          className="h-auto w-full"
        />
      </div>
    </a>
  );
}

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article
      id={project.slug}
      data-spy
      className={`card flex flex-col p-2.5 sm:p-5 ${featured ? "lg:col-span-2" : ""}`}
    >
      <div
        className={`flex flex-1 flex-col px-2.5 pb-5 pt-2.5 sm:px-2 sm:pt-1 ${
          featured ? "lg:flex-row lg:items-center lg:gap-8" : ""
        }`}
      >
        <div className="flex shrink-0 items-center gap-3">
          <ProjectTile project={project} className="w-12 shrink-0" />
          <h3 className="text-[1.35rem] leading-tight tracking-[-0.03em]">{project.title}</h3>
          <span
            className={`rounded-lg bg-well px-2 py-1 text-[0.8rem] font-extrabold ${
              featured ? "max-lg:ml-auto" : "ml-auto"
            }`}
          >
            {project.year}
          </span>
        </div>
        <div className={featured ? "mt-4 lg:mt-0 lg:flex-1" : "mt-4 flex-1"}>
          <p className="text-[1.05rem] leading-snug">{project.description}</p>
          <p className="mt-2 text-[0.95rem] text-muted">{project.stack.join(", ")}</p>
        </div>
        <div className={`mt-5 flex flex-wrap gap-2 ${featured ? "lg:mt-0 lg:shrink-0" : ""}`}>
          <a
            href={project.previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit the ${project.title} site`}
            className="button bg-well hover:bg-fg hover:text-on-fg"
          >
            Visit site
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View the ${project.title} code on GitHub`}
              className="button bg-well hover:bg-fg hover:text-on-fg"
            >
              <FaGithub size={16} aria-hidden="true" />
              Code
            </a>
          )}
        </div>
      </div>
      <ProjectShots project={project} featured={featured} />
    </article>
  );
}

export function Portfolio() {
  return (
    <section id="work" className="shell pt-16 sm:pt-20">
      <h2 className="section-title">Selected work</h2>
      <div className="mt-8 grid gap-4 sm:mt-10 lg:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} featured={index === 0} />
        ))}
      </div>
    </section>
  );
}

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects } from "@/data/site";
import type { Project } from "@/types";

function ProjectShots({ project, featured }: { project: Project; featured: boolean }) {
  return (
    <a
      href={project.previewUrl}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      aria-hidden="true"
      className={`group relative block overflow-hidden rounded-3xl ${
        featured ? "aspect-[4/3] lg:aspect-[2/1]" : "aspect-[4/3]"
      }`}
      style={{ backgroundColor: project.color }}
    >
      <div
        className={`absolute left-[7%] overflow-hidden rounded-xl shadow-2xl shadow-black/35 ${
          featured ? "top-[13%] w-[80%] lg:top-[12%] lg:w-[74%]" : "top-[13%] w-[80%]"
        }`}
      >
        <Image
          src={`/images/projects/${project.slug}-desktop.jpg`}
          alt=""
          width={2000}
          height={1250}
          sizes={featured ? "(min-width: 1344px) 930px, 80vw" : "(min-width: 1024px) 500px, 80vw"}
          className="h-auto w-full"
        />
      </div>
      <div
        className={`absolute bottom-[-6%] right-[6%] overflow-hidden rounded-[1.1rem] border-4 border-ink shadow-2xl shadow-black/45 transition-transform duration-500 ease-out group-hover:-translate-y-[7%] sm:rounded-[1.6rem] sm:border-[6px] ${
          featured ? "w-[23%] lg:w-[18%]" : "w-[23%]"
        }`}
      >
        <Image
          src={`/images/projects/${project.slug}-mobile.jpg`}
          alt=""
          width={780}
          height={1688}
          sizes="(min-width: 1024px) 240px, 25vw"
          className="h-auto w-full"
        />
      </div>
    </a>
  );
}

function ProjectItem({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article className={featured ? "lg:col-span-2" : ""}>
      <ProjectShots project={project} featured={featured} />
      <div className={featured ? "mt-6 lg:grid lg:grid-cols-2 lg:gap-x-10" : "mt-6"}>
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-1.5 text-slate">
            {project.type}, {project.year}
          </p>
        </div>
        <div className={featured ? "mt-4 lg:mt-1" : "mt-4"}>
          <p className="max-w-[36rem] text-lg leading-relaxed">{project.description}</p>
          <p className="mt-3 text-slate">Built with {project.stack.join(", ")}</p>
          <div className="mt-4 flex flex-wrap gap-x-7 gap-y-2 font-semibold">
            <a
              href={project.previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit the ${project.title} site`}
              className="inline-flex items-center gap-1.5 py-1.5 underline decoration-brass decoration-[3px] underline-offset-[6px] hover:decoration-ink"
            >
              Visit site
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View the ${project.title} code on GitHub`}
                className="inline-flex items-center gap-2 py-1.5 underline decoration-line decoration-[3px] underline-offset-[6px] hover:decoration-ink"
              >
                <FaGithub size={17} aria-hidden="true" />
                View code
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Portfolio() {
  const [first, ...rest] = projects;

  return (
    <section id="work" className="shell py-20 sm:py-28">
      <h2 className="section-title">Selected work</h2>
      <div className="mt-10 grid gap-x-10 gap-y-16 sm:mt-14 lg:grid-cols-2 lg:gap-y-20">
        <ProjectItem project={first} featured />
        {rest.map((project) => (
          <ProjectItem key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}

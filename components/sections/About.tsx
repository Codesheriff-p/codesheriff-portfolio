import Image from "next/image";
import { experience, metrics, profile, stacks } from "@/data/site";

export function About() {
  return (
    <section id="about" data-spy className="shell pt-24 sm:pt-32">
      <h2 className="section-title">About me</h2>
      <div className="mt-8 grid gap-4 sm:mt-10 lg:grid-cols-[1.45fr_1fr]">
        <div className="card p-6 sm:p-9">
          {experience.map((job) => (
            <div key={`${job.company}-${job.role}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl tracking-[-0.035em]">
                  {job.role}, {job.company}
                </h3>
                <span className="rounded-lg bg-well px-2 py-1 text-[0.8rem] font-extrabold">
                  {job.period}
                </span>
              </div>
              <p className="mt-4 text-[1.05rem] leading-relaxed">{job.description}</p>
              <ul className="mt-4 grid list-disc gap-2 pl-5 leading-relaxed text-muted">
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="card p-6 sm:p-9">
          <h3 className="text-2xl tracking-[-0.035em]">Tools I use</h3>
          <ul className="mt-6 grid grid-cols-4 gap-x-2 gap-y-5">
            {stacks.map(({ name, icon: Icon, color }) => (
              <li key={name} className="flex flex-col items-center gap-2 text-center text-xs font-bold">
                <span className="flex h-14 w-14 items-center justify-center rounded-[26%] bg-well" style={{ color }}>
                  <Icon size={26} />
                </span>
                {name}
              </li>
            ))}
          </ul>
        </div>

        <dl className="card grid grid-cols-2 content-center gap-x-6 gap-y-10 p-6 sm:p-9">
          {metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-muted">{metric.label}</dt>
              <dd className="text-4xl font-extrabold tracking-[-0.045em] sm:text-5xl">{metric.value}</dd>
            </div>
          ))}
        </dl>

        <div className="card relative aspect-square overflow-hidden sm:aspect-[2/1] lg:aspect-auto lg:min-h-[22rem]">
          <Image
            src="/images/hero-portrait.jpg"
            alt={`Cartoon portrait of ${profile.name}`}
            fill
            sizes="(min-width: 1024px) 450px, 100vw"
            className="object-cover object-[50%_28%]"
          />
        </div>
      </div>
    </section>
  );
}

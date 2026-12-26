import { experience, metrics, stacks } from "@/data/site";

export function About() {
  return (
    <section id="about" className="bg-wall py-20 sm:py-28">
      <div className="shell">
        <h2 className="section-title max-w-[62rem]">
          I care that a product looks right, and that it still works on a bad day.
        </h2>

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 sm:mt-16 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-lg">{metric.label}</dt>
              <dd className="font-display text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-[-0.03em]">Experience</h3>
            {experience.map((job) => (
              <div key={`${job.company}-${job.role}`} className="mt-6">
                <p className="text-xl font-semibold">
                  {job.role}, {job.company}
                </p>
                <p className="mt-1">{job.period}</p>
                <p className="mt-4 max-w-[42rem] text-lg leading-relaxed">{job.description}</p>
                <ul className="mt-4 grid max-w-[42rem] list-disc gap-2 pl-5 leading-relaxed marker:text-ink/50">
                  {job.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h3 className="font-display text-2xl font-semibold tracking-[-0.03em]">Tools I use</h3>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4">
              {stacks.map(({ name, icon: Icon }) => (
                <li key={name} className="flex items-center gap-3 text-lg">
                  <Icon size={22} className="shrink-0" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

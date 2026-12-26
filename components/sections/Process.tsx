import { processSteps } from "@/data/site";

export function Process() {
  return (
    <section id="process" className="shell py-20 sm:py-28">
      <h2 className="section-title">How a project runs</h2>
      <ol className="mt-12 grid gap-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {processSteps.map((step, index) => (
          <li key={step.title} className="flex gap-5 lg:block">
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brass font-display text-2xl font-bold"
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <div className="lg:mt-6">
              <h3 className="font-display text-xl font-semibold tracking-[-0.03em]">{step.title}</h3>
              <p className="mt-2 text-lg leading-relaxed text-slate">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

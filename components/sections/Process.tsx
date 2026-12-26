import { processSteps } from "@/data/site";

export function Process() {
  return (
    <section id="process" data-spy className="shell pt-4">
      <div className="rounded-[1.75rem] bg-fg p-6 text-on-fg sm:rounded-[2rem] sm:p-9">
        <h2 className="text-2xl tracking-[-0.035em] sm:text-[2rem]">How a project runs</h2>
        <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {processSteps.map((step, index) => (
            <li key={step.title}>
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[26%] bg-on-fg text-sm font-extrabold text-fg"
                >
                  {index + 1}
                </span>
                <h3 className="text-xl tracking-[-0.03em]">{step.title}</h3>
              </div>
              <p className="mt-3 leading-relaxed opacity-80">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import { awards } from "@/data/site";

export function Awards() {
  return (
    <section className="shell grid gap-8 pb-20 sm:pb-28 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
      <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">Recognition</h2>
      <ul className="divide-y divide-line">
        {awards.map((award) => (
          <li key={award.title} className="flex justify-between gap-6 py-6 first:pt-0 last:pb-0">
            <div>
              <h3 className="text-xl font-semibold">{award.title}</h3>
              <p className="mt-1 text-slate">{award.description}</p>
            </div>
            <span className="text-lg tabular-nums text-slate">{award.year}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

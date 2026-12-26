import { awards } from "@/data/site";

export function Awards() {
  return (
    <section className="shell pt-4">
      <div className="card p-6 sm:p-9">
        <h2 className="text-2xl tracking-[-0.035em]">Recognition</h2>
        <ul className="mt-6 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {awards.map((award) => (
            <li key={award.title}>
              <h3 className="text-lg tracking-[-0.02em]">{award.title}</h3>
              <p className="mt-1 text-muted">
                {award.description} {award.year}.
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { services } from "@/data/site";

export function Services() {
  return (
    <section id="services" className="bg-ink py-20 text-plaster sm:py-28">
      <div className="shell">
        <h2 className="section-title">What I can do for you</h2>
        <div className="mt-12 grid gap-14 sm:mt-16 lg:grid-cols-3 lg:gap-12">
          {services.map((service) => (
            <div key={service.title}>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-brass">
                {service.title}
              </h3>
              <p className="mt-4 text-lg leading-relaxed">{service.description}</p>
              <ul className="mt-6 grid gap-2.5 text-plaster/75">
                {service.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

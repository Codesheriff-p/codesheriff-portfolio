import { services } from "@/data/site";

export function Services() {
  return (
    <section id="services" data-spy className="shell pt-24 sm:pt-32">
      <h2 className="section-title">What I can do for you</h2>
      <div className="mt-8 grid gap-4 sm:mt-10 lg:grid-cols-2">
        {services.map((service) => (
          <div key={service.title} className="card p-6 sm:p-8">
            <h3 className="text-2xl tracking-[-0.035em]">{service.title}</h3>
            <p className="mt-3 text-[1.05rem] leading-relaxed">{service.description}</p>
            <ul className="mt-5 grid gap-2 text-muted">
              {service.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

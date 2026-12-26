import { testimonials } from "@/data/site";

export function Testimonials() {
  return (
    <section className="shell pt-24 sm:pt-32">
      <h2 className="section-title">What clients say</h2>
      <div className="mt-8 grid gap-4 sm:mt-10 lg:grid-cols-2">
        {testimonials.map((testimonial) => (
          <figure key={testimonial.name} className="card flex flex-col p-6 sm:p-9">
            <blockquote className="flex-1 text-xl font-bold leading-normal tracking-[-0.02em] sm:text-[1.4rem]">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-7">
              <span className="block font-extrabold">{testimonial.name}</span>
              <span className="text-muted">{testimonial.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

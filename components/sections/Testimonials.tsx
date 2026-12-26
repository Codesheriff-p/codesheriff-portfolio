import { testimonials } from "@/data/site";

export function Testimonials() {
  return (
    <section className="shell py-20 sm:py-28">
      <h2 className="section-title">What clients say</h2>
      <div className="mt-12 grid gap-14 sm:mt-16 lg:grid-cols-2 lg:gap-20">
        {testimonials.map((testimonial) => (
          <figure key={testimonial.name} className="flex flex-col">
            <blockquote className="font-display text-xl leading-[1.55] tracking-[-0.02em] sm:text-2xl sm:leading-[1.5]">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6">
              <span className="block text-lg font-semibold">{testimonial.name}</span>
              <span className="text-slate">{testimonial.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

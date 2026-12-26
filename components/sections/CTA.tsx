import { profile } from "@/data/site";
import { LocalTime } from "@/components/ui/LocalTime";

export function CTA() {
  return (
    <section id="contact" className="bg-ink text-plaster">
      <div className="shell py-20 sm:py-32">
        <h2 className="max-w-[56rem] font-display text-[clamp(2.5rem,6.5vw,6rem)] font-semibold leading-[1.04] tracking-[-0.045em]">
          Have an idea? Let&rsquo;s talk.
        </h2>
        <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-plaster/80 sm:text-xl">
          {profile.availability}. Tell me what you&rsquo;re building and when you need it.
          <LocalTime />
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-10 inline-block max-w-full break-words rounded-full bg-brass px-7 py-4 text-lg font-semibold text-ink transition-colors hover:bg-plaster sm:px-9 sm:py-5 sm:text-xl"
        >
          {profile.email}
        </a>
      </div>
    </section>
  );
}

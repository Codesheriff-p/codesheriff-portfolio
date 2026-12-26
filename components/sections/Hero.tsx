import { profile } from "@/data/site";
import { Badge } from "@/components/ui/Badge";

export function Hero() {
  return (
    <section id="top" className="overflow-hidden bg-wall">
      <div className="shell grid items-center gap-6 pb-14 pt-6 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.12fr_1fr] lg:gap-4 lg:py-8">
        <div className="order-2 lg:order-1">
          <h1 className="font-display text-[clamp(2.4rem,5.3vw,5.25rem)] font-semibold leading-[1.04] tracking-[-0.045em]">
            {profile.headline}
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed sm:text-xl">
            I&rsquo;m {profile.name}, a software developer. I make responsive interfaces, the
            backends behind them, and websites that load fast.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="rounded-full bg-ink px-7 py-4 font-semibold text-plaster transition-colors hover:bg-brass hover:text-ink"
            >
              See my work
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full border-2 border-ink px-7 py-3.5 font-semibold transition-colors hover:bg-ink hover:text-plaster"
            >
              Email me
            </a>
          </div>
        </div>
        <div className="order-1 mx-auto w-full max-w-[22rem] sm:max-w-[28rem] lg:order-2 lg:max-w-[42rem] lg:justify-self-end">
          <Badge />
        </div>
      </div>
    </section>
  );
}

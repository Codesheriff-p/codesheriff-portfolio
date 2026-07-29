import { clients } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Clients() {
  return (
    <section className="border-y border-white/10 px-5 py-10 sm:px-10">
      <SectionHeading kicker="Worked With Clients" />
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {clients.map((client) => (
          <span key={client} className="font-display text-sm text-neutral-500">
            {client}
          </span>
        ))}
      </div>
    </section>
  );
}

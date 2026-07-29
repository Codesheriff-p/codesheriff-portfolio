import { stack } from "@/data/site";

export function Marquee() {
  return (
    <section className="overflow-hidden border-y border-white/10 py-4.5" aria-label="Core capabilities">
      <div className="flex w-max animate-[marquee_26s_linear_infinite] gap-3.5">
        {[...stack, ...stack].map((item, index) => {
          const Icon = item.icon;
          return (
            <span
              key={`${item.name}-${index}`}
              className="inline-flex min-h-[42px] items-center gap-2.5 whitespace-nowrap rounded-lg border border-white/10 bg-panel px-4 text-sm font-medium text-neutral-300"
            >
              <Icon size={18} className="text-coral" />
              {item.name}
            </span>
          );
        })}
      </div>
    </section>
  );
}

import { starGeometry } from "@/lib/star";

const { tips, path } = starGeometry(50, 40, 21, 7);

export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="currentColor" aria-hidden="true">
      <polygon points={path} />
      {tips.map((tip) => (
        <circle key={`${tip.x}-${tip.y}`} cx={tip.x} cy={tip.y} r="6" />
      ))}
    </svg>
  );
}

import Image from "next/image";
import { profile } from "@/data/site";

interface PortraitProps {
  sizes: string;
  className?: string;
  decorative?: boolean;
}

export function Portrait({ sizes, className = "", decorative = false }: PortraitProps) {
  return (
    <span className={`relative block aspect-square overflow-hidden rounded-full ${className}`}>
      <Image
        src="/images/profile.jpg"
        alt={decorative ? "" : `Portrait of ${profile.name}`}
        fill
        priority
        sizes={sizes}
        className="object-cover"
      />
    </span>
  );
}

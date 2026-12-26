import type { Project } from "@/types";

interface ProjectTileProps {
  project: Project;
  className?: string;
}

export function ProjectTile({ project, className = "" }: ProjectTileProps) {
  const Icon = project.icon;
  return (
    <span
      aria-hidden="true"
      className={`flex aspect-square items-center justify-center rounded-[26%] ${className}`}
      style={{ backgroundColor: project.color, color: project.iconColor ?? "#ffffff" }}
    >
      <Icon className="h-[54%] w-[54%]" />
    </span>
  );
}

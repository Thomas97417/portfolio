import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";

import { projectIndex, type Cell } from "@/lib/project-grid";
import { projects, type OpenItem } from "./projects";

interface ProjectTileProps {
  cell: Cell;
  style: CSSProperties;
  primary: boolean;
  current: boolean;
  onOpen: OpenItem;
}

export function ProjectTile({
  cell,
  style,
  primary,
  current,
  onOpen,
}: ProjectTileProps) {
  const project = projects[projectIndex(cell, projects.length)];
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-hidden={!primary}
      tabIndex={current ? 0 : -1}
      className="grid-cell project-tile flex flex-col text-left outline-offset-6"
      style={style}
      onClick={(event) => onOpen(project, event.currentTarget)}
    >
      <img
        src={`/portfolio/${project.slug}.webp`}
        alt=""
        draggable={false}
        className="project-art pointer-events-none aspect-4/3 w-full"
        style={{
          viewTransitionName: primary ? `project-${project.slug}` : undefined,
        }}
      />
      <span
        data-intro-reveal
        className="pointer-events-none flex items-center gap-1.5 px-0.5 pt-3 font-semibold tracking-[-0.035em]"
      >
        {project.title}
        <ArrowUpRight
          className="size-4 text-muted-foreground"
          strokeWidth={2}
        />
      </span>
    </button>
  );
}

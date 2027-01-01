import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { m } from "@/paraglide/messages.js";
import { projects, type Project } from "./projects";

interface ProjectDockProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function ProjectDock({ project, onSelect }: ProjectDockProps) {
  const index = projects.findIndex(({ slug }) => slug === project.slug);
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <nav
      aria-label={m.projects()}
      className="project-dock portfolio-panel fixed left-1/2 grid w-[min(28rem,100%-1.5rem)] -translate-x-1/2 grid-cols-[1fr_auto_1fr] gap-1 p-1"
    >
      <DockButton project={previous} onSelect={onSelect} previous />
      <span className="h-6 w-px bg-input" />
      <DockButton project={next} onSelect={onSelect} />
    </nav>
  );
}

function DockButton({
  project,
  onSelect,
  previous,
}: ProjectDockProps & { previous?: boolean }) {
  const label = previous
    ? m.portfolio_previous_project()
    : m.portfolio_next_project();

  return (
    <Button
      variant="ghost"
      className={cn(
        "min-w-0 justify-start gap-2 px-2 max-[22.5rem]:gap-1 max-[22.5rem]:px-1.5 max-[22.5rem]:text-xs sm:px-2.5",
        !previous && "flex-row-reverse",
      )}
      onClick={() => onSelect(project)}
    >
      {previous ? (
        <ArrowLeft className="size-[1.125rem] transition-transform group-hover/button:-translate-x-0.5" />
      ) : (
        <ArrowRight className="size-[1.125rem] transition-transform group-hover/button:translate-x-0.5" />
      )}
      <img
        src={`/portfolio/${project.slug}.webp`}
        alt=""
        className="hidden aspect-4/3 w-10 rounded-sm object-cover sm:block"
      />
      <span className="truncate max-sm:flex-1">
        <span className="sr-only">{label} </span>
        {project.title}
      </span>
    </Button>
  );
}

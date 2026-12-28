import { ArrowUpRight } from "lucide-react";
import { m } from "@/paraglide/messages.js";
import { projects, type OpenProject } from "./projects";

export function ProjectList({ onOpen }: { onOpen: OpenProject }) {
  return (
    <section
      aria-label={m.projects()}
      className="portfolio-list absolute inset-x-0 overflow-y-auto overscroll-contain"
    >
      <div className="mx-auto flex min-h-full w-[min(90%,54rem)] flex-col justify-center py-6">
        {projects.map((project, index) => (
          <button
            key={project.slug}
            className="group flex w-full cursor-pointer items-center gap-4 border-b border-foreground/15 py-[clamp(0.75rem,2.1dvh,1.5rem)] text-left first:border-t sm:gap-7"
            onClick={(event) => onOpen(project, event.currentTarget)}
          >
            <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
              {String(index + 1).padStart(2, "0")}
            </span>
            <img
              className="aspect-4/3 w-[clamp(4.5rem,11dvh,8rem)] rounded-xl transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105"
              src={`/portfolio/${project.slug}.webp`}
              alt=""
            />
            <span className="flex flex-1 flex-col gap-1 md:flex-row md:items-center md:justify-between">
              <span className="text-xl font-semibold tracking-[-0.05em] sm:text-3xl">
                {project.title}
              </span>
              <span className="text-xs text-muted-foreground sm:text-sm">
                {project.category()}
              </span>
            </span>
            <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        ))}
      </div>
    </section>
  );
}

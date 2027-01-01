import { Popover } from "@base-ui/react/popover";
import {
  CalendarDays,
  CodeXml,
  Info,
  TrendingUp,
  UserRound,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { m } from "@/paraglide/messages.js";
import type { Project } from "./projects";

const statuses = {
  live: { label: m.portfolio_status_live, dot: "bg-emerald-500" },
  development: { label: m.portfolio_status_development, dot: "bg-amber-500" },
  experimental: {
    label: m.portfolio_status_experimental,
    dot: "bg-violet-500",
  },
  archived: { label: m.portfolio_status_archived, dot: "bg-muted-foreground" },
};

export function ProjectInfo({ project }: { project: Project }) {
  const label = m.portfolio_project_details();
  return (
    <Popover.Root>
      <Popover.Trigger
        aria-label={label}
        title={label}
        className="group relative aspect-4/3 min-w-14 max-w-18 flex-1 cursor-pointer rounded-sm outline-offset-4"
      >
        <img
          alt=""
          className="project-cover size-full rounded-[inherit] object-contain"
          src={`/portfolio/${project.slug}.webp`}
        />
        <Info className="absolute -right-1 -bottom-1 size-5 rounded-full bg-card fill-foreground text-card shadow-sm transition-transform group-hover:scale-110 group-aria-expanded:scale-110" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner
          className="portfolio z-50"
          align="start"
          sideOffset={10}
          // Keep the project navigation accessible below the card.
          collisionPadding={{ top: 12, right: 12, bottom: 84, left: 12 }}
        >
          <Popover.Popup
            data-project-info=""
            className={cn(
              "max-h-(--available-height) w-84 max-w-(--available-width) overflow-y-auto overscroll-contain",
              "rounded-2xl border border-input bg-card p-4 text-card-foreground shadow-xl outline-none [@media(max-height:26rem)]:p-3",
              "origin-(--transform-origin) transition-[opacity,scale] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0",
            )}
          >
            <Popover.Title className="sr-only">
              {label} · {project.title}
            </Popover.Title>
            <ProjectFacts project={project} />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

export function ProjectFacts({ project }: { project: Project }) {
  const status = statuses[project.status];
  return (
    <dl
      className={cn(
        "grid gap-2.5 text-sm [@media(max-height:26rem)]:gap-1.5 [@media(max-height:26rem)]:text-[0.8125rem]/4.5",
        "[&_dt]:flex [&_dt]:items-center [&_dt]:gap-2 [&_dt]:font-semibold [&_svg]:size-4 [&_svg]:text-muted-foreground",
      )}
    >
      <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
        <dt>
          <UserRound />
          {m.portfolio_project_role()}
        </dt>
        <dd>{project.role()}</dd>
      </div>
      <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
        <dt>
          <CalendarDays />
          {m.portfolio_project_period()}
        </dt>
        <dd className="tabular-nums">{project.period()}</dd>
      </div>
      <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
        <dt>
          <span className="grid size-4 place-items-center">
            <span className={cn("size-2 rounded-full", status.dot)} />
          </span>
          {m.portfolio_project_status()}
        </dt>
        <dd>{status.label()}</dd>
      </div>
      <div className="border-t border-input pt-2.5">
        <dt>
          <CodeXml />
          {m.portfolio_project_challenge()}
        </dt>
        <dd className="mt-1 leading-normal text-pretty text-foreground/80">
          {project.challenge()}
        </dd>
      </div>
      {project.results && (
        <div>
          <dt>
            <TrendingUp />
            {m.portfolio_project_results()}
          </dt>
          <dd className="mt-1 leading-normal text-pretty text-foreground/80">
            {project.results()}
          </dd>
        </div>
      )}
    </dl>
  );
}

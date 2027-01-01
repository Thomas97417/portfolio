import { ArrowUpRight, AudioLines, Origami } from "lucide-react";
import type { ReactNode } from "react";

import { m } from "@/paraglide/messages.js";
import { getLocale } from "@/paraglide/runtime.js";
import { kscan, type Project } from "./projects";

type Mission = Pick<Project, "title" | "website" | "description"> & {
  stack: string[];
  start: string;
  end: string;
  logo: ReactNode;
};

// Draft timeline, oldest first. The first two clients and all dates are examples.
export const freelanceMissions: Mission[] = [
  {
    title: "Atelier Plissé",
    start: "2025-03",
    end: "2025-06",
    description: m.portfolio_profile_plisse,
    stack: ["Next.js", "Shopify", "Tailwind CSS"],
    logo: (
      <Origami className="size-7 rounded-sm bg-orange-100 p-1 text-orange-800" />
    ),
  },
  {
    title: "Studio Onde",
    start: "2025-09",
    end: "2025-12",
    description: m.portfolio_profile_onde,
    stack: ["React", "TypeScript", "Convex"],
    logo: (
      <AudioLines className="size-7 rounded-sm bg-indigo-600 p-1 text-white" />
    ),
  },
  {
    ...kscan,
    start: "2026-02",
    end: "2026-11",
    description: m.portfolio_profile_kscan,
    logo: (
      <img
        src={`/portfolio/${kscan.slug}.webp`}
        alt=""
        className="size-7 rounded-sm object-cover"
      />
    ),
  },
];

export function FreelanceMissions() {
  const dates = new Intl.DateTimeFormat(getLocale(), {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

  return freelanceMissions.map((mission) => {
    const client = (
      <>
        {mission.logo}
        {mission.title}
      </>
    );
    return (
      <li
        className="timeline-mission relative pb-4 pl-6 sm:pb-5 md:pl-7"
        key={`${mission.title}-${mission.start}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <h4 className="flex items-center gap-2 font-semibold tracking-tight">
            {mission.website ? (
              <a
                href={mission.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 rounded-sm"
              >
                {client}
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ) : (
              client
            )}
          </h4>
          <span className="text-xs font-medium text-muted-foreground tabular-nums">
            {dates.formatRange(new Date(mission.start), new Date(mission.end))}
          </span>
        </div>
        <p className="mt-1 text-sm leading-5 text-pretty text-foreground/80 sm:mt-1.5">
          {mission.description()}
        </p>
        <p className="mt-1 text-xs font-medium text-muted-foreground">
          {mission.stack.join(" · ")}
        </p>
      </li>
    );
  });
}

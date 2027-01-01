import { ArrowUpRight, AudioLines, Origami } from "lucide-react";
import type { ReactNode } from "react";

import { formatMonthRange } from "@/lib/month-range";
import { m } from "@/paraglide/messages.js";
import { kscan, kscanPeriod, type Project } from "./projects";

type Mission = Pick<Project, "title" | "website" | "description"> & {
  stack: string[];
  start: string;
  end: string;
  logo: ReactNode;
  sample?: boolean;
};

// Oldest first, by start date.
export const freelanceMissions: Mission[] = [
  {
    title: "Atelier Plissé",
    sample: true,
    start: "2025-03",
    end: "2025-06",
    description: m.portfolio_profile_plisse,
    stack: ["Next.js", "Shopify", "Tailwind CSS"],
    logo: (
      <Origami className="size-7 rounded-sm bg-orange-100 p-1 text-orange-800" />
    ),
  },
  {
    ...kscan,
    ...kscanPeriod,
    description: m.portfolio_profile_kscan,
    logo: (
      <img
        src={`/portfolio/${kscan.slug}.webp`}
        alt=""
        className="size-7 rounded-sm object-cover"
      />
    ),
  },
  {
    title: "Studio Onde",
    sample: true,
    start: "2025-09",
    end: "2025-12",
    description: m.portfolio_profile_onde,
    stack: ["React", "TypeScript", "Convex"],
    logo: (
      <AudioLines className="size-7 rounded-sm bg-indigo-600 p-1 text-white" />
    ),
  },
];

export function FreelanceMissions() {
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
            {mission.sample && (
              <span
                title={m.portfolio_profile_sample_details()}
                className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
              >
                {m.portfolio_profile_sample()}
              </span>
            )}
          </h4>
          <span className="text-xs font-medium text-muted-foreground tabular-nums">
            {formatMonthRange(mission)}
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

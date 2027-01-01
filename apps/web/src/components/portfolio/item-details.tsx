import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { GitHubIcon } from "@/components/github-icon";
import { buttonVariants } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { m } from "@/paraglide/messages.js";
import {
  FreelanceTimeline,
  ProfileHeading,
  ProfileStack,
} from "./profile-details";
import type { PortfolioItem } from "./projects";
import { StackIcon } from "./stack-icon";

function ItemSummary({ item }: { item: PortfolioItem }) {
  return (
    <div className="item-summary">
      <Dialog.Description className="text-[0.96875rem] leading-relaxed text-foreground/80">
        {item.description()}
      </Dialog.Description>
      {"slug" in item ? (
        <ul
          aria-label={m.tech_stack()}
          className={cn(
            "mt-4 flex flex-wrap gap-2",
            item.stack.length > 3 &&
              "min-[22rem]:grid min-[22rem]:w-fit min-[22rem]:grid-cols-[auto_auto]",
          )}
        >
          {item.stack.map((tech) => (
            <li
              className="inline-flex items-center gap-2 rounded-[0.5rem] border border-foreground/10 bg-foreground/4 py-1.5 pr-2.5 pl-2 text-[0.8125rem] leading-4 font-medium tracking-tight whitespace-nowrap"
              key={tech}
            >
              <StackIcon name={tech} className="size-4 shrink-0" />
              {tech}
            </li>
          ))}
        </ul>
      ) : (
        <ProfileStack />
      )}
    </div>
  );
}

function ItemLinks({ item }: { item: PortfolioItem }) {
  return (
    <div className="item-links flex flex-wrap items-center gap-2">
      {item.github && (
        <a
          href={item.github}
          aria-label={m.view_on_github()}
          className={buttonVariants({ className: "grow px-3" })}
          rel="noopener noreferrer"
          target="_blank"
        >
          <GitHubIcon className="size-[1.125rem]" />
          {item.website ? "GitHub" : m.view_on_github()}
          {!item.website && <ArrowUpRight />}
        </a>
      )}
      {item.website && (
        <a
          href={item.website}
          className={buttonVariants({
            variant: item.github ? "outline" : "default",
            className: "grow px-3",
          })}
          rel="noopener noreferrer"
          target="_blank"
        >
          {m.portfolio_visit()}
          <ArrowUpRight />
        </a>
      )}
    </div>
  );
}

export function ItemDetails({
  item,
  children,
}: {
  item: PortfolioItem;
  children: ReactNode;
}) {
  const isProject = "slug" in item;
  return (
    <div
      className={
        isProject
          ? "item-details project-details"
          : "item-details profile-details"
      }
    >
      {isProject ? (
        <div className="item-heading flex items-center">
          <img
            alt=""
            className="project-cover aspect-4/3 min-w-14 max-w-18 flex-1 rounded-sm object-contain"
            src={`/portfolio/${item.slug}.webp`}
          />
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              {item.category()}
            </p>
            <Dialog.Title className="mt-1 font-bold tracking-[-0.055em]">
              {item.title}
            </Dialog.Title>
          </div>
        </div>
      ) : (
        <ProfileHeading />
      )}
      {children}
      <ItemSummary item={item} />
      {!isProject && <FreelanceTimeline />}
      <ItemLinks item={item} />
    </div>
  );
}

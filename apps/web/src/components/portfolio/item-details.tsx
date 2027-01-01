import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { GitHubIcon } from "@/components/github-icon";
import { buttonVariants } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { m } from "@/paraglide/messages.js";
import {
  FreelanceTimeline,
  ProfileHeading,
  ProfileStack,
} from "./profile-details";
import type { PortfolioItem } from "./projects";

function ItemSummary({ item }: { item: PortfolioItem }) {
  return (
    <div className="item-summary">
      <Dialog.Description className="text-[0.96875rem] leading-relaxed text-foreground/80">
        {item.description()}
      </Dialog.Description>
      {"slug" in item ? (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {item.stack.map((tech) => (
            <li
              className="rounded-full bg-muted px-2.5 py-1.5 text-xs font-medium sm:px-3"
              key={tech}
            >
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

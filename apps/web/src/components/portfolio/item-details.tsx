import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { GitHubIcon } from "@/components/github-icon";
import { buttonVariants } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { m } from "@/paraglide/messages.js";
import { PortfolioLinks } from "./portfolio-links";
import { FreelanceTimeline, ProfileHeading } from "./profile-details";
import type { PortfolioItem, Project } from "./projects";
import { StackIcon } from "./stack-icon";

function ItemSummary({ item }: { item: PortfolioItem }) {
  const isProfile = "avatar" in item;

  return (
    <div className="item-summary">
      <Dialog.Description className="text-[0.96875rem] leading-relaxed text-foreground/80">
        {item.description()}
      </Dialog.Description>
      {isProfile && (
        <h3 className="mt-7 hidden border-t border-input pt-6 text-[0.9375rem] font-semibold tracking-tight sm:block">
          {m.tech_stack()}
        </h3>
      )}
      <ul
        aria-label={m.tech_stack()}
        className={cn(
          "mt-4 flex-wrap gap-3 sm:gap-3.5",
          item.stack.length > 3
            ? "grid grid-cols-[repeat(2,minmax(max-content,1fr))]"
            : "flex",
          isProfile &&
            "max-sm:grid-cols-2 max-sm:gap-1.5 min-[22.5rem]:max-sm:flex",
        )}
      >
        {item.stack.map((name) => (
          <li
            key={name}
            className={cn(
              "flex items-center gap-2 text-sm font-medium sm:gap-2.5",
              isProfile &&
                "max-sm:justify-center max-sm:rounded-full max-sm:bg-muted max-sm:px-2 max-sm:py-1.5 max-sm:text-xs max-sm:*:hidden",
            )}
          >
            <StackIcon name={name} className="size-4 shrink-0 sm:size-5" />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectLinks({ item }: { item: Project }) {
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
            <Dialog.Title
              aria-live="polite"
              className="mt-1 font-bold tracking-[-0.055em]"
            >
              {item.title}
            </Dialog.Title>
          </div>
        </div>
      ) : (
        <ProfileHeading />
      )}
      {children}
      <ItemSummary item={item} />
      {isProject ? (
        <ProjectLinks item={item} />
      ) : (
        <>
          <FreelanceTimeline />
          <PortfolioLinks inProfile />
        </>
      )}
    </div>
  );
}

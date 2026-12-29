import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { GitHubIcon } from "@/components/github-icon";
import { buttonVariants } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { m } from "@/paraglide/messages.js";
import { ProfileAvatar } from "./profile-avatar";
import type { PortfolioItem } from "./projects";

export function ItemSummary({ item }: { item: PortfolioItem }) {
  return (
    <div>
      <Dialog.Description className="text-[0.96875rem] leading-relaxed text-foreground/80">
        {item.description()}
      </Dialog.Description>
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
    </div>
  );
}

function ItemLinks({ item }: { item: PortfolioItem }) {
  return (
    <div className="item-links flex flex-wrap items-center gap-2">
      {item.github && (
        <a
          href={item.github}
          className={buttonVariants({ className: "grow max-sm:px-3" })}
          rel="noopener noreferrer"
          target="_blank"
        >
          <GitHubIcon className="size-[1.125rem]" />
          {m.view_on_github()}
          <ArrowUpRight />
        </a>
      )}
      {item.website && (
        <a
          href={item.website}
          className={buttonVariants({
            variant: item.github ? "outline" : "default",
            className: "grow max-sm:px-3",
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
          : "item-details p-5 sm:p-7 md:p-6"
      }
    >
      <div className="flex items-center gap-3 pr-12 sm:gap-4">
        {isProject ? (
          <img
            alt=""
            className="project-cover aspect-4/3 w-16 shrink-0 rounded-xl object-cover sm:w-22 sm:rounded-2xl"
            src={`/portfolio/${item.slug}.webp`}
          />
        ) : (
          <ProfileAvatar className="size-16 sm:size-20" />
        )}
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            {item.category()}
          </p>
          <Dialog.Title className="mt-1 text-[1.875rem] leading-tight font-bold tracking-[-0.055em]">
            {item.title}
          </Dialog.Title>
        </div>
      </div>
      {isProject ? (
        children
      ) : (
        <div className="mt-3 mb-6">
          <ItemSummary item={item} />
        </div>
      )}
      <ItemLinks item={item} />
    </div>
  );
}

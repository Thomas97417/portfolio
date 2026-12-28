import { ArrowUpRight } from "lucide-react";

import { GitHubIcon } from "@/components/github-icon";
import { buttonVariants } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { m } from "@/paraglide/messages.js";
import { ProfileAvatar } from "./profile-avatar";
import type { PortfolioItem } from "./projects";

export function ItemDetails({ item }: { item: PortfolioItem }) {
  const isProfile = "avatar" in item;

  return (
    <div className="item-details p-5 sm:p-7">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        {isProfile && <ProfileAvatar className="size-16 sm:size-20" />}
        <div className={isProfile ? "pr-12" : undefined}>
          <p className="text-sm font-medium text-muted-foreground">
            {item.category()}
          </p>
          <Dialog.Title className="mt-1 text-[1.875rem] leading-tight font-bold tracking-[-0.055em]">
            {item.title}
          </Dialog.Title>
        </div>
      </div>
      <Dialog.Description className="mt-3 text-[0.96875rem] leading-relaxed text-foreground/75">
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
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {item.github && (
          <a
            href={item.github}
            className={buttonVariants({ className: "grow" })}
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
              className: "grow",
            })}
            rel="noopener noreferrer"
            target="_blank"
          >
            {m.portfolio_visit()}
            <ArrowUpRight />
          </a>
        )}
      </div>
    </div>
  );
}

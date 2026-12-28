import { ArrowUpRight, X } from "lucide-react";
import { useLayoutEffect } from "react";

import { GitHubIcon } from "@/components/github-icon";
import { buttonVariants } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { m } from "@/paraglide/messages.js";
import { githubProfile, type Project } from "./projects";
import "./project-dialog.css";

interface ProjectDialogProps {
  project: Project;
  trigger: HTMLButtonElement;
  fromGrid: boolean;
}

export function ProjectDialog({
  project,
  trigger,
  fromGrid,
}: ProjectDialogProps) {
  useLayoutEffect(() => {
    if (!fromGrid) return;
    trigger.dataset.expanded = "";
    return () => {
      delete trigger.dataset.expanded;
    };
  }, [fromGrid, trigger]);

  function measure(popup: HTMLDivElement | null) {
    if (!popup || !fromGrid) return;
    const rect = trigger.querySelector("img")!.getBoundingClientRect();
    const cover = popup.querySelector("img")!;
    const scale = rect.width / cover.offsetWidth;
    popup.style.setProperty("--from-x", `${rect.left}px`);
    popup.style.setProperty("--from-y", `${rect.top}px`);
    popup.style.setProperty("--from-scale", String(scale));
    popup.style.setProperty("--cover-width", `${cover.offsetWidth}px`);
    popup.style.setProperty("--cover-height", `${rect.height / scale}px`);
  }

  return (
    <Dialog.Portal>
      <Dialog.Backdrop className="portfolio-backdrop fixed inset-0 z-50 bg-black/30 backdrop-blur-md" />
      <Dialog.Popup
        ref={measure}
        data-from-grid={fromGrid}
        finalFocus={() => (trigger.ariaHidden === "true" ? false : trigger)}
        className="portfolio project-dialog fixed top-1/2 left-1/2 z-50 w-[min(31rem,100%-2rem)] -translate-1/2 overflow-hidden rounded-3xl bg-card text-card-foreground shadow-2xl outline-none"
      >
        <Dialog.Close
          className={buttonVariants({
            variant: "ghost",
            size: "icon",
            className:
              "absolute top-4 right-4 z-10 bg-card/90 shadow-sm backdrop-blur-md",
          })}
          aria-label={m.close()}
        >
          <X className="size-[1.15rem]" />
        </Dialog.Close>
        <div className="project-scroll max-h-[calc(100dvh-2rem)] overflow-auto overscroll-contain">
          <img
            alt=""
            className="aspect-4/3 w-full object-cover"
            src={`/portfolio/${project.slug}.webp`}
          />
          <div className="project-info p-5 sm:p-7">
            <p className="text-sm font-medium text-muted-foreground">
              {project.category()}
            </p>
            <Dialog.Title className="mt-1 text-[1.875rem] leading-tight font-bold tracking-[-0.055em]">
              {project.title}
            </Dialog.Title>
            <Dialog.Description className="mt-3 text-[0.96875rem] leading-relaxed text-foreground/75">
              {project.description()}
            </Dialog.Description>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((item) => (
                <li
                  className="rounded-full bg-muted px-3 py-1.5 text-xs font-medium"
                  key={item}
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <a
                href={`${githubProfile}/${project.slug}`}
                className={buttonVariants({ className: "grow" })}
                rel="noopener noreferrer"
                target="_blank"
              >
                <GitHubIcon className="size-[1.125rem]" />
                {m.view_on_github()}
                <ArrowUpRight />
              </a>
              {project.website && (
                <a
                  href={project.website}
                  className={buttonVariants({
                    variant: "outline",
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
        </div>
      </Dialog.Popup>
    </Dialog.Portal>
  );
}

import { X } from "lucide-react";
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";

import { buttonVariants } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { m } from "@/paraglide/messages.js";
import { ItemDetails } from "./item-details";
import { ProjectDock } from "./project-dock";
import { projectFeatures } from "./project-features";
import { ProjectGallery } from "./project-gallery";
import type { PortfolioItem, Project } from "./projects";
import "./portfolio-dialog.css";

interface PortfolioDialogProps {
  item: PortfolioItem;
  trigger: HTMLButtonElement;
  fromGrid: boolean;
}

export function PortfolioDialog({
  item: initialItem,
  trigger,
  fromGrid,
}: PortfolioDialogProps) {
  const [item, setItem] = useState(initialItem);
  const scroll = useRef<HTMLDivElement>(null);
  const hasCover = "slug" in item;
  const [index, setIndex] = useState(0);
  const count = hasCover ? projectFeatures[item.slug].length : 0;

  function showProject(project: Project) {
    setItem(project);
    setIndex(0);
    scroll.current?.scrollTo(0, 0);
  }

  function select(next: number) {
    setIndex((next + count) % count);
  }

  function navigate(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    // Keep arrow keys local to the details popup or a zoomed image.
    if (
      event.target instanceof Element &&
      event.target.closest('[data-project-info], [data-zoomed="true"]')
    )
      return;
    event.preventDefault();
    select(index + (event.key === "ArrowRight" ? 1 : -1));
  }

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
    const scale = Math.max(
      rect.width / popup.offsetWidth,
      rect.height / popup.offsetHeight,
    );
    popup.style.setProperty("--from-x", `${rect.left}px`);
    popup.style.setProperty("--from-y", `${rect.top}px`);
    popup.style.setProperty("--from-scale", String(scale));
    popup.style.setProperty("--cover-width", `${rect.width / scale}px`);
    popup.style.setProperty("--cover-height", `${rect.height / scale}px`);
  }

  return (
    <Dialog.Portal>
      <Dialog.Backdrop className="portfolio-backdrop fixed inset-0 z-50 bg-black/30 backdrop-blur-md" />
      <Dialog.Popup
        ref={measure}
        data-from-grid={fromGrid}
        data-has-cover={hasCover}
        onKeyDownCapture={hasCover ? navigate : undefined}
        finalFocus={() =>
          trigger.closest('[aria-hidden="true"]') ? false : trigger
        }
        className="portfolio portfolio-dialog fixed inset-0 z-50 m-auto h-fit w-[min(52rem,100%-1.5rem)] text-card-foreground outline-none"
      >
        <div className="portfolio-card relative overflow-hidden rounded-3xl bg-card shadow-2xl">
          <Dialog.Close
            className={buttonVariants({
              variant: "ghost",
              size: "icon",
              className:
                "portfolio-close absolute top-4 right-4 z-10 bg-card/90 shadow-sm backdrop-blur-md",
            })}
            aria-label={m.close()}
          >
            <X className="size-[1.15rem]" />
          </Dialog.Close>
          <div
            ref={scroll}
            className="portfolio-scroll overflow-auto overscroll-contain"
          >
            <ItemDetails item={item}>
              {hasCover && (
                <ProjectGallery
                  key={item.slug}
                  project={item}
                  index={index}
                  onSelect={select}
                />
              )}
            </ItemDetails>
          </div>
          {fromGrid && "slug" in initialItem && (
            <img
              alt=""
              className="opening-cover pointer-events-none absolute top-0 left-0 object-cover"
              src={`/portfolio/${initialItem.slug}.webp`}
            />
          )}
        </div>
        {hasCover && <ProjectDock project={item} onSelect={showProject} />}
      </Dialog.Popup>
    </Dialog.Portal>
  );
}

import { X } from "lucide-react";
import { useLayoutEffect } from "react";

import { buttonVariants } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { m } from "@/paraglide/messages.js";
import { ItemDetails } from "./item-details";
import type { PortfolioItem } from "./projects";
import "./portfolio-dialog.css";

interface PortfolioDialogProps {
  item: PortfolioItem;
  trigger: HTMLButtonElement;
  fromGrid: boolean;
}

export function PortfolioDialog({
  item,
  trigger,
  fromGrid,
}: PortfolioDialogProps) {
  const hasCover = "slug" in item;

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
        data-has-cover={hasCover}
        finalFocus={() => (trigger.ariaHidden === "true" ? false : trigger)}
        className="portfolio portfolio-dialog fixed top-1/2 left-1/2 z-50 w-[min(31rem,100%-2rem)] -translate-1/2 overflow-hidden rounded-3xl bg-card text-card-foreground shadow-2xl outline-none"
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
        <div className="portfolio-scroll max-h-[calc(100dvh-2rem)] overflow-auto overscroll-contain">
          {hasCover && (
            <img
              alt=""
              className="aspect-4/3 w-full object-cover"
              src={`/portfolio/${item.slug}.webp`}
            />
          )}
          <ItemDetails item={item} />
        </div>
      </Dialog.Popup>
    </Dialog.Portal>
  );
}

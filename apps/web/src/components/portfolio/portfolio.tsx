import { useState } from "react";
import { flushSync } from "react-dom";

import { Dialog } from "@/components/ui/dialog";
import { PortfolioDialog } from "./portfolio-dialog";
import { ProjectGrid } from "./project-grid";
import { ProjectList } from "./project-list";
import type { OpenItem, PortfolioItem } from "./projects";
import "./portfolio.css";

export function Portfolio() {
  const [list, setList] = useState(false);
  const [open, setOpen] = useState(false);
  const [selection, setSelection] = useState<{
    item: PortfolioItem;
    trigger: HTMLButtonElement;
  } | null>(null);

  const openItem: OpenItem = (item, trigger) => {
    setSelection({ item, trigger });
    setOpen(true);
  };

  function changeView(nextList: boolean) {
    if (list === nextList) return;
    if (
      !document.startViewTransition ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setList(nextList);
      return;
    }

    // Commit the new layout before the browser captures the destination.
    document.startViewTransition(() => flushSync(() => setList(nextList)));
  }

  return (
    <div className="portfolio fixed inset-0 isolate overflow-clip bg-background text-foreground">
      <ProjectGrid
        visible={!list}
        paused={Boolean(selection)}
        onOpen={openItem}
        onViewChange={changeView}
      />
      {list && <ProjectList onOpen={openItem} onViewChange={changeView} />}
      <Dialog.Root
        open={open}
        onOpenChange={setOpen}
        onOpenChangeComplete={(shown) => {
          if (!shown) setSelection(null);
        }}
      >
        {selection && (
          <PortfolioDialog
            {...selection}
            fromGrid={!list && "slug" in selection.item}
          />
        )}
      </Dialog.Root>
    </div>
  );
}

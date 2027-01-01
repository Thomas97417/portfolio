import { useState } from "react";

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

  return (
    <div className="portfolio fixed inset-0 isolate overflow-clip bg-background text-foreground">
      <ProjectGrid
        visible={!list}
        paused={Boolean(selection)}
        onOpen={openItem}
        onViewChange={setList}
      />
      {list && <ProjectList onOpen={openItem} onViewChange={setList} />}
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

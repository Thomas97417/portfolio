import { useRef, useState } from "react";

import { Dialog } from "@/components/ui/dialog";
import { PortfolioHeader, PortfolioToolbar } from "./controls";
import { PortfolioDialog } from "./portfolio-dialog";
import { ProjectGrid, type GridControls } from "./project-grid";
import { ProjectList } from "./project-list";
import type { OpenItem, PortfolioItem } from "./projects";
import "./portfolio.css";

export function Portfolio() {
  const grid = useRef<GridControls>(null);
  const [list, setList] = useState(false);
  const [zoom, setZoom] = useState(100);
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
      <PortfolioHeader onOpen={openItem} />
      <ProjectGrid
        ref={grid}
        visible={!list}
        paused={Boolean(selection)}
        zoom={zoom}
        onOpen={openItem}
      />
      {list && <ProjectList onOpen={openItem} />}
      <PortfolioToolbar
        list={list}
        setList={setList}
        zoom={zoom}
        setZoom={setZoom}
        onReset={() => {
          setZoom(100);
          grid.current?.recenter();
        }}
      />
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

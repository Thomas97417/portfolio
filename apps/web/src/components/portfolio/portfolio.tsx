import { useRef, useState } from "react";

import { Dialog } from "@/components/ui/dialog";
import { PortfolioHeader, PortfolioToolbar } from "./controls";
import { ProjectDialog } from "./project-dialog";
import { ProjectGrid, type GridControls } from "./project-grid";
import { ProjectList } from "./project-list";
import type { OpenProject, Project } from "./projects";
import "./portfolio.css";

export function Portfolio() {
  const grid = useRef<GridControls>(null);
  const [list, setList] = useState(false);
  const [zoom, setZoom] = useState(100);
  const [open, setOpen] = useState(false);
  const [selection, setSelection] = useState<{
    project: Project;
    trigger: HTMLButtonElement;
  } | null>(null);

  const openProject: OpenProject = (project, trigger) => {
    setSelection({ project, trigger });
    setOpen(true);
  };

  return (
    <div className="portfolio fixed inset-0 isolate overflow-clip bg-background text-foreground">
      <PortfolioHeader />
      <ProjectGrid
        ref={grid}
        visible={!list}
        paused={Boolean(selection)}
        zoom={zoom}
        onOpen={openProject}
      />
      {list && <ProjectList onOpen={openProject} />}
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
        {selection && <ProjectDialog {...selection} fromGrid={!list} />}
      </Dialog.Root>
    </div>
  );
}

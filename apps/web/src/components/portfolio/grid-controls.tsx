import { Hand, Minus, Plus, Scan } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { m } from "@/paraglide/messages.js";
import { PortfolioLinks, ProfileButton, ViewSwitch } from "./controls";
import type { OpenItem } from "./projects";

export const minZoom = 70;
const maxZoom = 140;

interface GridControlsProps {
  onOpen: OpenItem;
  onViewChange: (list: boolean) => void;
  zoom: number;
  onZoom: (zoom: number) => void;
  onReset: () => void;
}

export function GridControls({
  onOpen,
  onViewChange,
  zoom,
  onZoom,
  onReset,
}: GridControlsProps) {
  return (
    <>
      <Card className="project-art aspect-4/3 w-full items-center gap-0 border-input p-0">
        <div className="flex flex-1 flex-col items-center justify-center gap-[4cqw]">
          <ProfileButton onOpen={onOpen} />
          <PortfolioLinks />
        </div>
        <div className="flex w-full items-center justify-between border-t border-input p-[3cqw]">
          <ViewSwitch list={false} onChange={onViewChange} />
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="icon-sm"
              className="@max-[22rem]/tile:size-8"
              aria-label={m.portfolio_zoom_out()}
              disabled={zoom <= minZoom}
              onClick={() => onZoom(zoom - 10)}
            >
              <Minus />
            </Button>
            <output className="w-10 text-center text-sm font-medium tabular-nums">
              {zoom}%
            </output>
            <Button
              variant="ghost"
              size="icon-sm"
              className="@max-[22rem]/tile:size-8"
              aria-label={m.portfolio_zoom_in()}
              disabled={zoom >= maxZoom}
              onClick={() => onZoom(zoom + 10)}
            >
              <Plus />
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            className="@max-[22rem]/tile:size-8"
            aria-label={m.portfolio_reset()}
            title={m.portfolio_reset()}
            onClick={onReset}
          >
            <Scan />
          </Button>
        </div>
      </Card>
      <span className="flex items-center justify-center gap-2 pt-3 text-sm leading-6 font-medium text-muted-foreground">
        <Hand className="size-[1.125rem] -rotate-12" strokeWidth={1.75} />
        {m.portfolio_drag()}
      </span>
    </>
  );
}

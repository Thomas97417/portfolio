import { Hand, Minus, Plus, Scan } from "lucide-react";
import { memo } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { m } from "@/paraglide/messages.js";
import { ProfileIntro, ViewSwitch } from "./controls";
import { LanguageLink, PortfolioLinks } from "./portfolio-links";
import type { OpenItem } from "./projects";

const minZoom = 70;
const maxZoom = 140;

interface GridControlsProps {
  slot: number;
  primary: boolean;
  onOpen: OpenItem;
  onViewChange: (list: boolean) => void;
  zoom: number;
  onZoom: (zoom: number) => void;
  onReset: (slot: number) => void;
}

export const GridControls = memo(function GridControls({
  slot,
  primary,
  onOpen,
  onViewChange,
  zoom,
  onZoom,
  onReset,
}: GridControlsProps) {
  // All copies respond to clicks, but only the nearest one is a tab stop.
  const tabIndex = primary ? 0 : -1;
  return (
    <>
      <Card className="project-art aspect-4/3 w-full gap-0 border-input p-0">
        <div className="flex flex-1 flex-col items-start justify-center gap-[5cqw] px-[6cqw] @max-xs/tile:px-[4.5cqw] @sm/tile:px-[7cqw]">
          <ProfileIntro onOpen={onOpen} tabIndex={tabIndex} />
          <PortfolioLinks tabIndex={tabIndex} />
        </div>
        <div
          data-intro-reveal
          className="flex w-full items-center justify-between border-t border-input px-[3.5cqw] py-[2.5cqw]"
        >
          <ViewSwitch
            list={false}
            onChange={onViewChange}
            tabIndex={tabIndex}
          />
          <div className="flex items-center text-muted-foreground">
            <Button
              tabIndex={tabIndex}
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
              tabIndex={tabIndex}
              variant="ghost"
              size="icon-sm"
              className="@max-[22rem]/tile:size-8"
              aria-label={m.portfolio_zoom_in()}
              disabled={zoom >= maxZoom}
              onClick={() => onZoom(zoom + 10)}
            >
              <Plus />
            </Button>
            <Button
              tabIndex={tabIndex}
              variant="ghost"
              size="icon-sm"
              className="@max-[22rem]/tile:size-8"
              aria-label={m.portfolio_reset()}
              title={m.portfolio_reset()}
              onClick={() => onReset(slot)}
            >
              <Scan />
            </Button>
          </div>
          <LanguageLink tabIndex={tabIndex} />
        </div>
      </Card>
      <span
        data-intro-reveal
        className="flex items-center justify-center gap-2 pt-3 text-sm leading-6 font-medium text-muted-foreground"
      >
        <Hand className="size-[1.125rem] -rotate-12" strokeWidth={1.75} />
        {m.portfolio_drag()}
      </span>
    </>
  );
});

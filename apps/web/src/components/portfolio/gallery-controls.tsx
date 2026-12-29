import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { m } from "@/paraglide/messages.js";

export function GalleryControls({
  index,
  count,
  onMove,
}: {
  index: number;
  count: number;
  onMove: (step: number) => void;
}) {
  return (
    <div className="gallery-controls portfolio-panel flex w-fit gap-1 p-1">
      <Button
        className="gallery-previous"
        variant="ghost"
        size="icon-sm"
        aria-label={m.portfolio_feature_previous()}
        onClick={() => onMove(-1)}
      >
        <ChevronLeft className="size-5" />
      </Button>
      <span className="gallery-position min-w-13 text-center text-sm font-medium tabular-nums">
        <span className="sr-only">
          {m.portfolio_feature_position({ current: index + 1, total: count })}
        </span>
        <span aria-hidden="true">
          {index + 1} <span className="mx-0.5 text-muted-foreground">/</span>{" "}
          {count}
        </span>
      </span>
      <Button
        className="gallery-next"
        variant="ghost"
        size="icon-sm"
        aria-label={m.portfolio_feature_next()}
        onClick={() => onMove(1)}
      >
        <ChevronRight className="size-5" />
      </Button>
    </div>
  );
}
